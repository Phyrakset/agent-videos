"""Assemble lesson A.7 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-10-7-appendix-a-typical-training-loop'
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
subprocess.run([sys.executable, '-X', 'utf8', 'scripts/video-method/vp.py', 'assemble', SLUG], env=env, check=True)
tl = json.loads((source / 'timeline.json').read_text(encoding='utf-8'))
items = {item['id']: item for item in tl['items']}
cues=[]
def duration(ref):return items[ref]['durationFrames']
def cue(ref,offset,sfx,note,gainDb=-15):
 cues.append(dict(frame=items[ref]['startFrame']+round(offset),sfx=sfx,note=note,gainDb=gainDb))
cue('l01',8,'whoosh-short','Title reveal',-16)
h2=round(duration('l02')*.5)
for i in range(3):cue('l02',10+round(i*h2*.25),'pop',f'Setup step {i+1}',-15)
cue('l02',h2,'shutter','Docs: SGD',-10)
h3=round(duration('l03')*.72)
for i in range(5):cue('l03',10+round(i*h3*.17),'pop',f'Loop step {i+1}',-15)
cue('l03',h3,'shutter','Docs: zero_grad',-10)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l05',round(duration('l05')*.2),'pop','Gradients add up',-14)
cue('l05',round(duration('l05')*.3),'swipe','Gradient reset starts',-14)
cue('l05',round(duration('l05')*.6),'shutter','Docs: grad accumulates',-10)
h6=round(duration('l06')*.6)
cue('l06',10,'whoosh-short','train vs eval cards',-15)
cue('l06',h6,'shutter','Docs: Module.training',-10)
for i in range(6):cue('l07',10+round(i*duration('l07')*.1),'tick',f'Loss bar {i+1}',-14)
cue('l08',10,'chime-reveal','100% accuracy',-13)
for i in range(3):cue('l09',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['setup + SGD docs','l02',[10,h2+20,duration('l02')-10]],['loop steps','l03',[10,round(h3*.6),h3-1]],['zero_grad docs','l03',[h3,h3+20,duration('l03')-5]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['accumulate + docs','l05',[round(duration('l05')*.2),round(duration('l05')*.6)+20,duration('l05')-10]],
 ['gradient reset','l05',[round(duration('l05')*.3),round(duration('l05')*.4),round(duration('l05')*.55)]],['train vs eval','l06',[10,round(h6*.6),h6-1]],['Module docs','l06',[h6,h6+20,duration('l06')-5]],['loss bars','l07',[10,round(duration('l07')*.5),duration('l07')-10]],
 ['accuracy','l08',[10,40,duration('l08')-10]],['recap','l09',[0,30,90]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
print('A.7 measured narration and sound/effects prepared')
