"""Assemble lesson A.8 from completed, verified local narration; align sound cues (Claude, after Codex's 7.6 helper)."""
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
SLUG = 'lesson-10-8-appendix-a-saving-and-loading-models'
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
a=round(duration('l02')*.3);b=round(duration('l02')*.62)
cue('l02',6,'shutter','Docs: torch.save',-10)
cue('l02',a,'shutter','Tutorial: state_dict',-10)
cue('l02',b,'typing','state_dict listing',-10)
for i in range(3):cue('h01',i*duration('h01')/3,'tick',f'Countdown {3-i}',-8)
cue('h02',22,'click','Quiz selection',-2)
cue('l04',8,'chime-reveal','Same architecture',-13)
cue('l04',round(duration('l04')*.5),'typing','load_state_dict code',-11)
c=round(duration('l05')*.45)
cue('l05',6,'shutter','Docs: torch.load weights_only',-10)
for i in range(3):cue('l05',c+10+round(i*(duration('l05')-c)*.25),'pop',f'Pattern step {i+1}',-15)
for i in range(3):cue('l06',i*18,'pop',f'Recap {i+1}',-15)
(source/'sfx-cues.json').write_text(json.dumps(dict(status='code-aligned; encoded QA pending',bed='bed-tech',cues=sorted(cues,key=lambda c:c['frame'])),indent=2))
checks=[['headline','l01',[0,35,85]],['save docs','l02',[6,30,a-1]],['state_dict tutorial','l02',[a,a+20,b-1]],['state_dict code','l02',[b,b+30,duration('l02')-5]],
 ['countdown','h01',[0,50,99]],['selection','h02',[0,24,40]],['load code','l04',[8,round(duration('l04')*.5)+20,duration('l04')-10]],
 ['load docs','l05',[6,30,c-1]],['pattern steps','l05',[c,c+40,duration('l05')-5]],['recap','l06',[0,30,90]]]
for _,ref,offsets in checks:assert all(0<=f<duration(ref) for f in offsets),ref
(source/'effect-checks.json').write_text(json.dumps(checks,indent=2))
print('A.8 measured narration and sound/effects prepared')
