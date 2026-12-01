"""Assemble lesson 7.5 from completed, verified local narration; align sound cues."""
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
SLUG = 'lesson-7-5-loading-a-pretrained-llm'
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
for i in range(4):cue('l02',10+i*round(duration('l02')*.18),'pop',f'Loading step {i+1}',-15)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l04',8,'whoosh-short','Small model bar',-16)
cue('l04',54,'notification','Chosen model badge',-13)
cue('h03',0,'pop','Download budget card',-14)
for i in range(3):cue('l05',round(duration('l05')*.35)+i*round(duration('l05')*.15),'pop',f'Changed configuration row {i+1}',-15)
cue('l06',8,'swipe','Validation prompt',-16)
for i in range(2):cue('l06',round(duration('l06')*.55)+i*10,'pop',f'Generation option {i+1}',-14)
cue('l07',round(duration('l07')*.3),'swipe','Remove prompt prefix',-16)
cue('l07',round(duration('l07')*.55),'key','Remove response label',-13)
cue('l08',20,'notification','Echoed sentence',-13)
for i in range(4):cue('l09',i*18,'pop',f'Recap {i+1}',-15)
for ref in ['l05','l06','l08']:cue(ref,duration(ref)-120,'shutter','Author notebook evidence',-14)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['loading steps','l02',[0,70,round(duration('l02')*.54)+35]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['model bars','l04',[0,40,110]],
 ['download card','h03',[0,12,120]],['config diff','l05',[0,round(duration('l05')*.35)+10,round(duration('l05')*.65)+20]],
 ['generation settings','l06',[0,round(duration('l06')*.55)+5,round(duration('l06')*.55)+35]],
 ['string slice','l07',[0,round(duration('l07')*.3)+10,round(duration('l07')*.55)+30]],
 ['echo highlight','l08',[0,35,90]],['recap','l09',[0,30,100]]]
checks += [[f'{ref} source proof',ref,[duration(ref)-120,duration(ref)-110,duration(ref)-30]] for ref in ['l05','l06','l08']]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 if part['needsImage']:part['showFrom']=part['part']+'+'+str(duration(part['part'])-120)
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('7.5 measured narration, sound and effect cues prepared')
