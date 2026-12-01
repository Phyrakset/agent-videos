"""Playwright capture: real website / app screenshots, smooth scroll B-roll, HTML -> PNG.

Uses the system Python's Playwright + its installed Chromium (no Node package needed).

  shot:   python scripts/video-method/capture-web.py shot <url-or-html-file> --slug <video-slug> --name <name>
              [--width 1080 --height 1920 --scale 2 --full-page --selector "css" --dark --wait 1500 --hide "css,css"]
          -> public/images/<slug>/<name>.png
  scroll: python scripts/video-method/capture-web.py scroll <url> --slug <video-slug> --name <name>
              [--seconds 6 --width 1080 --height 1920 --fps 30 --distance 2400 --dark --hide "css"]
          -> public/video/<slug>/<name>.mp4  (frame-by-frame deterministic scroll, H.264, eased)
Both append a provenance entry (URL, capture date, viewport) to the slug's provenance.json.

Use for: showing a real product / docs page / GitHub repo / tool UI the narration talks
about; rendering an HTML chart or diagram you wrote to a crisp PNG. Rules: hide cookie
banners and personal data (--hide), never capture logged-in private pages, and show only
the short source (site or URL) on screen: never "screenshot" or a capture date (user rule
2026-11-22; the URL and capture time stay in provenance.json and DELIVERY.md).
"""
import argparse, datetime, json, math, shutil, subprocess, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _tools import ffmpeg  # noqa: E402
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
COOKIE_GUESS = ['#onetrust-banner-sdk', '.cookie-banner', '#cookie-banner', '[id*="cookie" i][class*="banner" i]', '.cc-window']


def target(u):
    p = Path(u)
    return p.resolve().as_uri() if p.exists() else u


def prov(slug, kind, entry):
    d = ROOT / 'public' / ('images' if kind == 'shot' else 'video') / slug
    f = d / 'provenance.json'
    items = json.loads(f.read_text(encoding='utf-8')) if f.exists() else []
    items.append(entry)
    f.write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding='utf-8')


def open_page(p, a, scale):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': a.width, 'height': a.height}, device_scale_factor=scale,
                        color_scheme='dark' if a.dark else 'light', locale='en-US')
    pg = ctx.new_page()
    pg.goto(target(a.src), wait_until='networkidle', timeout=60000)
    hide = COOKIE_GUESS + [s for s in (a.hide or '').split(',') if s.strip()]
    pg.add_style_tag(content=','.join(hide) + '{display:none!important}' +
                     '*{scroll-behavior:auto!important;caret-color:transparent!important}')
    pg.wait_for_timeout(a.wait)
    return b, pg


def shot(a):
    out = ROOT / 'public' / 'images' / a.slug / f'{a.name}.png'
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists():
        sys.exit(f'{out} exists -- choose another --name')
    with sync_playwright() as p:
        b, pg = open_page(p, a, a.scale)
        (pg.locator(a.selector).first.screenshot(path=str(out)) if a.selector else pg.screenshot(path=str(out), full_page=a.full_page))
        title = pg.title(); b.close()
    prov(a.slug, 'shot', dict(file=f'images/{a.slug}/{out.name}', type='screenshot', url=a.src, pageTitle=title,
                              viewport=[a.width, a.height], scale=a.scale, selector=a.selector,
                              captured=datetime.datetime.now().isoformat(timespec='seconds')))
    print('saved', out)


def scroll(a):
    out = ROOT / 'public' / 'video' / a.slug / f'{a.name}.mp4'
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists():
        sys.exit(f'{out} exists -- choose another --name')
    n = int(a.seconds * a.fps)
    tmp = Path(tempfile.mkdtemp(prefix='scroll-', dir=ROOT / 'build'))
    try:
        with sync_playwright() as p:
            b, pg = open_page(p, a, 1)
            maxy = pg.evaluate('document.documentElement.scrollHeight - innerHeight')
            dist = min(a.distance, maxy)
            for i in range(n):
                k = i / max(1, n - 1)
                e = 0.5 - 0.5 * math.cos(math.pi * k)            # ease in-out
                pg.evaluate(f'window.scrollTo(0, {round(e * dist)})')
                pg.wait_for_timeout(15)
                pg.screenshot(path=str(tmp / f'{i:05d}.png'))
            title = pg.title(); b.close()
        subprocess.run([ffmpeg(), '-v', 'error', '-y', '-framerate', str(a.fps), '-i', str(tmp / '%05d.png'),
                        '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(out)], check=True)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    prov(a.slug, 'scroll', dict(file=f'video/{a.slug}/{out.name}', type='scroll-capture', url=a.src, pageTitle=title,
                                viewport=[a.width, a.height], seconds=a.seconds, fps=a.fps, scrollPx=dist,
                                captured=datetime.datetime.now().isoformat(timespec='seconds')))
    print('saved', out)


for _s in (sys.stdout, sys.stderr):          # Khmer / accented names on the Windows console
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest='cmd', required=True)
    for name in ('shot', 'scroll'):
        s = sub.add_parser(name)
        s.add_argument('src'); s.add_argument('--slug', required=True); s.add_argument('--name', required=True)
        s.add_argument('--width', type=int, default=1080); s.add_argument('--height', type=int, default=1920)
        s.add_argument('--dark', action='store_true'); s.add_argument('--wait', type=int, default=1500)
        s.add_argument('--hide', help='comma-separated CSS selectors to hide (banners, personal data)')
    sh = sub.choices['shot']
    sh.add_argument('--scale', type=float, default=2); sh.add_argument('--full-page', action='store_true'); sh.add_argument('--selector')
    sc = sub.choices['scroll']
    sc.add_argument('--seconds', type=float, default=6); sc.add_argument('--fps', type=int, default=30); sc.add_argument('--distance', type=int, default=2400)
    a = ap.parse_args()
    shot(a) if a.cmd == 'shot' else scroll(a)


if __name__ == '__main__':
    main()
