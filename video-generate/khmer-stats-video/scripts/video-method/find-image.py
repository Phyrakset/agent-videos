"""Find and download REAL, openly licensed images from the internet, with provenance.

Sources: Wikimedia Commons and Openverse (Flickr, museums, Wikimedia and other CC
collections, through the Openverse API). Both are licence-filtered.

  search:  python scripts/video-method/find-image.py search "gpu graphics card" [--source all|commons|openverse] [--limit 12] [--sheet]
           -> prints candidates (get id, size, licence, author, source) and saves
              build/image-search/<query>.json. Only reusable licences are listed.
  get:     python scripts/video-method/find-image.py get "File:Example.jpg"  --slug <video-slug> --part part-2 --purpose "..." [--name hero] [--width 1600]
           python scripts/video-method/find-image.py get "openverse:<uuid>" --slug <video-slug> --part part-2 --purpose "..." --name gpu-card
           -> public/images/<slug>/<name>.<ext> and appends public/images/<slug>/provenance.json
              (source page, author, licence + URL, attribution line, SHA-256, date).

Allowed: CC0, Public domain / PD-*, CC BY, CC BY-SA (attribution shown in the
video credits or delivery notes). Rejected: NC, ND, fair use, unknown licence.
Always LOOK at the downloaded image before using it (is it the right thing, a
diagram that is factually correct, free of watermarks and private people?).
"""
import argparse, datetime, hashlib, html, json, re, sys, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
API = 'https://commons.wikimedia.org/w/api.php'
OV = 'https://api.openverse.org/v1/images/'
UA = 'khmer-presenter-video-pipeline/1.0 (educational video tool; local script)'
OK = re.compile(r'^(cc0|public domain|pd\b|pd-|cc[ -]by(-sa)?[ -]?\d|cc[ -]by(-sa)?$)', re.I)
BAD = re.compile(r'\b(nc|nd|non-?commercial|no ?deriv|fair use)\b', re.I)


def fetch(url, timeout=60):
    """GET with polite retry: Wikimedia answers 429 when requests come too fast."""
    import time, urllib.error
    for attempt in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 502, 503, 504) or attempt == 4:
                raise
            wait = int(e.headers.get('Retry-After') or 0) or 5 * 2 ** attempt
            print(f'  server busy ({e.code}), retrying in {min(wait, 60)}s ... (if it persists, wait ~15 min; do not hammer)', file=sys.stderr)
            time.sleep(min(wait, 60))


STEPS = (330, 500, 960, 1280, 1920)            # Wikimedia standard thumbnail widths: cached, rarely rate-limited


def snap(width):
    return next((w for w in STEPS if w >= width), STEPS[-1])


def get_json(params):
    url = API + '?' + urllib.parse.urlencode({**params, 'format': 'json', 'formatversion': 2})
    return json.loads(fetch(url, 30))


