"""Assemble lesson A.2 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-10-2-appendix-a-understanding-tensors'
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
fig=min(240,round(duration('l02')*.45))
cue('l02',6,'swipe','Figure A.6',-12)
for i in range(4):cue('l02',fig+6+round(i*(duration('l02')-fig)*.2),'pop',f'Rank card {i+1}',-15)
cue('l03',round(duration('l03')*.35),'whoosh-short','Copy vs share panels',-15)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l05',16,'chime-reveal','999 appears in the shared tensor',-13)
docs=round(duration('l05')*.45)
cue('l05',docs,'shutter','Docs: from_numpy shares memory',-10)
cue('l05',docs+20,'shutter','Docs: torch.tensor always copies',-10)
cue('l06',round(duration('l06')*.55),'chime-reveal','float32 chosen',-14)
cue('l07',round(duration('l07')*.2),'typing','Tensor operations code',-10)
for k in range(4):cue('l08',round(duration('l08')*(.45+.1125*k)),'pop',f'Matmul result {k+1}',-14)
for i in range(4):cue('l09',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['figure A.6','l02',[6,40,fig-1]],['rank cards','l02',[fig+6,fig+60,duration('l02')-5]],
 ['copy vs share','l03',[0,round(duration('l03')*.35)+20,duration('l03')-10]],['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],
 ['999 flip','l05',[10,30,docs-1]],['docs evidence','l05',[docs,docs+30,duration('l05')-5]],
 ['dtype choice','l06',[0,round(duration('l06')*.55),round(duration('l06')*.55)+30]],['operations code','l07',[0,round(duration('l07')*.4),duration('l07')-10]],
 ['matmul','l08',[0,round(duration('l08')*.6),duration('l08')-5]],['recap','l09',[0,30,100]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l02':im.update(seconds=(fig-6)/30,showFrom='l02+6')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('A.2 measured narration and sound/effects prepared')
