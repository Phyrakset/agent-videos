import json, wave, hashlib, math, sys
import numpy as np
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from plan import PLAN, SRC, PAUSE
# Run from the khmer-stats-video project root: python src/videos/lesson-1-1-what-is-an-llm-comparison/assemble.py
FPS=30; SR=48000; SPF=SR//FPS
CH=f'public/audio/{SRC}/chunks'
OUT='public/audio/lesson-1-1-what-is-an-llm-comparison'
items=[]; pieces=[]; frame=0
def rd(p):
    w=wave.open(p); assert w.getframerate()==SR and w.getnchannels()==1 and w.getsampwidth()==2
    return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)
for pid,kind,ref,scene,pose,effect in PLAN:
    if kind=='say':
        a=rd(f'{CH}/{ref}.wav'); meta=json.load(open(f'{CH}/{ref}.json'))
        n=math.ceil((len(a)/SR+PAUSE)*FPS)
        buf=np.zeros(n*SPF); buf[:len(a)]=a
        items.append(dict(id=pid,kind=kind,source=f'{SRC}/chunks/{ref}.wav',sourceSha256=hashlib.sha256(open(f'{CH}/{ref}.wav','rb').read()).hexdigest(),
          text=meta['text'],scene=scene,pose=pose,effect=effect,startFrame=frame,speechFrames=math.ceil(len(a)/SR*FPS),durationFrames=n,speechSeconds=round(len(a)/SR,3)))
    else:
        n=round(ref*FPS); buf=np.zeros(n*SPF)
        items.append(dict(id=pid,kind=kind,scene=scene,pose=pose,effect=effect,startFrame=frame,durationFrames=n,text=''))
    pieces.append(buf); frame+=n
tail=45; pieces.append(np.zeros(tail*SPF)); total=frame+tail
x=np.concatenate(pieces)
sp=np.concatenate([p for p,i in zip(pieces,items) if i['kind']=='say'])
rms=np.sqrt(np.mean(sp[np.abs(sp)>0]**2)); peak=np.max(np.abs(x))
g=min(10**(-20/20)*32768/rms, 10**(-1.5/20)*32767/peak)
y=np.clip(np.round(x*g),-32768,32767).astype(np.int16)
w=wave.open(f'{OUT}/narration.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes()); w.close()
def ts(f):
    s=f/FPS; return f'{int(s//3600):02d}:{int(s%3600//60):02d}:{int(s%60):02d},{int(round((s%1)*1000)):03d}'.replace(',1000',',999')
srt=[]; k=1
for i in items:
    if i['kind']=='say':
        srt.append(f"{k}\n{ts(i['startFrame'])} --> {ts(i['startFrame']+i['speechFrames'])}\n{i['text']}\n"); k+=1
json.dump(dict(id='lesson-1-1-what-is-an-llm-comparison',fps=FPS,width=1080,height=1920,durationInFrames=total,gainLinear=round(g,4),
  speechRmsDbfsAfterGain=round(20*math.log10(rms*g/32768),2),peakDbfsAfterGain=round(20*math.log10(peak*g/32768),2),items=items),
  open('src/videos/lesson-1-1-what-is-an-llm-comparison/timeline.json','w'),ensure_ascii=False,indent=1)
open(f'out/{"lesson-1-1-what-is-an-llm-comparison"}/lesson-1-1-what-is-an-llm-comparison.srt','w').write('\n'.join(srt))
print(total, total/FPS, round(g,3))
