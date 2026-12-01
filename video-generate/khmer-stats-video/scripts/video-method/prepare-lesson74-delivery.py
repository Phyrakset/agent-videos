"""Assemble lesson 7.4 from completed, verified local narration; align sound cues."""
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
SLUG = 'lesson-7-4-creating-instruction-data-loaders'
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
cue('l02',10,'swipe','Batch transfer diagram',-16)
cue('l02',duration('l02')*.55,'notification','Main-process note',-13)
cue('l10',0,'pop','Device choices',-14)
cue('l03',duration('l03')*.3,'key','Prefilled arguments',-13)
cue('l03',duration('l03')*.65,'pop','DataLoader binding',-14)
for i in range(3):cue('l04',12+i*16,'pop',f'Loader row {i+1}',-15)
cue('l04',duration('l04')*.3,'notification','Training flags',-13)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l06',6,'swipe','Batch grid fills',-16)
cue('l06',duration('l06')*.45,'pop','Drop incomplete batch',-13)
cue('l06',duration('l06')*.45+14,'notification','Remainder calculation',-13)
for i in range(4):cue('l07',10+i*16,'pop',f'Shape bars {i*2+1}-{i*2+2}',-17)
cue('l08',10,'swipe','Input tail',-16)
cue('l08',duration('l08')*.4,'swipe','Target tail',-16)
cue('l08',duration('l08')*.7,'notification','Padding count comparison',-13)
cue('h03',0,'shutter','Author source code',-14)
for i in range(3):cue('l09',i*18,'pop',f'Recap {i+1}',-15)
for ref in ['l04','l07']:cue(ref,duration(ref)-120,'shutter','Author notebook evidence',-14)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['conveyor','l02',[0,50,round(duration('l02')*.55)+30]],
 ['device choices','l10',[0,8,40]],['prefilled arguments','l03',[0,round(duration('l03')*.3)+7,round(duration('l03')*.65)+40]],
 ['loader rows','l04',[0,30,round(duration('l04')*.3)+50]],['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],
 ['batch grid','l06',[0,round(duration('l06')*.35),round(duration('l06')*.45)+50]],['shape bars','l07',[0,45,100]],
 ['tail comparison','l08',[0,round(duration('l08')*.4)+15,round(duration('l08')*.7)+30]],
 ['source card','h03',[0,12,120]],['recap','l09',[0,30,100]]]
checks += [[f'{ref} source proof',ref,[duration(ref)-120,duration(ref)-110,duration(ref)-30]] for ref in ['l04','l07']]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
print('7.4 measured narration, sound and effect cues prepared')
