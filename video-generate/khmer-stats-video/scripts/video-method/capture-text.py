"""Screenshot the block of a web page that contains a given phrase (paragraph, table row/table, list or code block).

  python scripts/video-method/capture-text.py <url> --slug <video-slug> --name <name> --text "phrase" [--block table|tr|p|li|pre|section] [--width 1080]
  -> public/images/<slug>/<name>.png   (+ provenance.json entry: URL, phrase, capture time)

Use it to get a readable, exact piece of an official page (a command, a table row, a sentence) instead of cropping a full-page
capture by hand. On-screen credit shows the source only (user rule 2026-11-22).
"""
import argparse, datetime, json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('url'); ap.add_argument('--slug', required=True); ap.add_argument('--name', required=True)
    ap.add_argument('--text', required=True); ap.add_argument('--block', default='p,li,tr,pre,dd,dt,blockquote,h2,h3')
    ap.add_argument('--width', type=int, default=1080); ap.add_argument('--scale', type=float, default=2); ap.add_argument('--wait', type=int, default=2500)
    ap.add_argument('--pad', type=int, default=16)
    ap.add_argument('--maxwidth', type=int, default=0, help='narrow the block (CSS px) so long lines wrap; text unchanged')
    a = ap.parse_args()
    out = ROOT / 'public' / 'images' / a.slug / f'{a.name}.png'
    out.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page(viewport={'width': a.width, 'height': 1400}, device_scale_factor=a.scale)
        page.goto(a.url, wait_until='domcontentloaded', timeout=60000)
        page.wait_for_timeout(a.wait)
        loc = page.get_by_text(a.text, exact=False).first
        block = loc.locator(f'xpath=ancestor-or-self::*[self::{" or self::".join(x.strip() for x in a.block.split(","))}][1]')
        target = block if block.count() else loc
        target.scroll_into_view_if_needed()
        target.evaluate("(el, pad) => { el.style.outline = 'none'; el.style.padding = pad + 'px'; el.style.background = el.style.background || 'inherit'; }", a.pad)
        if a.maxwidth:
            target.evaluate("(el, w) => { el.style.setProperty('max-width', w + 'px', 'important'); el.style.setProperty('width', w + 'px', 'important'); el.style.boxSizing = 'border-box'; }", a.maxwidth)
        target.screenshot(path=str(out))
        b.close()
    prov = out.parent / 'provenance.json'
    data = json.loads(prov.read_text(encoding='utf-8')) if prov.exists() else []
    data.append({'file': f'images/{out.parent.name}/{out.name}', 'type': 'screenshot', 'url': a.url, 'phrase': a.text, 'captured': datetime.datetime.now().isoformat(timespec='seconds'), 'tool': 'capture-text.py'})
    prov.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
    print('saved', out)


if __name__ == '__main__':
    main()
