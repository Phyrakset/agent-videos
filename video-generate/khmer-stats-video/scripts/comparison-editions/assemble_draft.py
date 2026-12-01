# Usage: python3 build/assemble_draft.py <slug>  — NEEDS-NARRATION draft: plan items ('line', text, ...) are planned narration
# shown as timed Khmer reading captions; holds are tracked silent seconds. Writes a silent narration.wav placeholder, timeline, SRT,
# and narration-script.json (the exact lines to synthesize later with the authorized VoxCPM2 voice, then re-assemble with measured WAVs).
import json, wave, math, sys, importlib.util, os, unicodedata
slug=sys.argv[1]; FPS=30; SR=48000
spec=importlib.util.spec_from_file_location('plan',f'src/videos/{slug}/plan.py'); P=importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
def read_secs(t):  # reading time for an on-screen Khmer/English caption
    n=sum(1 for ch in t if not unicodedata.category(ch).startswith('M'))  # count base characters, not combining marks
    return max(3.2, 1.0 + n/13.0)
items=[]; frame=0
for pid,kind,ref,scene,pose,effect in P.PLAN:
    if kind=='line':
        n=math.ceil(read_secs(ref)*FPS)
        items.append(dict(id=pid,kind='line',text=ref,scene=scene,pose=pose,effect=effect,startFrame=frame,speechFrames=n-6,durationFrames=n))
    else:
        n=round(ref*FPS); items.append(dict(id=pid,kind='hold',scene=scene,pose=pose,effect=effect,startFrame=frame,durationFrames=n,text=''))
    frame+=n
total=frame+45
os.makedirs(f'public/audio/{slug}',exist_ok=True); os.makedirs(f'out/{slug}',exist_ok=True)
w=wave.open(f'public/audio/{slug}/narration.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(b'\0\0'*(total*SR//FPS)); w.close()
def ts(f):
    ms=round(f/FPS*1000); return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
srt=[f"{k+1}\n{ts(i['startFrame'])} --> {ts(i['startFrame']+i['speechFrames'])}\n{i['text']}\n" for k,i in enumerate([i for i in items if i['kind']=='line'])]
json.dump(dict(id=slug,fps=FPS,width=1080,height=1920,durationInFrames=total,narration='NEEDS NARRATION (timed reading captions; silent placeholder WAV)',items=items),
  open(f'src/videos/{slug}/timeline.json','w'),ensure_ascii=False,indent=1)
open(f'out/{slug}/{slug}.srt','w').write('\n'.join(srt))
json.dump(dict(id=slug,status='needs-authorized-voice-synthesis',voice='authorized VoxCPM2 profile only (private/voice/profile.json)',
  note='Synthesize each line as one phrase WAV (48 kHz mono) into public/audio/<slug>/chunks/<id>.wav, then switch plan kinds to say and re-run assemble_generic.py. Numbers may need spelling out in Khmer for synthesis.',
  lines=[dict(id=i['id'],scene=i['scene'],text=i['text']) for i in items if i['kind']=='line']),open(f'src/videos/{slug}/narration-script.json','w'),ensure_ascii=False,indent=1)
print(slug,'frames',total,'sec',round(total/FPS,2),'lines',sum(i['kind']=='line' for i in items),'holdSec',round(sum(i['durationFrames'] for i in items if i['kind']=='hold')/FPS,1))
