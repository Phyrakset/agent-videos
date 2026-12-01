"""Assemble lesson 7.8 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-7-8-evaluating-the-fine-tuned-llm'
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
cue('l01',fig+2,'shutter','Figure7.19 scoring step',-14)
cue('l02',8,'shutter','Ollama llama3 page',-14)
cue('l02',20,'pop','Llama 3 judge card',-15)
cue('l02',round(duration('l02')*.4),'swipe','Responses slide to judge',-16)
cue('l03',10,'shutter','Ollama app page',-14)
cue('l03',24,'shutter','llama.cpp repository',-14)
tag=round(duration('l03')*.35);ram=round(duration('l03')*.65)
cue('l03',tag,'pop','Inference tag',-15);cue('l03',tag+10,'error-soft','Not for training',-16)
for i in range(2):cue('l03',ram+i*12,'pop',f'RAM card {i+1}',-15)
cue('l04',6,'whoosh-short','REST API panel',-16)
cue('l04',round(duration('l04')*.4),'pop','Deterministic options',-15)
cue('l05',6,'swipe','Scoring prompt',-16)
cue('l05',round(duration('l05')*.7),'impact','Score 85 stamp',-14)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l07',10,'chime-reveal','40 / 100 partial credit',-14)
cue('l08',20,'whoosh-short','Scoring 110 entries',-16)
cue('l08',round(duration('l08')*.6),'chime-reveal','Average score',-14)
for i in range(3):cue('l09',12+i*round(duration('l09')*.12),'pop',f'Reference bar {i+1}',-16)
for i in range(4):cue('l10',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['book roadmap','l01',[fig,fig+30,duration('l01')-20]],
 ['judge page and cards','l02',[0,40,round(duration('l02')*.4)+30]],['ollama and llama.cpp','l03',[0,40,ram+30]],
 ['api options','l04',[0,round(duration('l04')*.4),round(duration('l04')*.4)+30]],['score stamp','l05',[0,round(duration('l05')*.7),round(duration('l05')*.7)+30]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['partial credit','l07',[0,40,100]],
 ['average','l08',[0,round(duration('l08')*.5),round(duration('l08')*.6)+30]],['reference bars','l09',[0,round(duration('l09')*.3),round(duration('l09')*.6)+20]],
 ['recap','l10',[0,30,100]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l01':im.update(seconds=(duration('l01')-fig-2)/30,showFrom=f'l01+{fig+2}')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('7.8 measured narration and sound/effects prepared')
