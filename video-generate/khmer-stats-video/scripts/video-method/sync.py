# Template from Lesson 1.1 comparison edition. Change N for a new video. Run from the khmer-stats-video root.
import json, subprocess, numpy as np, wave, sys
N='lesson-1-1-what-is-an-llm-comparison'
def dec(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','48000','-f','s16le','-'],capture_output=True)
    return np.frombuffer(r.stdout,dtype=np.int16).astype(np.float64)
w=wave.open(f'public/audio/{N}/narration.wav'); ref=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)
tl=json.load(open(f'src/videos/{N}/timeline.json'))
anchors=[i for i in tl['items'] if i['id'] in ('p01','p14','p26')]
out={}
for f in [f'out/{N}/{N}-final.mp4',f'out/{N}/{N}-preview.mp4']:
    a=dec(f); res=[]
    for it in anchors:
        s=int(it['startFrame']/30*48000); L=int(min(it['speechSeconds'],3.0)*48000); M=2400
        r=ref[s:s+L]; best=None
        for lag in range(-M,M+1,8):
            seg=a[s+lag:s+lag+L] if s+lag>=0 else None
            if seg is None or len(seg)<L: continue
            c=np.dot(r,seg)/(np.linalg.norm(r)*np.linalg.norm(seg)+1e-9)
            if best is None or c>best[1]: best=(lag,c)
        lag0=best[0]
        for lag in range(lag0-8,lag0+9):
            if s+lag<0: continue
            seg=a[s+lag:s+lag+L]; c=np.dot(r,seg)/(np.linalg.norm(r)*np.linalg.norm(seg)+1e-9)
            if c>best[1]: best=(lag,c)
        res.append(dict(anchor=it['id'],timeSeconds=round(it['startFrame']/30,2),offsetMs=round(best[0]/48,2),correlation=round(best[1],4)))
    out[f]=dict(decodedSeconds=round(len(a)/48000,3),anchors=res)
json.dump(out,open(f'out/{N}/{N}-sync.json','w'),indent=1); print(json.dumps(out,indent=1))
