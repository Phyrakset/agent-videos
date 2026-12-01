"""Backfill provenance.json entries for cropped images (crop inherits the parent capture's URL and title).

  python scripts/video-method/crop_provenance.py scripts/prepare-avss-l03-crops.py [...]
Reads each crop script's D (folder) and CROPS {out: (source, box)} without running the crops.
Also links same-named images found in another lesson's folder (copied crops). Reports images still without provenance.
"""
import ast, datetime, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def parse(script):
    tree = ast.parse(Path(script).read_text(encoding='utf-8'))
    d = crops = None
    for n in tree.body:
        if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name):
            name = n.targets[0].id
            if name == 'D' and isinstance(n.value, ast.Call):
                d = ast.literal_eval(n.value.args[0])
            elif name == 'CROPS':
                crops = ast.literal_eval(n.value)
    return ROOT / d, crops or {}


def entries(folder):
    p = folder / 'provenance.json'
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else []


def key(e):
    return e['file'].split('/')[-1]


def main():
    for script in sys.argv[1:]:
        folder, crops = parse(script)
        data = entries(folder)
        have = {key(e): e for e in data}
        for out, val in crops.items():
            src = val[0]
            if out in have or src not in have:
                continue
            parent = have[src]
            e = {k: v for k, v in parent.items() if k in ('url', 'pageTitle', 'phrase')}
            e.update(file=f'images/{folder.name}/{out}', type='screenshot', crop=True, derivedFrom=src, box=list(val[1]) if len(val) > 1 else None,
                     cropScript=Path(script).as_posix(), captured=parent.get('captured'),
                     added=datetime.datetime.now().isoformat(timespec='seconds'))
            data.append(e); have[out] = e
        for img in sorted(folder.glob('*.png')):
            if img.name in have:
                continue
            for other in (ROOT / 'public' / 'images').iterdir():
                if other == folder or not (other / 'provenance.json').exists():
                    continue
                hit = {key(x): x for x in entries(other)}.get(img.name)
                if hit:
                    e = dict(hit, file=f'images/{folder.name}/{img.name}', copiedFrom=f'images/{other.name}/{img.name}')
                    data.append(e); have[img.name] = e; break
        (folder / 'provenance.json').write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')
        missing = [p.name for p in sorted(folder.glob('*.png')) if p.name not in have]
        print(folder.name, 'entries', len(data), 'still missing:', missing)


if __name__ == '__main__':
    main()
