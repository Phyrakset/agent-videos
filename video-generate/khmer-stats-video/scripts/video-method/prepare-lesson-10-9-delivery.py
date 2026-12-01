"""Assemble lesson A.9 from verified local narration and align its sound cues."""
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
SLUG = 'lesson-10-9-appendix-a-training-with-gpus'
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
def cue(ref,offset,sfx,note,gainDb=-15):
 cues.append(dict(frame=items[ref]['startFrame']+round(offset),sfx=sfx,note=note,gainDb=gainDb))
cue('l01',8,'whoosh-short','Title',-16)
cue('l02',round(items['l02']['durationFrames']*.25),'swipe','Tensors move to GPU',-14)
cue('l02',round(items['l02']['durationFrames']*.6),'ding','Addition result',-14)
for i in range(3):cue('h01',i*34,'tick','Think countdown',-8)
cue('h02',22,'click','Select RuntimeError',-2)
cue('l04',10,'error-soft','Same-device error reveal',-12)
cue('l05',8,'typing','Three code changes',-5)
for i in range(4):cue('l06',10+i*10,'pop','GPU model replica',-15)
for i in range(4):cue('l07',round(items['l07']['durationFrames']*(.05+.75*i/3)),'pop','DDP call',-15)
for i in range(4):cue('l08',i*18,'pop','Recap',-15)
counts={'r01':2,'r03':2,'r04':2,'r05':2,'r08':2,'r09':3,'r10':3,'r11':3,'r12':3,'r13':2}
for ref,n in counts.items():
 for i in range(n):cue(ref,75*(.05+.75*i/max(1,n-1)),'pop','Reading row',-15)
for ref in ['r02','r06','r07']:cue(ref,6,'shutter','Source image reveal',-10)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='aligned',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[]
for ref,it in items.items():
 d=it['durationFrames'];offsets=[0,min(40,d-1),d-10]
 if ref=='l02':offsets=[round(d*.25),round(d*.5),round(d*.8)]
 if ref=='l06':offsets=[10,round(d*.45),round(d*.85)]
 if ref=='h02':offsets=[0,24,40]
 if ref=='h01':offsets=[0,50,99]
 checks.append([it['effect'],ref,offsets])
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
print('A.9 measured narration, cues and effect checks ready')
