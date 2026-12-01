import json, subprocess, numpy as np, wave, sys
from pathlib import Path
from tempfile import TemporaryDirectory
N=sys.argv[1]
def dec(p):
    with TemporaryDirectory() as directory:
        output = Path(directory) / 'decoded.wav'
        subprocess.run(
            ['ffmpeg', '-v', 'error', '-i', p, '-vn', '-ac', '1', '-ar', '48000',
             '-c:a', 'pcm_s16le', str(output)],
            check=True,
        )
        with wave.open(str(output)) as decoded:
            return np.frombuffer(decoded.readframes(decoded.getnframes()), dtype=np.int16).astype(np.float64)
w=wave.open(f'public/audio/{N}/narration.wav'); ref=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)
tl=json.load(open(f'src/videos/{N}/timeline.json'))
says=[i for i in tl['items'] if i['kind']=='say']
if not says:  # NEEDS-NARRATION draft: no voice to correlate; record decoded durations vs timeline instead
    out={f:dict(decodedSeconds=round(len(dec(f))/48000,3),timelineSeconds=round(tl['durationInFrames']/30,3),anchors=[],note='draft: silent narration placeholder, music bed only; voice sync not applicable')
         for f in [f'out/{N}/{N}-final.mp4',f'out/{N}/{N}-preview.mp4']}
    json.dump(out,open(f'out/{N}/{N}-sync.json','w'),indent=1); print('SYNC draft',[(v['decodedSeconds'],v['timelineSeconds']) for v in out.values()]); sys.exit(0)
anchors=[says[0],says[len(says)//2],says[-1]]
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
json.dump(out,open(f'out/{N}/{N}-sync.json','w'),indent=1); print('SYNC',[(a['anchor'],a['offsetMs'],a['correlation']) for v in out.values() for a in v['anchors']])
