"""Check the VISUAL PLAN of a video: every real image and drawn visual is qualified,
useful and matched to ITS part, and the video has enough real images.

Rules added 2026-11-22 (user request):
  * at least `minRealImages` (default 3) distinct REAL images per video: photo, screenshot,
    scroll-capture, paper-figure or book-excerpt, each fitting its own part. A lower count needs
    `realImageWaiver` (a written reason) and is still reported as WARN.
  * a part may hold several images (`images: [...]`); the old single-image fields still work.
  * a part without a real image names its drawn visual in `visual` (flow, layers, tree, compare,
    bar-chart, line-chart, matrix, keypoint, code, book-redraw, quiz, title, checklist).
    book-redraw needs `source` (book, figure, page).
  * book-excerpt: at most 2 per video, <= 8 s each, citation credit on screen.
  * on-screen credits carry only the source (and author + licence when CC BY/BY-SA requires it):
    never the word "screenshot" or a capture date. Those stay in provenance.json / DELIVERY.md.

    python scripts/video-method/image_review.py <slug> [--plan src/videos/<slug>/image-plan.json]

Reads src/videos/<slug>/image-plan.json (schema below), the timeline and the
provenance files, then:
  * validates rules (FAIL = must fix, WARN = fix or justify in DELIVERY.md);
  * renders out/<slug>/<slug>-image-review.png: one row per part showing the video
    title, the part title, its teaching point and narration NEXT TO the chosen image,
    so a reviewer can see at a glance whether each image really supports that part.
LOOK at the sheet. A rule pass cannot judge relevance: you must.

image-plan.json
{
  "videoTitle": "What Is a Token? Tokenizing Text for LLMs",      # same title as the opening slide
  "slug": "lesson-2-2-tokenizing-text",
  "parts": [
    {
      "part": "part-1",
      "partTitle": "Why computers need tokens",                   # matches the on-screen heading of that part
      "items": ["p01", "p02"],                                     # timeline item ids covered by this part
      "teachingPoint": "Models read numbers, not letters",          # the ONE idea the viewer must get
      "narration": "<Khmer narration of those items>",
      "needsImage": true,
      "whyNoImage": "",                                            # required when needsImage is false
      "image": "images/<slug>/keyboard.jpg",                       # public/ relative; or video/<slug>/x.mp4
      "kind": "photo | screenshot | scroll-capture | paper-figure | book-excerpt | own-diagram",
      "purpose": "Shows real typed text that the model must convert",
      "showFrom": "p02+10", "seconds": 3.5,
      "credit": "Photo: Jane Doe, CC BY-SA 4.0, Wikimedia Commons",
      "fitCheck": {"showsExactSubject": true, "supportsTeachingPoint": true, "matchesPartTitle": true,
                   "fitsVideoTitle": true, "readableAtUsedSize": true, "noWatermarkTextOrPrivatePerson": true,
                   "factuallyCorrect": true},
      "status": "planned | chosen | verified",
      "images": [ {<same image fields as above>}, ... ],             # optional: several images in one part
      "visual": "flow", "source": "Raschka 2024, Fig. 7.4, p. 208"  # drawn visual for parts without a photo
    }
  ],
  "minRealImages": 3,                 # optional; default 3
  "realImageWaiver": ""               # only when a topic truly has fewer fitting real images: say why
}
"""
import argparse, html, json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _tools import PROJECT  # noqa: E402

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass

REAL_KINDS = {'photo', 'screenshot', 'scroll-capture', 'paper-figure', 'book-excerpt'}
VISUALS = {'flow', 'layers', 'tree', 'compare', 'bar-chart', 'line-chart', 'matrix', 'keypoint', 'code', 'book-redraw',
           'quiz', 'title', 'checklist', 'own-diagram', 'animation'}
IMG_FIELDS = ('image', 'kind', 'purpose', 'showFrom', 'seconds', 'credit', 'fitCheck', 'status')
BAD_CREDIT = re.compile(r'screen ?shot|captured|\b20\d\d-\d\d-\d\d\b|accessed', re.I)
FIT_KEYS = ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
            'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']
