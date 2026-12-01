"""Assemble lesson 7.1 from completed, verified local narration; align sound cues."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import statistics
import wave

ROOT = Path(__file__).resolve().parents[2]
os.chdir(ROOT)
SLUG = 'lesson-7-1-introduction-to-instruction-fine-tuning'
source = ROOT / 'src/videos' / SLUG
script = json.loads((source / 'narration-script.json').read_text(encoding='utf-8'))
texts = {line['id']: line['text'] for line in script['lines']}
receipts = []
for line in script['lines']:
    wav = ROOT / 'public/audio' / f'{SLUG}-voiced/chunks' / f"{line['id']}.wav"
    with wave.open(str(wav)) as recording:
        assert (recording.getnchannels(), recording.getsampwidth(), recording.getframerate()) == (1, 2, 48000)
        samples = recording.getnframes()
    receipts.append(dict(id=line['id'], sampleCount=samples, seconds=samples / 48000,
                         sha256=hashlib.sha256(wav.read_bytes()).hexdigest(),
                         charactersPerSecond=len(line['text']) / (samples / 48000)))
median = statistics.median(r['charactersPerSecond'] for r in receipts)
for receipt in receipts:
    receipt['possibleSkippedWords'] = receipt['charactersPerSecond'] > median * 1.5
out = ROOT / 'out' / SLUG
out.mkdir(parents=True, exist_ok=True)
(out / 'narration-receipts.json').write_text(json.dumps(dict(phrases=receipts, medianCharactersPerSecond=median,
    pronunciationReview='pending human Khmer listening'), indent=2), encoding='utf-8')
textdir = ROOT / 'build/texts'
textdir.mkdir(parents=True, exist_ok=True)
(textdir / f'{SLUG}-voiced.json').write_text(json.dumps(texts, ensure_ascii=False), encoding='utf-8')
env = dict(os.environ, CHROOT=str(ROOT / 'public/audio'))
subprocess.run([sys.executable, '-X', 'utf8', 'scripts/comparison-editions/assemble_generic.py', SLUG], env=env, check=True)
tl = json.loads((source / 'timeline.json').read_text(encoding='utf-8'))
items = {item['id']: item for item in tl['items']}
cues = []
def cue(ref, offset, sfx, note, **kw):
    cues.append(dict(frame=items[ref]['startFrame'] + round(offset), sfx=sfx, note=note, **kw))
cue('l01', 8, 'whoosh-short', 'First title line enters')
for i in range(4):
    cue('l02', 14 + i * 16, 'pop', f'Next-word tile {i + 1}', gainDb=-16)
cue('l03', 8, 'key', 'First typed instruction character', gainDb=-12)
for i in range(3):
    cue('h01', round(i * items['h01']['durationFrames'] / 3), 'tick', f'Countdown {3 - i}', gainDb=-12)
cue('h02', 22, 'click', 'Quiz cursor press (Kit.Quiz press = select + 22)')
cue('l05', 8, 'notification', 'Notebook response appears')
for i in range(3):
    cue('l06', 12 + i * 22, 'pop', f'Instruction/response card {i + 1}', gainDb=-15)
cue('l07', 20, 'swipe', 'Before/after wipe begins at l07 + 20')
for offset in [10, round(items['l08']['durationFrames'] * .3), round(items['l08']['durationFrames'] * .62)]:
    cue('l08', offset, 'pop', 'Roadmap stage enters', gainDb=-15)
cue('h03', 0, 'shutter', 'Author source screenshot appears')
for i in range(3):
    cue('l09', i * 18, 'pop', f'Recap item {i + 1}', gainDb=-15)
(source / 'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded visual/audio verification pending', bed='bed-tech', cues=sorted(cues, key=lambda c: c['frame'])), indent=2), encoding='utf-8')
print('Measured timeline and 7.1 sound cues prepared')
checks = [
    ['headline', 'l01', [0, 35, 85]],
    ['autocomplete tiles', 'l02', [0, 60, round(items['l02']['durationFrames'] * .55) + 45]],
    ['chat typing', 'l03', [0, round(items['l03']['durationFrames'] * .3), round(items['l03']['durationFrames'] * .65) + 15]],
    ['countdown', 'h01', [0, 50, 99]],
    ['selection', 'h02', [0, 24, 40]],
    ['echo highlight', 'l05', [0, 60, round(items['l05']['durationFrames'] * .3) + 80]],
    ['pair cards', 'l06', [0, 50, round(items['l06']['durationFrames'] * .6) + 20]],
    ['before-after wipe', 'l07', [0, 35, 60]],
    ['roadmap stages', 'l08', [0, round(items['l08']['durationFrames'] * .3) + 12, round(items['l08']['durationFrames'] * .62) + 46]],
    ['source reading card', 'h03', [0, 12, 100]],
    ['recap', 'l09', [0, 30, 85]],
]
for _, ref, offsets in checks:
    assert all(0 <= offset < items[ref]['durationFrames'] for offset in offsets), ref
(source / 'effect-checks.json').write_text(json.dumps(checks, indent=2), encoding='utf-8')
