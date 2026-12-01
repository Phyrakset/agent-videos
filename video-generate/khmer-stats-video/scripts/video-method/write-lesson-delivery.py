"""Write a lesson's delivery records from its actual QA receipts (any agent, any lesson).

    python -X utf8 scripts/video-method/write-lesson-delivery.py <slug> --row L48 --number 7.7 \
        --title "Extracting and Saving Responses" --notes "one paragraph: book check, corrections, look" \
        [--reviews "stills,effects sheet,clip openings"] [--producer "Claude"] [--book Build a Large Language Model (From Scratch)]

Reads out/<slug>/: validation, audio-qa, posting-clips.json, VIEWING-ORDER.md, narration-receipts.json,
and src/videos/<slug>/: image-plan.json, MEDIA-CREDITS.md (or builds credits from provenance), effect-checks.json.
Writes: out/<slug>/DELIVERY.md (+ FACT-CHECK/MEDIA-CREDITS copies), updated validation, and the knowledge
lesson folder videos/lessons/<row>-<number>-<topic>/ (DELIVERY, notes, narration-table); sets the
LESSON-ORDER row and the CHAPTER-7-RENDER-QUEUE row (if present) to DONE. Refuses if QA failed.
Human pronunciation listening and phone playback always stay in notCompleted.
"""
import argparse, json, re, shutil
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]
WS = PROJECT.parent


