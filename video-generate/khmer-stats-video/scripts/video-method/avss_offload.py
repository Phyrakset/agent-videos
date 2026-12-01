"""Move (never delete) large intermediate render files of a FINISHED lesson off drive D: to an archive on C:, with a MANIFEST.
Kept on D: final.mp4, preview.mp4, .srt, validation/audio-qa/sync json, effects sheet, review stills.
Moved: out/<slug>/segments/, mix.wav, video-only.mp4, narration.wav (+ mix.join.json) and _archive/*-<slug>-pre-loudness-fix/.
Restore by moving the files back to the paths listed in MANIFEST.txt.

  python scripts/video-method/avss_offload.py <slug> [<slug> ...]
"""
import datetime, shutil, sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]
DEST = Path('C:/Users/SOPHY/video-generate-archive/khmer-stats-video')
MOVE = ['segments', 'mix.wav', 'video-only.mp4', 'narration.wav', 'mix.join.json']


def offload(slug, log=print):
    out = PROJECT / 'out' / slug
    if not (out / f'{slug}-final.mp4').exists() or not (out / f'{slug}-validation.json').exists():
        log(f'{slug}: not offloaded (no final video / validation yet)'); return 0
    dest = DEST / slug
    moved, total = [], 0
    items = [out / n for n in MOVE] + sorted((PROJECT / '_archive').glob(f'*-{slug}-pre-loudness-fix'))
    for src in items:
        if not src.exists():
            continue
        size = sum(f.stat().st_size for f in src.rglob('*')) if src.is_dir() else src.stat().st_size
        target = dest / ('_archive' if src.parent.name == '_archive' else 'out') / src.name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(src), str(target))
        moved.append(f'{src}  ->  {target}  ({size / 1e6:.1f} MB)'); total += size
    if moved:
        dest.mkdir(parents=True, exist_ok=True)
        with (dest / 'MANIFEST.txt').open('a', encoding='utf-8') as fh:
            fh.write(f"# {datetime.datetime.now().isoformat(timespec='seconds')} · moved off drive D: (disk full) by avss_offload.py; "
                     f"final video, preview, subtitles and QA files stay in out/{slug}/\n" + '\n'.join(moved) + '\n')
        with (out / 'OFFLOADED.txt').open('a', encoding='utf-8') as fh:
            fh.write(f"Intermediate render files moved to {dest} (see MANIFEST.txt there), {datetime.date.today()}.\n")
    log(f'{slug}: offloaded {total / 1e6:.0f} MB to {dest}')
    return total


if __name__ == '__main__':
    for s in sys.argv[1:]:
        offload(s)
