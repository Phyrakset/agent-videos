"""Assemble lesson 7.9 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-7-9-conclusions'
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
figEnd=min(240,round(duration('l02')*.55))
cue('l02',6,'swipe','Figure7.21 three stages',-12)
cue('l02',figEnd,'whoosh-short','Journey path draws',-14)
for i in range(4):cue('l03',10+i*round(duration('l03')*.18),'pop',f'Chapter move {i+1}',-15)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l05',14,'chime-reveal','Preference fine-tuning branch',-14)
cue('l05',round(duration('l05')*.5),'shutter','DPO folder in the book repository',-10)
for i in range(2):cue('l06',round(duration('l06')*(.3+.25*i)),'swipe',f'Stay-current card {i+1}',-15)
cue('l06',round(duration('l06')*.3)+4,'shutter','arXiv cs.LG list',-10)
cue('l07',10,'pop','Author quote',-14)
tools=round(duration('l07')*.55)
for i in range(2):cue('l07',tools+i*12,'shutter',f'Tool repository {i+1}',-10)
cue('l08',4,'chime-reveal','Congratulations',-13)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['book three stages','l02',[6,60,figEnd-1]],['journey path','l02',[figEnd,figEnd+30,duration('l02')-10]],
 ['chapter moves','l03',[0,round(duration('l03')*.3),round(duration('l03')*.6)+20]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],
 ['branch and repo','l05',[14,round(duration('l05')*.5),round(duration('l05')*.5)+40]],
 ['cards and arXiv','l06',[0,round(duration('l06')*.3)+20,round(duration('l06')*.55)+30]],
 ['quote and tools','l07',[10,tools,tools+40]],['celebration','l08',[0,30,100]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l02':im.update(seconds=(figEnd-6)/30,showFrom='l02+6')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('7.9 measured narration and sound/effects prepared')
