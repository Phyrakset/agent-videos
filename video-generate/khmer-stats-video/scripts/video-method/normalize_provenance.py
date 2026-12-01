"""Normalise provenance.json entries written by older capture-text.py runs (bare file name, no 'type').

image_review.py looks entries up by 'images/<slug>/<file>' and needs a type; capture-text.py captures are real
web pages (url + phrase), so they become type 'screenshot'. Duplicate entries for one file keep the newest.
The original file is kept as provenance.pre-normalize.json next to it (never deleted).

Usage: python scripts/video-method/normalize_provenance.py <slug> [<slug> ...]
"""
import json, shutil, sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]


def normalize(slug):
    folder = PROJECT / 'public' / 'images' / slug
    prov = folder / 'provenance.json'
    data = json.loads(prov.read_text(encoding='utf-8'))
    out, changed, missing = {}, 0, []
    for e in data:
        e = dict(e)
        if not e['file'].startswith('images/'):
            e['file'] = f'images/{slug}/{e["file"]}'
            changed += 1
        if 'type' not in e and e.get('tool') == 'capture-text.py':
            e['type'] = 'screenshot'
            changed += 1
        if not (PROJECT / 'public' / e['file']).exists():
            missing.append(e['file'])
        out[e['file']] = e  # later entries (re-captures) win
    if not changed:
        print(f'{slug}: already normalised')
        return
    backup = folder / 'provenance.pre-normalize.json'
    if not backup.exists():
        shutil.copy2(prov, backup)
    prov.write_text(json.dumps(list(out.values()), ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'{slug}: {len(data)} -> {len(out)} entries, {changed} fixes' + (f', MISSING FILES: {missing}' if missing else ''))


if __name__ == '__main__':
    for s in sys.argv[1:]:
        normalize(s)
