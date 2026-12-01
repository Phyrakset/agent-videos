"""Assemble lesson A.5 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-10-5-appendix-a-multilayer-neural-networks'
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
c2=round(duration('l02')*.35)
cue('l02',6,'shutter','Docs: nn.Module',-10)
cue('l02',c2,'typing','Module code',-10)
fig=max(round(duration('l03')*.55),duration('l03')-240)
for i in range(4):cue('l03',10+round(i*round(duration('l03')*.55)*.16),'pop',f'Layer bar {i+1}',-15)
cue('l03',fig,'swipe','Figure A.9',-12)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l05',4,'chime-reveal','2,213 parameters',-13)
cue('l06',6,'typing','Seed and shape code',-8)
cue('l06',round(duration('l06')*.5),'shutter','Docs: nn.Linear weight shape',-10)
cue('l07',round(duration('l07')*.35),'whoosh-short','Softmax bars',-15)
c8=round(duration('l08')*.4)
cue('l08',6,'shutter','Docs: CrossEntropyLoss logits',-10)
cue('l08',c8,'whoosh-short','Logits vs softmax cards',-15)
for i in range(3):cue('l09',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['module docs','l02',[6,40,c2-1]],['module code','l02',[c2,c2+60,duration('l02')-10]],
 ['layer bars','l03',[10,round(duration('l03')*.4),fig-1]],['figure A.9','l03',[fig,fig+30,duration('l03')-5]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['parameter sums','l05',[0,40,duration('l05')-10]],
 ['init code + linear docs','l06',[0,round(duration('l06')*.5)+20,duration('l06')-10]],['softmax bars','l07',[round(duration('l07')*.35),round(duration('l07')*.6),duration('l07')-10]],
 ['cross entropy docs','l08',[6,40,c8-1]],['logits vs softmax','l08',[c8,c8+40,duration('l08')-10]],['recap','l09',[0,30,90]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l03':im.update(seconds=(duration('l03')-fig)/30,showFrom=f'l03+{fig}')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('A.5 measured narration and sound/effects prepared')
