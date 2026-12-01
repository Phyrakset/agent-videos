"""Assemble lesson A.4 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-10-4-appendix-a-automatic-differentiation'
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
cue('l02',8,'whoosh-short','Loss curve draws',-15)
cue('l02',round(duration('l02')*.45),'pop','Tangent slope',-14)
cue('l03',round(duration('l03')*.3),'typing','requires_grad lines',-10)
g1=round(duration('l04')*.3);g2=round(duration('l04')*.75)
cue('l04',4,'shutter','Docs: autograd.grad',-10)
cue('l04',30,'shutter','Docs: Tensor.backward',-10)
cue('l04',g1,'whoosh','Backward pass on the graph',-14)
cue('l04',g2,'shutter','Docs: Tensor.grad',-10)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l06',12,'chime-reveal','Negative gradients',-13)
figEnd=min(240,round(duration('l07')*.4))
cue('l07',6,'swipe','Figure A.8',-12)
for i in range(3):cue('l07',figEnd+10+round(i*(duration('l07')-figEnd)*.2),'pop',f'Chain step {i+1}',-15)
for i in range(3):cue('l08',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['slope','l02',[8,round(duration('l02')*.45),duration('l02')-10]],['tracking code','l03',[0,round(duration('l03')*.4),duration('l03')-10]],
 ['docs grad/backward','l04',[4,40,g1-1]],['backward pass','l04',[g1,g1+40,g2-1]],['docs .grad','l04',[g2,g2+20,duration('l04')-5]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['negative grads','l06',[12,40,duration('l06')-10]],
 ['figure A.8','l07',[6,40,figEnd-1]],['chain steps','l07',[figEnd,figEnd+60,duration('l07')-5]],['recap','l08',[0,30,90]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l07':im.update(seconds=(figEnd-6)/30,showFrom='l07+6')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('A.4 measured narration and sound/effects prepared')
