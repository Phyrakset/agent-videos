import json, subprocess, numpy as np, wave, sys
from pathlib import Path
from tempfile import TemporaryDirectory
from _tools import ffmpeg
N=sys.argv[1] if len(sys.argv)>1 else 'lesson-7-1-introduction-to-instruction-fine-tuning'
import re
assert re.fullmatch(r'lesson-[0-9]+-[0-9]+-[a-z0-9-]+',N)
def dec(p):
    with TemporaryDirectory() as directory:
        output = Path(directory) / 'decoded.wav'
        subprocess.run(
            [ffmpeg(), '-v', 'error', '-i', p, '-vn', '-ac', '1', '-ar', '48000',
             '-c:a', 'pcm_s16le', str(output)],
            check=True,
        )
        with wave.open(str(output)) as decoded:
            return np.frombuffer(decoded.readframes(decoded.getnframes()), dtype=np.int16).astype(np.float64)
out={}
for number in [1,2]:
    stem=f'{N}-part-{number:02d}'
    base=Path('out')/N
    f=str(base/f'{stem}.mp4')
    with wave.open(str(base/f'{stem}-narration.wav')) as w:
        ref=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)
    tl=json.loads((base/f'{stem}-timeline.json').read_text(encoding='utf-8'))
    says=[i for i in tl['items'] if i['kind']=='say']
    anchors=[says[0],says[len(says)//2],says[-1]]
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

assert all(abs(a['offsetMs'])<=1000/30 and a['correlation']>=.6 for v in out.values() for a in v['anchors'])
(base/'posting-clips-sync.json').write_text(json.dumps(out,indent=2))
print(json.dumps(out,indent=2))