OK_LIC = re.compile(r'^(cc0|public domain|pd\b|pd-|cc[ -]by(-sa)?[ -]?\d|cc[ -]by(-sa)?$)', re.I)
BAD_LIC = re.compile(r'\b(nc|nd|non-?commercial|no ?deriv|fair use)\b', re.I)


def img_size(p):
    try:
        from PIL import Image
        with Image.open(p) as im:
            return im.size
    except Exception:
        return None


def load_prov(slug):
    out = {}
    for sub in ('images', 'video'):
        f = PROJECT / 'public' / sub / slug / 'provenance.json'
        if f.exists():
            for e in json.loads(f.read_text(encoding='utf-8')):
                out[e['file']] = e
    return out


def entries(pt):
    """Image entries of a part: the `images` list, or the legacy single-image fields."""
    if pt.get('images'):
        return pt['images']
    if pt.get('needsImage', True) and (pt.get('image') or pt.get('kind') not in (None, '', 'own-diagram')):
        return [{k: pt[k] for k in IMG_FIELDS if k in pt}]
    if pt.get('needsImage', True) and not pt.get('visual'):
        return [{k: pt[k] for k in IMG_FIELDS if k in pt}]   # needsImage but nothing chosen -> FAIL below
    return []


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('slug'); ap.add_argument('--plan')
    a = ap.parse_args()
    vdir = PROJECT / 'src' / 'videos' / a.slug
    plan_path = Path(a.plan) if a.plan else vdir / 'image-plan.json'
    if not plan_path.exists():
        sys.exit(f'FAIL: no image plan at {plan_path}. Write one (schema in this script\'s docstring) before choosing images.')
    plan = json.loads(plan_path.read_text(encoding='utf-8'))
    tl_path = vdir / 'timeline.json'
    tl_ids = {i['id'] for i in json.loads(tl_path.read_text(encoding='utf-8'))['items']} if tl_path.exists() else None
    prov = load_prov(a.slug)
    fail, warn, rows = [], [], []

    title = (plan.get('videoTitle') or '').strip()
    if not title:
        fail.append('videoTitle missing')
    if plan.get('slug') != a.slug:
        fail.append(f"plan slug {plan.get('slug')!r} != {a.slug!r} (stale plan from another video?)")
    src_text = ' '.join(p.read_text(encoding='utf-8', errors='ignore') for p in vdir.glob('*.tsx')) if vdir.exists() else ''
    if title and src_text and title not in src_text:
        warn.append('videoTitle text not found in the composition source: check the opening shows this exact title')
    if tl_ids is None:
        warn.append('no timeline.json yet: item ids not checked')

    used, real, excerpts = {}, set(), set()
    parts = plan.get('parts', [])
    if not parts:
        fail.append('plan has no parts')
    for pt in parts:
        pid = pt.get('part', '?'); tag = f'{pid}'
        problems = []
        for k in ('partTitle', 'teachingPoint'):
            if not pt.get(k):
                problems.append(('FAIL', f'{k} missing'))
        if tl_ids is not None:
            missing = [i for i in pt.get('items', []) if i not in tl_ids]
            if missing or not pt.get('items'):
                problems.append(('FAIL', f'items not in timeline: {missing or "none listed"}'))
        ents = entries(pt)
        vis = pt.get('visual')
        if vis and vis not in VISUALS:
            problems.append(('WARN', f'visual {vis!r} is not a kit visual ({", ".join(sorted(VISUALS))})'))
        if vis == 'book-redraw' and not pt.get('source'):
            problems.append(('FAIL', 'book-redraw needs source (book, figure, page) shown on screen'))
        if not ents and not vis and not pt.get('whyNoImage'):
            problems.append(('WARN', 'part has no image and no visual: name its drawn visual in `visual`'))
        for n, en in enumerate(ents, 1):
            tag2 = f'image {n}: ' if len(ents) > 1 else ''
            img = en.get('image')
            kind = en.get('kind', '')
            if not img:
                problems.append(('FAIL', tag2 + 'needsImage but no image chosen'))
            else:
                f = PROJECT / 'public' / img
                if not f.exists():
                    problems.append(('FAIL', tag2 + f'file missing: public/{img}'))
                used.setdefault(img, []).append(pid)
                e = prov.get(img)
                if kind in REAL_KINDS:
                    real.add(img)
                if kind == 'book-excerpt':
                    excerpts.add(img)
                    if float(en.get('seconds') or 0) > 8:
                        problems.append(('WARN', tag2 + f"book excerpt shown {en.get('seconds')} s (rule: <= 8 s)"))
                    if not en.get('credit'):
                        problems.append(('FAIL', tag2 + 'book excerpt needs its citation on screen (credit)'))
                if kind != 'own-diagram':
                    if not e:
                        problems.append(('FAIL', tag2 + 'no provenance entry (find-image.py / capture-web.py / book-figure.py, or add one by hand)'))
                    else:
                        lic = e.get('licence', '')
                        if e.get('type') not in ('screenshot', 'scroll-capture', 'book-excerpt') and (not OK_LIC.search(lic or '') or BAD_LIC.search(lic or '')):
                            problems.append(('FAIL', tag2 + f'licence not reusable: {lic or "unknown"}'))
                        if e.get('part') and e['part'] != pid:
                            problems.append(('FAIL', tag2 + f"image was downloaded for {e['part']}, used in {pid}"))
                        if e.get('attributionRequired') and not en.get('credit'):
                            problems.append(('WARN', tag2 + 'licence requires attribution but no on-screen credit in plan'))
                if en.get('credit') and BAD_CREDIT.search(en['credit']):
                    problems.append(('FAIL', tag2 + f"on-screen credit has production notes (screenshot / date): {en['credit']!r}"))
                if f.exists() and f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp'):
                    sz = img_size(f)
                    if sz and max(sz) < 1080 and kind not in ('screenshot', 'book-excerpt'):
                        problems.append(('WARN', tag2 + f'low resolution {sz[0]}x{sz[1]} (< 1080 px long side)'))
                if not en.get('purpose'):
                    problems.append(('FAIL', tag2 + 'purpose missing: say what this image teaches in this part'))
            fc = en.get('fitCheck', {})
            bad = [k for k in FIT_KEYS if fc.get(k) is not True]
            if en.get('status') == 'verified' and bad:
                problems.append(('FAIL', tag2 + f'status verified but fitCheck not true: {bad}'))
            elif en.get('status') != 'verified':
                problems.append(('WARN', tag2 + f"status {en.get('status', 'planned')}: look at the sheet, fill fitCheck, then mark verified"))
        for lvl, msg in problems:
            (fail if lvl == 'FAIL' else warn).append(f'{tag}: {msg}')
        rows.append((pt, problems))
    need = int(plan.get('minRealImages', 3))
    if len(real) < need:
        waiver = (plan.get('realImageWaiver') or '').strip()
        msg = (f'only {len(real)} real image(s) (photo, screenshot, paper figure, book excerpt); the standard is at least {need}. '
               'Add real images from research or the book for the parts they teach')
        (warn if len(waiver) >= 20 else fail).append(msg + (f' (waiver: {waiver})' if waiver else ''))
    if len(excerpts) > 2:
        fail.append(f'{len(excerpts)} book excerpts: at most 2 per video; redraw the others with the visual kit (visual: book-redraw)')
    for img, pids in used.items():
        if len(pids) > 1:
            warn.append(f'{img} reused in {pids}: each part should have its own fitting image unless repetition is deliberate')

    out_dir = PROJECT / 'out' / a.slug
    out_dir.mkdir(parents=True, exist_ok=True)
    sheet = out_dir / f'{a.slug}-image-review.png'
    render_sheet(title, rows, sheet)
    report = dict(slug=a.slug, videoTitle=title, parts=len(parts), realImages=len(real), minRealImages=need, fail=fail, warn=warn, sheet=str(sheet),
                  status='FAIL' if fail else ('PASS with warnings' if warn else 'PASS'))
    (out_dir / f'{a.slug}-image-review.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding='utf-8')
    print(json.dumps(report, ensure_ascii=False, indent=1))
    sys.exit(1 if fail else 0)


def render_sheet(title, rows, out):
    from playwright.sync_api import sync_playwright
    font = (PROJECT / 'public' / 'fonts' / 'noto-sans-khmer-khmer-500-normal.woff2').resolve().as_uri()
    e = html.escape
    def one(img):
        if not img:
            return '<div class="ph bad">NO IMAGE CHOSEN</div>'
        f = PROJECT / 'public' / img
        if not f.exists():
            return f'<div class="ph bad">missing {e(img)}</div>'
        if f.suffix.lower() in ('.mp4', '.webm', '.mov'):
            return f'<video src="{f.resolve().as_uri()}" muted></video>'
        return f'<img src="{f.resolve().as_uri()}">'

    def media(pt):
        ents = entries(pt)
        if not ents:
            v = pt.get('visual')
            label = f'Drawn visual: <b>{e(v)}</b>' if v else 'No image by design'
            return f'<div class="ph">{label}<br><small>{e(pt.get("source") or pt.get("whyNoImage", ""))}</small></div>'
        return ''.join(f'<div class=cell>{one(en.get("image"))}</div>' for en in ents)
    body = ''
    for pt, probs in rows:
        ents = entries(pt)
        checks = '<br>'.join(' '.join(f'<span class="{"y" if en.get("fitCheck", {}).get(k) is True else "n"}">{k}</span>' for k in FIT_KEYS) for en in ents)
        flags = ''.join(f'<li class="{l.lower()}">{l}: {e(m)}</li>' for l, m in probs)
        body += (f'<div class=row><div class=m>{media(pt)}</div><div class=t>'
                 f'<h2>{e(pt.get("part", ""))} · {e(pt.get("partTitle", ""))}</h2>'
                 f'<p><b>Teaches:</b> {e(pt.get("teachingPoint", ""))}</p>'
                 f'<p class=kh>{e(pt.get("narration", ""))[:260]}</p>'
                 + ''.join(f'<p><b>Image purpose:</b> {e(en.get("purpose", ""))} <i>({e(en.get("kind", ""))}, {e(en.get("status", "planned"))})</i></p>'
                           f'<p class=cr>{e(en.get("credit", ""))}</p>' for en in ents) +
                 f'<div class=ck>{checks}</div><ul>{flags}</ul></div></div>')
    css = (f"@font-face{{font-family:K;src:url('{font}')}}body{{margin:0;padding:20px;background:#0f141c;color:#e5e7eb;font:15px K,sans-serif}}"
           "h1{font-size:26px;margin:0 0 14px}.row{display:flex;gap:18px;background:#18202c;border-radius:10px;padding:12px;margin-bottom:12px}"
           ".m{flex:0 0 420px;height:260px;display:flex;align-items:center;justify-content:center;background:#000;border-radius:8px;overflow:hidden}"
           ".m{gap:6px}.cell{flex:1;height:100%;display:flex;align-items:center;justify-content:center}.m img,.m video{max-width:100%;max-height:100%}.ph{color:#9ca3af;text-align:center}.ph.bad{color:#f87171;font-weight:700}"
           ".t{flex:1}h2{font-size:19px;margin:0 0 6px;color:#fde68a}p{margin:4px 0}.kh{color:#cbd5e1;line-height:1.7}.cr{color:#94a3b8;font-size:13px}"
           ".ck span{display:inline-block;font-size:11px;padding:2px 6px;margin:2px;border-radius:4px}.y{background:#14532d}.n{background:#7f1d1d}"
           "ul{margin:6px 0 0;padding-left:18px;font-size:13px}.fail{color:#f87171}.warn{color:#fbbf24}")
    page = f'<html><head><meta charset=utf-8><style>{css}</style></head><body><h1>Image review · {e(title)}</h1>{body}</body></html>'
    tmp = out.with_suffix('.html')
    tmp.write_text(page, encoding='utf-8')
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1300, 'height': 800})
        pg.goto(tmp.resolve().as_uri(), wait_until='networkidle')
        pg.screenshot(path=str(out), full_page=True); b.close()
    tmp.unlink(missing_ok=True)


if __name__ == '__main__':
    main()
