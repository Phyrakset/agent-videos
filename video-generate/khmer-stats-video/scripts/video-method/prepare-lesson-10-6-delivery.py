"""Assemble lesson A.6 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-10-6-appendix-a-efficient-data-loaders'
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
cue('l02',8,'pop','Toy points',-15)
f3=min(240,round(duration('l03')*.4))
cue('l03',6,'swipe','Figure A.10',-12)
cue('l03',f3,'typing','ToyDataset code',-4)
cue('l03',f3+round((duration('l03')-f3)*.55),'shutter','Docs: map-style dataset',-10)
for i in range(3):cue('l04',10+round(i*duration('l04')*.25),'pop',f'Loader setting {i+1}',-15)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l06',6,'chime-reveal','Three batches',-13)
cue('l06',round(duration('l06')*.55),'whoosh-short','drop_last removes the last batch',-14)
f7=min(240,round(duration('l07')*.5))
cue('l07',6,'swipe','Figure A.11',-12)
cue('l07',f7,'whoosh-short','Workers comparison',-15)
for i in range(3):cue('l08',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['toy scatter','l02',[8,round(duration('l02')*.5),duration('l02')-10]],
 ['figure A.10','l03',[6,40,f3-1]],['dataset code + docs','l03',[f3,f3+round((duration('l03')-f3)*.55)+20,duration('l03')-5]],
 ['loader settings','l04',[10,round(duration('l04')*.5),duration('l04')-10]],['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],
 ['batches and drop_last','l06',[6,round(duration('l06')*.55)+20,duration('l06')-10]],['figure A.11','l07',[6,40,f7-1]],['workers comparison','l07',[f7,f7+40,duration('l07')-5]],['recap','l08',[0,30,90]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l03':im.update(seconds=(f3-6)/30,showFrom='l03+6')
  if im['kind']=='book-excerpt' and part['part']=='l07':im.update(seconds=(f7-6)/30,showFrom='l07+6')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('A.6 measured narration and sound/effects prepared')
