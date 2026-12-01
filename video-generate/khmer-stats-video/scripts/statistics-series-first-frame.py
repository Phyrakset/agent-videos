"""Confirm each cut begins on its intended source frame, not an adjacent frame."""
from pathlib import Path
import subprocess,json
import numpy as np
p=Path('out/statistics-complete-series');parts=json.loads((p/'parts.json').read_text(encoding='utf8'));ff='node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
def frame(file,source=None):
 args=[ff,'-v','error']
 if source is not None:
  whole,skip=divmod(source,30);args+=['-ss',str(whole)]
 args+=['-i',str(file)]
 if source is not None:args+=['-vf',f'trim=start_frame={skip}:end_frame={skip+1},scale=in_range=auto:out_range=tv,format=yuv420p']
 args+=['-frames:v','1','-pix_fmt','rgb24','-c:v','rawvideo','-f','image2pipe','pipe:1']
 raw=subprocess.check_output(args);assert len(raw)==1080*1920*3
 return np.frombuffer(raw,dtype=np.uint8).astype(np.float32)
reports=[]
for c in parts:
 actual=frame(p/(c['slug']+'-final.mp4'));scores={}
 for delta in [-1,0,1]:
  target=c['startFrame']+delta
  if target>=0:
   expected=frame(p/'video-only.mp4',target);scores[str(delta)]=float(np.mean((actual-expected)**2))
 best=min(scores,key=scores.get);assert best=='0',(c['label'],scores)
 reports.append(dict(label=c['label'],sourceFrame=c['startFrame'],mseByFrameOffset=scores,passed=True))
 print('Correct first source frame:',c['label'],flush=True)
(p/'first-frame-validation.json').write_text(json.dumps(dict(passed=True,method='Decoded RGB comparison against requested and adjacent source frames; encoding loss permitted, requested frame must be the closest match.',clips=reports),indent=2),encoding='utf8')