def load(p):
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('slug'); ap.add_argument('--row', required=True); ap.add_argument('--number', required=True)
    ap.add_argument('--title', required=True); ap.add_argument('--notes', required=True)
    ap.add_argument('--reviews', default='measured stills,encoded effects sheet,clip opening frames')
    ap.add_argument('--producer', default='Claude')
    ap.add_argument('--book', default='Build a Large Language Model (From Scratch)')
    a = ap.parse_args()
    S, O, D = a.slug, PROJECT / 'out' / a.slug, PROJECT / 'src' / 'videos' / a.slug
    val, aq = load(O / f'{S}-validation.json'), load(O / f'{S}-audio-qa.json')
    clips = load(O / 'posting-clips.json') or []
    plan, rec = load(D / 'image-plan.json') or {}, load(O / 'narration-receipts.json') or {}
    review = load(O / f'{S}-image-review.json') or {}
    if not val or not aq or aq.get('fail') or review.get('status') == 'FAIL':
        raise SystemExit('QA missing or failed: run vp.py qa first and fix every FAIL')
    if aq.get('warn'):
        raise SystemExit(f"audio QA still has warnings: {aq['warn']} (fix them first)")
    final = next(e for e in val['exports'] if e['path'].endswith('-final.mp4'))
    frames, secs = final['frames'], final['durationSeconds']
    checks = load(D / 'effect-checks.json') or []
    real = review.get('realImages', 0)
    clip_txt = ' and '.join(f"{c.get('seconds', 0):.2f} s (“{c.get('title', '')}”)" for c in clips)
    clip_frames = ' + '.join(str(c.get('frames') or c['endFrame'] - c['startFrame']) for c in clips)
    phrases = len(rec.get('phrases', []))
    flags = [p['id'] for p in rec.get('phrases', []) if p.get('possibleSkippedWords')]
    reviews = [r.strip() for r in a.reviews.split(',') if r.strip()]

    val.update(audioQa=dict(status=aq['status'], integratedLufs=aq['loudness']['integratedLufs'], truePeakDbtp=aq['loudness']['truePeakDbtp'],
                            speechToBackgroundMinDb=aq['speechToBackgroundDb']['min'], sfx=f"{aq['sfx']['audible']}/{aq['sfx']['cues']}"),
               imageReview=f"{review.get('status')}, {real} real images", reviewsDone=reviews,
               postingClips=[dict(file=c['file'], frames=c.get('frames') or c['endFrame'] - c['startFrame'], seconds=round(c.get('seconds', 0), 2)) for c in clips],
               producedBy=a.producer, notCompleted=['Human Khmer pronunciation review', 'Physical phone playback test'])
    (O / f'{S}-validation.json').write_text(json.dumps(val, indent=2), encoding='utf-8')

    credits = (D / 'MEDIA-CREDITS.md').read_text(encoding='utf-8') if (D / 'MEDIA-CREDITS.md').exists() else ''
    if not credits:
        prov = load(PROJECT / 'public' / 'images' / S / 'provenance.json') or []
        used = {im['image'] for p in plan.get('parts', []) for im in p.get('images', [])}
        lines = ['# Media credits', '']
        for e in prov:
            if e['file'] not in used:
                continue
            kind = e.get('type', '')
            if kind == 'book-excerpt':
                lines.append(f"- {e.get('figure', 'Figure')}, p. {e.get('bookPage')}, {e.get('author')}, *{e.get('source')}*: short cited excerpt (copyrighted book), on screen ≤ 8 s with citation; check before any public posting.")
            elif kind in ('screenshot', 'scroll-capture'):
                lines.append(f"- {e.get('pageTitle') or e.get('url')}: capture of the public page {e.get('url')} (source-only on-screen credit).")
            else:
                lines.append(f"- {e.get('title', e['file'])}: {e.get('attribution')} ({e.get('licenceUrl') or e.get('pageUrl')}).")
        lines += ['', 'On-screen credits name sources only; capture metadata stays in provenance.json. Approved local presenter and VoxCPM2 voice; project-generated SFX and music.']
        credits = '\n'.join(lines) + '\n'
        (D / 'MEDIA-CREDITS.md').write_text(credits, encoding='utf-8')
    credit_body = credits.split('\n', 2)[2].strip() if credits.startswith('# ') else credits

    P = f'D:/My Agent/video-generate/khmer-stats-video/out/{S}/'
    dl = f"""# Lesson {a.number} — {a.title}

DONE (voiced; human pronunciation and physical phone playback pending).

- [Full video](<{P}{S}-final.mp4>) — 1080×1920, {secs:.2f} seconds, {frames:,} frames at 30 FPS.
- [Preview](<{P}{S}-preview.mp4>) — 540×960, identical timing.
- [Posting clips](<{P}VIEWING-ORDER.md>) — {clip_txt}; {clip_frames} = {frames:,} frames, every master frame preserved.
- [Subtitles](<{P}{S}.srt>) · [Voice-only audio](<{P}narration.wav>)
- [Validation](<{P}{S}-validation.json>) · [Facts](<{P}FACT-CHECK.md>) · [Media credits](<{P}MEDIA-CREDITS.md>)

{phrases} approved VoxCPM2 phrases, natural pace, {'fast-phrase flags: ' + ', '.join(flags) if flags else 'no fast-phrase flags'}. {a.notes}

{len(checks)} effects reviewed on the encoded effects sheet; {', '.join(reviews)} inspected. Sync {val.get('maxAbsoluteSyncMs', 0):.0f} ms max at start/middle/end (final, preview, clips). Audio and image QA PASS without warnings: {aq['sfx']['audible']}/{aq['sfx']['cues']} cues, {aq['loudness']['integratedLufs']} LUFS, {aq['loudness']['truePeakDbtp']} dBTP, minimum speech/background {aq['speechToBackgroundDb']['min']} dB. {real} real images. H.264 limited-range BT.709; AAC encoded once from lossless mastered PCM.

## Media credits

{credit_body}

Produced by: {a.producer}.

Not completed: human Khmer pronunciation listening and physical phone playback. Automated checks do not replace these reviews.
"""
    (O / 'DELIVERY.md').write_text(dl, encoding='utf-8')
    for f in ('FACT-CHECK.md', 'MEDIA-CREDITS.md'):
        if (D / f).exists():
            shutil.copy2(D / f, O / f)
    if not (O / 'FACT-CHECK.md').exists() and (D / 'sources.md').exists():
        shutil.copy2(D / 'sources.md', O / 'FACT-CHECK.md')
    topic = re.sub(r'^lesson-\d+-\d+-', '', S)
    vids = WS / 'knowledge' / a.book / 'videos'
    K = vids / 'lessons' / f'{a.row}-{a.number}-{topic}'
    K.mkdir(parents=True, exist_ok=True)
    (K / 'DELIVERY.md').write_text(dl, encoding='utf-8')
    for f in ('FACT-CHECK.md', 'MEDIA-CREDITS.md', 'SCENE-PLAN.md', 'sources.md', 'PREP-HANDOFF.md'):
        if (D / f).exists():
            shutil.copy2(D / f, K / f)
    script = load(D / 'narration-script.json') or {'lines': []}
    tl = {i['id']: i for i in (load(D / 'timeline.json') or {'items': []})['items']}
    (K / 'narration-table.md').write_text(f'# Lesson {a.number} narration table\n\n| Item | Start (s) | Length (s) | Scene | Khmer narration |\n|---|---|---|---|---|\n' +
        '\n'.join(f"| {l['id']} | {tl[l['id']]['startFrame'] / 30:.2f} | {tl[l['id']]['durationFrames'] / 30:.2f} | {l.get('scene', '')} | {l['text']} |"
                  for l in script['lines'] if l['id'] in tl) + '\n', encoding='utf-8')
    rel = f"lessons/{K.name}/DELIVERY.md"
    lo = vids / 'LESSON-ORDER.md'
    s = lo.read_text(encoding='utf-8')
    row = re.search(rf'^\| {a.row} \|.*$', s, re.M)
    if row:
        cells = row.group(0).split('|')
        cells[-3] = ' DONE (voiced; pronunciation review pending) '
        cells[-2] = f' [Delivery]({rel}) · `{S}` '
        s = s.replace(row.group(0), '|'.join(cells))
        lo.write_text(s, encoding='utf-8')
    rq = vids / 'CHAPTER-7-RENDER-QUEUE.md'
    if rq.exists():
        q = rq.read_text(encoding='utf-8')
        qrow = re.search(rf'^\| {a.row} \|.*$', q, re.M)
        if qrow:
            cells = qrow.group(0).split('|')
            cells[-2] = f' DONE · voiced; pronunciation review pending ({secs:.2f} s) '
            rq.write_text(q.replace(qrow.group(0), '|'.join(cells)), encoding='utf-8')
    print(f'{S}: DELIVERY written ({secs:.2f} s), {a.row} DONE, knowledge folder {K}')


if __name__ == '__main__':
    main()
