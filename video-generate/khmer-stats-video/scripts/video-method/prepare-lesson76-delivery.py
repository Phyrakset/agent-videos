"""Assemble lesson 7.6 from completed, verified local narration; align sound cues."""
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
SLUG = 'lesson-7-6-fine-tuning-on-instruction-data'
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
fig=max(105,duration('l01')-240)
cue('l01',8,'whoosh-short','Title reveal',-16)
cue('l01',fig+2,'shutter','Figure7.16 roadmap',-14)
for i in range(2):cue('l02',12+i*22,'swipe',f'Training function card {i+1}',-15)
cue('l02',70,'pop','Reuse badge',-14)
cue('l03',10,'whoosh-short','Loss gauges',-16)
for i in range(5):cue('l04',10+i*round(duration('l04')*.13),'pop',f'Hyperparameter {i+1}',-15)
cue('l05',8,'shutter','MacBook source photo',-14)
cue('l05',8+3*round(duration('l05')*.14),'shutter','A100 source photo',-14)
for i in range(4):cue('l05',14+i*round(duration('l05')*.14),'pop',f'Runtime row {i+1}',-16)
cue('l06',10,'swipe','Epoch1 curve draw',-16)
cue('l06',round(duration('l06')*.6),'notification','Endpoint values',-13)
cue('l07',20,'chime-reveal','Fine-tuned passive response',-14)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l09',4,'swipe','Book two-epoch loss figure',-15)
transition=min(240,round(duration('l09')*.45))
cue('l09',transition,'swipe','Return to annotated curve',-15)
for i in range(4):cue('l10',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['book roadmap','l01',[fig,fig+30,duration('l01')-20]],
 ['function cards','l02',[0,34,100]],['loss gauges','l03',[0,30,85]],
 ['settings','l04',[0,round(duration('l04')*.26)+10,round(duration('l04')*.52)+45]],
 ['runtime bars and photos','l05',[0,round(duration('l05')*.28)+30,round(duration('l05')*.42)+55]],
 ['loss curve','l06',[0,round(duration('l06')*.3),round(duration('l06')*.6)+25]],
 ['passive response','l07',[0,30,100]],['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],
 ['book loss figure','l09',[4,45,transition-1]],['gap highlight','l09',[transition,round(duration('l09')*.45)+10,round(duration('l09')*.5)+40]],
 ['recap','l10',[0,30,100]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt':
   if part['part']=='l01':im.update(seconds=(duration('l01')-fig-2)/30,showFrom=f'l01+{fig+2}')
   if part['part']=='l09':im.update(seconds=(transition-4)/30,showFrom='l09+4')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('7.6 measured narration and sound/effects prepared')