def clean(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()


def info(page):
    ii = (page.get('imageinfo') or [{}])[0]
    m = ii.get('extmetadata', {})
    lic = clean(m.get('LicenseShortName', {}).get('value'))
    return dict(title=page['title'], width=ii.get('width'), height=ii.get('height'), mime=ii.get('mime'),
                licence=lic, licenceUrl=clean(m.get('LicenseUrl', {}).get('value')),
                author=clean(m.get('Artist', {}).get('value')) or clean(m.get('Credit', {}).get('value')),
                attributionRequired=clean(m.get('AttributionRequired', {}).get('value')) == 'true',
                description=clean(m.get('ImageDescription', {}).get('value'))[:200],
                pageUrl=ii.get('descriptionurl'), url=ii.get('url'), thumbUrl=ii.get('thumburl'))


def allowed(lic):
    return bool(lic) and OK.search(lic) is not None and BAD.search(lic) is None


def commons_search(q, limit):
    d = get_json(dict(action='query', generator='search', gsrsearch=f'filetype:bitmap|drawing {q}', gsrnamespace=6,
                      gsrlimit=min(50, limit * 3), prop='imageinfo', iiprop='url|size|mime|extmetadata', iiurlwidth=500))
    pages = sorted(d.get('query', {}).get('pages', []), key=lambda p: p.get('index', 0))
    rows = [r for r in (info(p) for p in pages) if allowed(r['licence'])][:limit]
    for r in rows:
        r.update(id=r['title'], source='Wikimedia Commons')
    return rows


OV_LIC = {'cc0': 'CC0', 'pdm': 'Public Domain Mark', 'by': 'CC BY', 'by-sa': 'CC BY-SA'}


def ov_row(r):
    code = (r.get('license') or '').lower()
    lic = f"{OV_LIC.get(code, code.upper())} {r.get('license_version') or ''}".strip()
    return dict(id='openverse:' + r['id'], title=r.get('title') or r['id'], width=r.get('width'), height=r.get('height'),
                mime=None, licence=lic, licenceUrl=r.get('license_url'), author=r.get('creator') or '',
                attributionRequired=code in ('by', 'by-sa'), description=(r.get('attribution') or '')[:200],
                pageUrl=r.get('foreign_landing_url'), url=r.get('url'), thumbUrl=r.get('thumbnail'),
                source=f"Openverse / {r.get('source') or r.get('provider') or 'unknown'}")


def openverse_search(q, limit):
    url = OV + '?' + urllib.parse.urlencode(dict(q=q, license='by,by-sa,cc0,pdm', page_size=min(50, limit), mature='false'))
    rows = [ov_row(r) for r in json.loads(fetch(url, 30)).get('results', [])]
    return [r for r in rows if allowed(r['licence'])][:limit]


def search(q, limit, sheet=False, source='all'):
    rows = []
    if source in ('all', 'commons'):
        rows += commons_search(q, limit)
    if source in ('all', 'openverse'):
        try:
            rows += openverse_search(q, limit)
        except Exception as e:  # keep Commons results if Openverse is down or rate-limited
            print(f'  Openverse unavailable ({e}); showing Commons only', file=sys.stderr)
    out = ROOT / 'build' / 'image-search'
    out.mkdir(parents=True, exist_ok=True)
    f = out / (re.sub(r'[^a-z0-9]+', '-', q.lower()).strip('-')[:60] + '.json')
    f.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding='utf-8')
    for i, r in enumerate(rows, 1):
        print(f"{i:2d}. [{r['source']}] {r['title']}\n    get id: {r['id']}\n    {r['width']}x{r['height']}  {r['licence']}  by {(r['author'] or '')[:60]}\n    {r['pageUrl']}")
    print(f'\n{len(rows)} reusable results saved to {f}')
    if sheet and rows:
        png = f.with_suffix('.png')
        make_sheet(q, rows, png)
        print(f'candidate sheet (LOOK at it before choosing): {png}')


def make_sheet(q, rows, out):
    """Numbered thumbnail grid with size and licence, so candidates are compared by eye."""
    from playwright.sync_api import sync_playwright
    cards = ''.join(
        f'<div class=c><img src="{html.escape(r["thumbUrl"] or r["url"])}"><b>{i}</b>'
        f'<p>{html.escape(r["title"].removeprefix("File:")[:70])}<br><span>{r["width"]}x{r["height"]} · {html.escape(r["licence"])} · {html.escape(r.get("source", ""))}</span></p></div>'
        for i, r in enumerate(rows, 1))
    css = ('body{margin:0;padding:16px;background:#111;color:#eee;font:14px sans-serif}h1{font-size:20px}'
           '.g{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.c{position:relative;background:#222;border-radius:8px;overflow:hidden}'
           'img{width:100%;height:220px;object-fit:cover;display:block}b{position:absolute;top:6px;left:8px;font-size:28px;color:#fde047;text-shadow:0 0 6px #000}'
           'p{margin:6px 8px 10px}span{color:#9ca3af}')
    page = f'<html><head><meta charset=utf-8><style>{css}</style></head><body><h1>Candidates: {html.escape(q)}</h1><div class=g>{cards}</div></body></html>'
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1400, 'height': 900}, user_agent=UA)
        pg.set_content(page, wait_until='networkidle', timeout=90000)
        pg.screenshot(path=str(out), full_page=True)
        b.close()


def save(slug, name, data, entry):
    dest_dir = ROOT / 'public' / 'images' / slug
    dest_dir.mkdir(parents=True, exist_ok=True)
    dest = dest_dir / name
    if dest.exists():
        sys.exit(f'{dest} exists -- choose another --name (never overwrite assets a video may use)')
    dest.write_bytes(data)
    entry = dict(file=f'images/{slug}/{dest.name}', **entry, sha256=hashlib.sha256(data).hexdigest(), retrieved=datetime.date.today().isoformat())
    prov = dest_dir / 'provenance.json'
    items = json.loads(prov.read_text(encoding='utf-8')) if prov.exists() else []
    items.append(entry)
    prov.write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f"saved {dest}\n  {entry['attribution']}\n  provenance -> {prov}")


