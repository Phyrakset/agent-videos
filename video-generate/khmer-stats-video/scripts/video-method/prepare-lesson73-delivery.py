"""Assemble lesson 7.3 from completed, verified local narration; align sound cues."""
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
SLUG = 'lesson-7-3-organizing-data-into-training-batches'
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
def duration(ref): return items[ref]['durationFrames']
def cue(ref,offset,sfx,note,gainDb=-15):
    cues.append(dict(frame=items[ref]['startFrame']+round(offset),sfx=sfx,note=note,gainDb=gainDb))
cue('l01',8,'whoosh-short','Title reveal',-16)
for i in range(3):cue('l02',20+i*14,'pop',f'Token example row {i+1}')
cue('l03',8,'notification','End-of-text ID chip',-12)
cue('l04',10,'swipe','Dataset padding comparison',-16)
for i in range(2):cue('l04',round(duration('l04')*.4)+10+i*20,'pop',f'Per-batch width {i+1}')
cue('l05',round(duration('l05')*.55)+15,'key','Padding cells begin filling',-12)
cue('l06',round(duration('l06')*.35),'whoosh-short','Next-token prediction arrows',-16)
cue('l06',round(duration('l06')*.35)+50,'notification','End-of-text target highlight',-12)
for i in range(3):cue('h01',round(i*duration('h01')/3),'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
for r in [1,2]:cue('l08',23+r*12,'pop',f'Masked target row {r+1} flips',-14)
for fraction in [.3,.5,.72]:cue('l09',round(duration('l09')*fraction),'pop','Loss example card')
cue('l09',round(duration('l09')*.72)+30,'notification','Equal loss confirmation',-12)
cue('l10',10,'pop','Maximum context option')
cue('l10',round(duration('l10')*.55),'swipe','Optional instruction masking',-14)
cue('h03',0,'shutter','Author code source',-14)
for i in range(4):cue('l11',i*18,'pop',f'Recap item {i+1}')
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['token rows','l02',[0,45,100]],['padding chip','l03',[0,20,60]],
 ['per-batch padding','l04',[0,round(duration('l04')*.4)+15,round(duration('l04')*.4)+80]],
 ['grid padding','l05',[0,round(duration('l05')*.55)+25,round(duration('l05')*.55)+50]],
 ['next-token targets','l06',[0,round(duration('l06')*.35)+24,round(duration('l06')*.35)+80]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['mask flip','l08',[0,35,90]],
 ['loss comparison','l09',[0,round(duration('l09')*.5)+8,round(duration('l09')*.72)+65]],
 ['extra options','l10',[0,round(duration('l10')*.55)+7,round(duration('l10')*.55)+35]],
 ['source card','h03',[0,12,120]],['recap','l11',[0,30,100]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
print('7.3 measured narration, sound and effect cues prepared')
