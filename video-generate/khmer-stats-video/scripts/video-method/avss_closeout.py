"""AI Voice and Smart Slides · automatic close-out after QA PASS (used by avss_queue.py; also runnable by hand):
DELIVERY.md, LESSON-ORDER DONE (planned + scaffolded rows), SESSION-MEMORY line, claim release, knowledge sync.

  python scripts/video-method/avss_closeout.py <slug>
"""
import json, os, re, subprocess, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[1]
KNOW = PROJECT.parent / 'knowledge' / 'AI Voice and Smart Slides' / 'videos'
ENV = dict(os.environ, VP_AGENT=os.environ.get('VP_AGENT', 'claude-code'), PYTHONIOENCODING='utf-8')


def vp(*args):
    return subprocess.run([sys.executable, str(HERE / 'vp.py'), *args], cwd=PROJECT, env=ENV).returncode


def closeout(slug, log=print):
    out = PROJECT / 'out' / slug
    val = json.loads((out / f'{slug}-validation.json').read_text(encoding='utf-8'))
    qa = json.loads((out / f'{slug}-audio-qa.json').read_text(encoding='utf-8'))
    m = re.match(r'lesson-(\d+)-(\d+)-(.+)', slug)
    num, topic = f'{m.group(1)}.{m.group(2)}', m.group(3)
    order = KNOW / 'LESSON-ORDER.md'
    text = order.read_text(encoding='utf-8')
    row = next((l for l in text.splitlines() if re.match(rf'\| L\d+ \| {re.escape(num)} \|', l)), None)
    lid = row.split('|')[1].strip() if row else 'L??'
    title = row.split('|')[3].strip() if row else slug
    text = re.sub(rf'^(\| {lid} \| {re.escape(num)} \|.*\| )[^|]*(\|)\s*$', r'\1DONE \2', text, count=1, flags=re.M)
    text = re.sub(rf'(\| `{re.escape(slug)}` \| `[^`]+` \| )[^|]*\|', r'\1DONE |', text, count=1)
    order.write_text(text, encoding='utf-8')
    fin = val['exports'][0]
    loud = qa.get('loudness', {})
    src = PROJECT / 'src' / 'videos' / slug / 'sources.md'
    credits = src.read_text(encoding='utf-8').split('## Media credits', 1)[-1].strip() if src.exists() else '(see sources.md)'
    folder = KNOW / 'lessons' / f'{lid}-{num}-{topic}'
    folder.mkdir(parents=True, exist_ok=True)
    O = f'D:/My Agent/video-generate/khmer-stats-video/out/{slug}'
    body = [
        f'# [AI Voice and Smart Slides] Lesson {num} — {title}', '',
        'DONE (voiced; human Khmer pronunciation and physical phone playback pending).', '',
        f"- [Full video](<{O}/{slug}-final.mp4>) — 1080×1920, {fin['durationSeconds']:.2f} s, {fin['frames']:,} frames at 30 FPS.",
        f'- [Preview](<{O}/{slug}-preview.mp4>) — 540×960, identical timing.',
        f'- [Subtitles](<{O}/{slug}.srt>) · [Validation](<{O}/{slug}-validation.json>) · [Audio QA](<{O}/{slug}-audio-qa.json>) · '
        f'[Effects sheet](<{O}/{slug}-encoded-effects-review.jpg>)',
        f'- Sources: [sources.md](<D:/My Agent/video-generate/khmer-stats-video/src/videos/{slug}/sources.md>) · plan: LESSON-PLANS.md {lid} · '
        f'script generator: khmer-stats-video/scripts/prepare-avss-{lid.lower()}.py', '',
        f"QA (automatic, avss_queue.py): sync max {val.get('maxAbsoluteSyncMs')} ms; audio {qa.get('status')} at {loud.get('integratedLufs')} LUFS / "
        f"{loud.get('truePeakDbtp')} dBTP; image review PASS; encoded effects sheet written. Script, images and stills were checked by Claude Code "
        'before the lesson entered the queue.', '',
        '## Media credits', '', credits, '',
        'Produced by: Claude Code (unattended series run; standing script approval 2026-11-24).', '',
        'Not completed: human Khmer pronunciation listening, physical phone playback, visual review of the encoded effects sheet by a person.', '']
    (folder / 'DELIVERY.md').write_text('\n'.join(body), encoding='utf-8')
    with (PROJECT.parent / 'SESSION-MEMORY.md').open('a', encoding='utf-8') as fh:
        fh.write(f"\n## Completion {num} [AI Voice and Smart Slides] — avss_queue (Claude Code), {time.strftime('%Y-%m-%d')}\n"
                 f"{lid} {num} {title} DONE: {fin['durationSeconds']:.2f} s, sync {val.get('maxAbsoluteSyncMs')} ms, "
                 f"{loud.get('integratedLufs')} LUFS. Pronunciation + phone review pending.\n")
    vp('release', slug, '--agent', ENV['VP_AGENT'], '--status', 'done', '--note', f'{lid} DONE by avss_queue: QA PASS')
    vp('knowledge')
    log(f'{slug}: CLOSED OUT ({lid} DONE, DELIVERY.md written, claim released)')
    try:  # drive D: is small (40 GB): move this lesson's intermediate render files to the C: archive (never deleted)
        from avss_offload import offload
        offload(slug, log)
    except Exception as exc:  # offload is housekeeping; never fail the close-out for it
        log(f'{slug}: offload skipped ({exc})')


if __name__ == '__main__':
    closeout(sys.argv[1])
