"""Assemble lesson A.3 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-10-3-appendix-a-computation-graphs'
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
docs=round(duration('l02')*.55)
for i in range(4):cue('l02',10+round(i*docs*.2),'pop',f'Graph step {i+1}',-15)
cue('l02',docs,'shutter','Docs: autograd records a DAG',-10)
for i in range(4):cue('l03',10+round(i*duration('l03')*.18),'pop',f'Value card {i+1}',-15)
cue('l04',6,'whoosh-short','Multiply node',-15)
cue('l04',round(duration('l04')*.15),'pop','Add node',-15)
cue('l04',round(duration('l04')*.4),'pop','Sigmoid node',-15)
cue('l04',round(duration('l04')*.4)+2,'shutter','Sigmoid curve',-4)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l06',4,'chime-reveal','Small loss 0.0852',-13)
figEnd=min(240,round(duration('l07')*.4))
cue('l07',6,'swipe','Figure A.7',-12)
cue('l07',figEnd+10,'pop','Nodes highlight',-15)
cue('l07',figEnd+round((duration('l07')-figEnd)*.6),'whoosh','Backward arrow',-15)
for i in range(3):cue('l08',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['graph steps','l02',[10,round(docs*.6),docs-1]],['autograd docs','l02',[docs,docs+30,duration('l02')-5]],
 ['value cards','l03',[10,round(duration('l03')*.4),duration('l03')-10]],['forward nodes','l04',[6,round(duration('l04')*.4)+10,duration('l04')-10]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['loss answer','l06',[0,30,duration('l06')-10]],
 ['figure A.7','l07',[6,40,figEnd-1]],['graph backward','l07',[figEnd,figEnd+40,duration('l07')-5]],['recap','l08',[0,30,90]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l07':im.update(seconds=(figEnd-6)/30,showFrom='l07+6')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('A.3 measured narration and sound/effects prepared')
