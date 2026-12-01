"""Assemble lesson 7.7 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-7-7-extracting-and-saving-responses'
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
cue('l01',fig+2,'shutter','Figure7.18 stage-3 roadmap',-14)
for i in range(3):cue('l02',10+i*16,'swipe',f'Test prompt {i+1}',-16)
for i in range(3):cue('l02',70+i*10,'pop',f'Generation setting {i+1}',-15)
cue('l03',10,'swipe','Test 1 pair',-16)
cue('l03',40,'chime-reveal','Test 1 correct',-15)
p3=round(duration('l03')*.6)
cue('l03',p3,'swipe','Test 3 pair',-16)
cue('l03',p3+30,'chime-reveal','Test 3 correct',-15)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l05',4,'swipe','Test 2 pair',-16)
cue('l05',16,'shutter','Cumulus photo',-8)
cue('l05',42,'shutter','Cumulonimbus photo',-8)
cue('l05',round(duration('l05')*.62),'notification','Classification vs open answers',-14)
card=lambda i:12+i*round(duration('l06')*.25)
cue('l06',card(0),'shutter','MMLU paper page',-14)
for i in range(3):cue('l06',card(i)+2,'pop',f'Approach card {i+1}',-15)
cue('l06',card(2),'shutter','AlpacaEval leaderboard',-14)
cue('l07',4,'chime-reveal','LLM-as-judge chosen for next lesson',-15)
cue('l08',10,'whoosh-short','Progress 110 entries',-16)
cue('l08',round(duration('l08')*.35),'typing','model_response key typed',-10)
cue('l09',20,'pop','Model file saved',-14)
for i in range(4):cue('l10',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['book roadmap','l01',[fig,fig+30,duration('l01')-20]],
 ['test prompts','l02',[0,40,110]],['correct pairs','l03',[0,45,p3+45]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],
 ['cloud photos','l05',[0,60,round(duration('l05')*.62)+20]],
 ['source pages and cards','l06',[card(0),card(1)+20,card(2)+30]],['judge focus','l07',[0,20,60]],
 ['json key','l08',[0,round(duration('l08')*.35),round(duration('l08')*.6)+20]],
 ['model file','l09',[0,30,70]],['recap','l10',[0,30,100]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
plan=json.loads((source/'image-plan.json').read_text(encoding='utf-8'))
for part in plan['parts']:
 for im in part.get('images',[]):
  if im['kind']=='book-excerpt' and part['part']=='l01':im.update(seconds=(duration('l01')-fig-2)/30,showFrom=f'l01+{fig+2}')
(source/'image-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print('7.7 measured narration and sound/effects prepared')
