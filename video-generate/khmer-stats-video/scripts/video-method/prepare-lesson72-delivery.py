"""Assemble lesson 7.2 from completed, verified local narration; align sound cues."""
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
SLUG = 'lesson-7-2-preparing-the-instruction-dataset'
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
subprocess.run([sys.executable, '-X', 'utf8', 'scripts/comparison-editions/assemble_generic.py', SLUG], env=env, check=True)
tl = json.loads((source / 'timeline.json').read_text(encoding='utf-8'))
items = {item['id']: item for item in tl['items']}
cues=[]
def cue(ref, offset, sfx, note, gainDb=-15):
    cues.append(dict(frame=items[ref]['startFrame']+round(offset),sfx=sfx,note=note,gainDb=gainDb))
def duration(ref): return items[ref]['durationFrames']
cue('l01',8,'whoosh-short','Title enters',-16)
for i in range(3): cue('l02',round(duration('l02')*.55)+i*12,'pop',f'Key chip {i+1}')
cue('h03',0,'shutter','Dataset source screenshot',-14)
cue('l03',8,'pop','First JSON example')
cue('l03',round(duration('l03')*.58),'pop','Empty input example')
cue('l04',10,'pop','Alpaca card')
cue('l04',26,'pop','Phi-3 card')
cue('l04',round(duration('l04')*.62),'notification','Chosen chapter template',-12)
for i in range(4): cue('l05',10+i*round(duration('l05')*.11),'pop',f'Prompt block {i+1}')
for i in range(3): cue('h01',round(i*duration('h01')/3),'tick',f'Think countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-6)
cue('l07',40,'swipe','Empty input block collapses',-14)
for i in range(3): cue('l08',12+i*round(duration('l08')*.2),'pop',f'Split segment {i+1}')
for i in range(4): cue('l09',i*18,'pop',f'Recap item {i+1}')
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[
 ['headline','l01',[0,35,85]],
 ['counter and keys','l02',[0,round(duration('l02')*.3),round(duration('l02')*.55)+65]],
 ['source card','h03',[0,12,150]],
 ['JSON examples','l03',[0,round(duration('l03')*.58)+6,round(duration('l03')*.58)+30]],
 ['template choice','l04',[0,round(duration('l04')*.62)+6,round(duration('l04')*.62)+40]],
 ['prompt stacking','l05',[0,10+round(duration('l05')*.22),round(duration('l05')*.6)+20]],
 ['countdown','h01',[0,50,99]], ['selection','h02',[0,24,40]],
 ['empty block removal','l07',[0,45,65]],
 ['split proportions','l08',[0,round(duration('l08')*.4),round(duration('l08')*.7)+50]],
 ['recap','l09',[0,30,100]],
]
for _,ref,offsets in checks: assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
print('7.2 measured narration, sound cues and effect checks prepared')