def get_openverse(ident, slug, name, part=None, purpose=None):
    oid = ident.split(':', 1)[1]
    r = ov_row(json.loads(fetch(OV + oid + '/', 30)))
    if not allowed(r['licence']):
        sys.exit(f"licence not reusable: {r['licence'] or 'unknown'} -- pick another image")
    ext = Path(urllib.parse.urlparse(r['url']).path).suffix.lower()
    if ext not in ('.jpg', '.jpeg', '.png', '.webp'):
        ext = '.jpg'
    name = name or re.sub(r'[^a-z0-9]+', '-', r['title'].lower()).strip('-')[:50] or oid[:8]
    save(slug, f'{name}{ext}', fetch(r['url']), dict(part=part, purpose=purpose, width=r['width'], height=r['height'],
         type='photo-or-illustration', source=r['source'], openverseId=oid, title=r['title'], pageUrl=r['pageUrl'],
         author=r['author'], licence=r['licence'], licenceUrl=r['licenceUrl'], attributionRequired=r['attributionRequired'],
         description=r['description'], downloadedFrom=r['url'],
         attribution=f"{r['author'] or 'Unknown author'}, {r['licence']}, via {r['source'].split(' / ')[-1].title()} (Openverse)"))


def get(title, slug, name, width, part=None, purpose=None):
    if title.startswith('openverse:'):
        return get_openverse(title, slug, name, part, purpose)
    if not title.startswith('File:'):
        title = 'File:' + title
    q = dict(action='query', titles=title, prop='imageinfo', iiprop='url|size|mime|extmetadata')
    page = get_json({**q, 'iiurlwidth': snap(width)})['query']['pages'][0]
    if 'missing' in page:
        sys.exit(f'not found: {title}')
    r = info(page)
    if not allowed(r['licence']):
        sys.exit(f"licence not reusable: {r['licence'] or 'unknown'} -- pick another image")
    # Originals on upload.wikimedia.org are aggressively rate-limited (HTTP 429); standard-width
    # thumbnails are cached and served. Take the largest standard width <= original and <= requested.
    w = max([s for s in STEPS if s <= min(width, r['width'] or width)] or [STEPS[0]])
    if w != snap(width):
        r = info(get_json({**q, 'iiurlwidth': w})['query']['pages'][0])
    src = r['thumbUrl'] or r['url']
    ext = Path(urllib.parse.urlparse(src).path).suffix.lower() or '.jpg'
    name = name or re.sub(r'[^a-z0-9]+', '-', Path(title[5:]).stem.lower()).strip('-')[:50]
    save(slug, f'{name}{ext}', fetch(src), dict(part=part, purpose=purpose, width=r['width'], height=r['height'],
         type='photo-or-illustration', source='Wikimedia Commons',
         **{k: r[k] for k in ('title', 'pageUrl', 'author', 'licence', 'licenceUrl', 'attributionRequired', 'description')},
         attribution=f"{r['author'] or 'Unknown author'}, {r['licence']}, via Wikimedia Commons", downloadedFrom=src))


for _s in (sys.stdout, sys.stderr):          # Khmer / accented names on the Windows console
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest='cmd', required=True)
    s = sub.add_parser('search'); s.add_argument('query'); s.add_argument('--limit', type=int, default=12)
    s.add_argument('--sheet', action='store_true', help='render a numbered thumbnail sheet to compare candidates by eye')
    s.add_argument('--source', choices=['all', 'commons', 'openverse'], default='all', help='where to search (default: both)')
    g = sub.add_parser('get'); g.add_argument('title'); g.add_argument('--slug', required=True)
    g.add_argument('--name'); g.add_argument('--width', type=int, default=1920, help='snapped to a standard width: 330, 500, 960, 1280, 1920')
    g.add_argument('--part', help='image-plan part id this image serves, e.g. part-2')
    g.add_argument('--purpose', help='what the image teaches in that part')
    a = ap.parse_args()
    search(a.query, a.limit, a.sheet, a.source) if a.cmd == 'search' else get(a.title, a.slug, a.name, a.width, a.part, a.purpose)


if __name__ == '__main__':
    main()
