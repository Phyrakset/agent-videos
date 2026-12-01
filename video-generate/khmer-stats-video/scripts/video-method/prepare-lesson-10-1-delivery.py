"""Assemble lesson A.1 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-10-1-appendix-a-what-is-pytorch'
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
cue('l02',6,'shutter','PyTorch GitHub repository',-10)
pair=round(duration('l02')*.4)
cue('l02',pair,'whoosh-short','Popular vs balanced cards',-15)
cue('l03',20,'pop','Pillar 1 tensor library',-14)
cue('l04',10,'pop','Pillar 2 autograd',-14)
cue('l04',round(duration('l04')*.45),'pop','Pillar 3 deep learning library',-14)
figA1=max(round(duration('l04')*.45)+60,duration('l04')-240)
cue('l04',figA1,'swipe','Figure A.1',-12)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l06',4,'chime-reveal','Autograd answer',-14)
for k,fr in enumerate((10,round(duration('l07')*.25),round(duration('l07')*.5))):cue('l07',fr,'pop',f'Ring {k+1}',-15)
llm=round(duration('l07')*.78)
cue('l07',llm,'chime-reveal','LLM badge',-14)
figA2=round(duration('l07')*.55)
cue('l07',figA2,'swipe','Figure A.2',-12)
sel=round(duration('l08')*.32)
cue('l08',6,'shutter','pytorch.org install selector',-10)
cue('l08',sel+6,'typing','Terminal check lines',-10)
for i in range(4):cue('l09',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['repo page','l02',[6,40,pair-1]],['popular vs balanced','l02',[pair,pair+30,duration('l02')-10]],
 ['pillar 1','l03',[20,50,100]],['pillars 2-3','l04',[10,round(duration('l04')*.45)+20,figA1-1]],['figure A.1','l04',[figA1,figA1+30,duration('l04')-5]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['autograd','l06',[0,30,90]],
 ['rings','l07',[10,round(duration('l07')*.5)+10,figA2-1]],['figure A.2','l07',[figA2,figA2+30,llm-1]],['llm badge','l07',[llm,llm+20,duration('l07')-5]],
 ['install selector','l08',[6,40,sel-1]],['terminal','l08',[sel,sel+60,duration('l08')-10]],['recap','l09',[0,30,100]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l03':im.update(seconds=(duration('l04')-figA1)/30,showFrom=f'l04+{figA1}')
  if im['kind']=='book-excerpt' and part['part']=='l07':im.update(seconds=(llm-figA2)/30,showFrom=f'l07+{figA2}')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('A.1 measured narration and sound/effects prepared')
