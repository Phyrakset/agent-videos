"""Find and crop a figure from a source book / PDF, with its citation.

Book figures are the "real image from the book" option. Two uses:
  * reference (default): the crop goes to build/<slug>/book-figures/, never into the
    video. Look at it, then REDRAW the figure with the visual kit (src/videos/visual-kit)
    and put the citation on screen. This is always allowed.
  * excerpt (--excerpt): the crop goes to public/images/<slug>/ with a provenance entry of
    type "book-excerpt", so the video can show the real figure. Rules (real-images.md §2a):
    one figure, cropped tight (never a whole page), cited on screen, shown <= 8 s, at most
    2 per video, and listed in DELIVERY.md as a copyrighted excerpt to check before posting.

  find:    python scripts/video-method/book-figure.py find --source "Build a Large Language Model (From Scratch)" "Figure 7.4"
           -> PDF page(s) whose text contains the caption, with the printed book page.
  crop:    python scripts/video-method/book-figure.py crop --source "<Title>" --pdf-page 229 --slug <slug> --name fig-7-4
               [--box 0.08,0.12,0.92,0.58]   (left,top,right,bottom as page fractions; default whole page for a first look)
               [--figure "Figure 7.4"] [--part part-3 --purpose "..."] [--excerpt] [--dpi 200]
"""
import argparse, datetime, hashlib, json, re, subprocess, sys, tempfile
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]
KNOWLEDGE = PROJECT.parent / 'knowledge'
for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass


def source_info(title):
    f = KNOWLEDGE / title / 'source.json'
    if not f.exists():
        sys.exit(f'no source.json for {title!r} in {KNOWLEDGE}')
    d = json.loads(f.read_text(encoding='utf-8'))
    pdfs = [PROJECT.parent / p for p in d.get('files', []) if p.lower().endswith('.pdf')]
    if not pdfs or not pdfs[0].exists():
        sys.exit(f'source {title!r} has no PDF file on disk')
    return d, pdfs[0], int(d.get('pageOffset') or 0)


def tool(name):
    import shutil
    p = shutil.which(name)
    if not p:
        sys.exit(f'{name} (Poppler) not found on PATH')
    return p


def find(a):
    d, pdf, off = source_info(a.source)
    text = subprocess.run([tool('pdftotext'), '-layout', '-enc', 'UTF-8', str(pdf), '-'], capture_output=True).stdout.decode('utf-8', 'ignore')
    pat = re.compile(re.escape(a.caption).replace(r'\ ', r'\s+'), re.I)
    hits = 0
    for i, page in enumerate(text.split('\f'), 1):
        for m in pat.finditer(page):
            line = page[m.start():].split('\n', 1)[0].strip()
            print(f'PDF page {i} (book page {i - off}): {line[:110]}')
            hits += 1
    if not hits:
        print('no match; try a shorter caption, e.g. "Figure 7.4"')


def crop(a):
    from PIL import Image
    d, pdf, off = source_info(a.source)
    with tempfile.TemporaryDirectory() as t:
        subprocess.run([tool('pdftoppm'), '-f', str(a.pdf_page), '-l', str(a.pdf_page), '-r', str(a.dpi), '-png', '-singlefile',
                        str(pdf), str(Path(t) / 'p')], check=True)
        im = Image.open(Path(t) / 'p.png').convert('RGB')
        if a.box:
            l, tp, r, b = [float(x) for x in a.box.split(',')]
            W, H = im.size
            im = im.crop((round(l * W), round(tp * H), round(r * W), round(b * H)))
            if a.excerpt and (r - l) * (b - tp) > 0.7:
                sys.exit('excerpt box covers most of the page: crop tightly to the one figure (real-images.md §2a)')
        elif a.excerpt:
            sys.exit('--excerpt needs --box: never publish a whole book page')
        book_page = a.pdf_page - off
        cite = f"Source: {d.get('author', '')}, {d['title']}" + (f", {a.figure}" if a.figure else '') + f", p. {book_page}"
        if a.excerpt:
            dest_dir = PROJECT / 'public' / 'images' / a.slug
        else:
            dest_dir = PROJECT / 'build' / a.slug / 'book-figures'
        dest_dir.mkdir(parents=True, exist_ok=True)
        dest = dest_dir / f'{a.name}.png'
        if dest.exists():
            sys.exit(f'{dest} exists -- choose another --name')
        im.save(dest)
    data = dest.read_bytes()
    entry = dict(file=f'images/{a.slug}/{dest.name}' if a.excerpt else str(dest.relative_to(PROJECT)).replace('\\', '/'),
                 part=a.part, purpose=a.purpose, type='book-excerpt' if a.excerpt else 'book-reference',
                 source=d['title'], author=d.get('author'), pdf=str(pdf.relative_to(PROJECT.parent)).replace('\\', '/'),
                 pdfPage=a.pdf_page, bookPage=book_page, figure=a.figure, box=a.box, width=im.size[0], height=im.size[1],
                 licence='Copyrighted book: short cited excerpt' if a.excerpt else 'Reference only (not shown in the video)',
                 attributionRequired=True, attribution=cite, sha256=hashlib.sha256(data).hexdigest(),
                 retrieved=datetime.date.today().isoformat())
    prov = dest_dir / 'provenance.json'
    items = json.loads(prov.read_text(encoding='utf-8')) if prov.exists() else []
    items.append(entry)
    prov.write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'saved {dest} ({im.size[0]}x{im.size[1]})\n  on-screen citation: {cite}\n  provenance -> {prov}')
    print('LOOK at it. ' + ('Show it <= 8 s with the citation visible.' if a.excerpt
                            else 'Redraw it with src/videos/visual-kit and show the citation on screen.'))


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest='cmd', required=True)
    f = sub.add_parser('find'); f.add_argument('caption'); f.add_argument('--source', required=True)
    c = sub.add_parser('crop'); c.add_argument('--source', required=True); c.add_argument('--pdf-page', type=int, required=True)
    c.add_argument('--slug', required=True); c.add_argument('--name', required=True); c.add_argument('--box')
    c.add_argument('--figure'); c.add_argument('--part'); c.add_argument('--purpose')
    c.add_argument('--excerpt', action='store_true'); c.add_argument('--dpi', type=int, default=200)
    a = ap.parse_args()
    find(a) if a.cmd == 'find' else crop(a)


if __name__ == '__main__':
    main()
