# Usage: python3 build/assemble_generic.py <slug>   (reads src/videos/<slug>/plan.py)
import json, wave, hashlib, math, sys, importlib.util, os
import numpy as np
slug=sys.argv[1]; FPS=30; SR=48000; SPF=SR//FPS
CHROOT=os.environ.get('CHROOT','/mnt/user-data/uploads/video-generate/khmer-stats-video/public/audio')
spec=importlib.util.spec_from_file_location('plan',f'src/videos/{slug}/plan.py'); P=importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
PAUSE=getattr(P,'PAUSE',0.16)
items=[]; pieces=[]; frame=0
def rd(p):
    w=wave.open(p); assert w.getframerate()==SR and w.getnchannels()==1 and w.getsampwidth()==2, p
    return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)
texts=json.load(open(f'build/texts/{P.SRC}.json'))
for pid,kind,ref,scene,pose,effect in P.PLAN:
    if kind=='say':
        src,ch=(ref.split('/') if '/' in ref else (P.SRC,ref))
        path=f'{CHROOT}/{src}/chunks/{ch}.wav'; a=rd(path)
        t=texts[ch] if src==P.SRC else json.load(open(f'build/texts/{src}.json'))[ch]
        n=math.ceil((len(a)/SR+PAUSE)*FPS); buf=np.zeros(n*SPF); buf[:len(a)]=a
        items.append(dict(id=pid,kind=kind,source=f'{src}/chunks/{ch}.wav',sourceSha256=hashlib.sha256(open(path,'rb').read()).hexdigest(),
          text=t,scene=scene,pose=pose,effect=effect,startFrame=frame,speechFrames=math.ceil(len(a)/SR*FPS),durationFrames=n,speechSeconds=round(len(a)/SR,3)))
    else:
        n=round(ref*FPS); buf=np.zeros(n*SPF)
        items.append(dict(id=pid,kind=kind,scene=scene,pose=pose,effect=effect,startFrame=frame,durationFrames=n,text=''))
    pieces.append(buf); frame+=n
tail=45; pieces.append(np.zeros(tail*SPF)); total=frame+tail
x=np.concatenate(pieces); sp=np.concatenate([p for p,i in zip(pieces,items) if i['kind']=='say'])
rms=np.sqrt(np.mean(sp[np.abs(sp)>0]**2)); peak=np.max(np.abs(x))
g=min(10**(-20/20)*32768/rms, 10**(-1.5/20)*32767/peak)
y=np.clip(np.round(x*g),-32768,32767).astype(np.int16)
os.makedirs(f'public/audio/{slug}',exist_ok=True); os.makedirs(f'out/{slug}',exist_ok=True)
w=wave.open(f'public/audio/{slug}/narration.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes()); w.close()
def ts(f):
    ms=round(f/FPS*1000); return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
srt=[]; k=1
for i in items:
    if i['kind']=='say': srt.append(f"{k}\n{ts(i['startFrame'])} --> {ts(i['startFrame']+i['speechFrames'])}\n{i['text']}\n"); k+=1
json.dump(dict(id=slug,fps=FPS,width=1080,height=1920,durationInFrames=total,gainLinear=round(g,4),
  speechRmsDbfsAfterGain=round(20*math.log10(rms*g/32768),2),peakDbfsAfterGain=round(20*math.log10(peak*g/32768),2),items=items),
  open(f'src/videos/{slug}/timeline.json','w'),ensure_ascii=False,indent=1)
open(f'out/{slug}/{slug}.srt','w').write('\n'.join(srt))
spoken=sum(1 for i in items if i['kind']=='say'); holds=sum(i['durationFrames'] for i in items if i['kind']=='hold')/FPS
print(slug, 'frames',total,'sec',round(total/FPS,2),'phrases',spoken,'holdSec',round(holds,1))
