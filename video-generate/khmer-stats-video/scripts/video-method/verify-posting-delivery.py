"""Verify posting clip audio, source frame alignment and save opening stills."""
import json,os,re,subprocess,sys
from pathlib import Path
import numpy as np
from PIL import Image
from _tools import ffmpeg
slug=sys.argv[1]
assert re.fullmatch(r'lesson-[0-9]+-[0-9]+-[a-z0-9-]+',slug)
base=Path('out')/slug
clips=json.loads((base/'posting-clips.json').read_text())
env=dict(os.environ,OPENBLAS_NUM_THREADS='1')
subprocess.run([sys.executable,'scripts/video-method/verify-lesson71-clips.py',slug],check=True,env=env)
def rgb(path,frame):
 cmd=[ffmpeg(),'-v','error','-i',str(path),'-vf',f'select=eq(n\\,{frame}),crop=1080:1760:0:160,scale=270:440','-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-']
 return np.frombuffer(subprocess.check_output(cmd),np.uint8).reshape(440,270,3).astype(float)
checks=[]
for clip in clips:
 stem=Path(clip['file']).stem
 subprocess.run([sys.executable,'scripts/video-method/audio_qa.py',str(base/clip['file']),str(base/f'{stem}-narration.wav'),str(base/f'{stem}-timeline.json'),'--cues',str(base/f'{stem}-sfx-cues.json'),'--json',str(base/f'{stem}-audio-qa.json')],check=True,env=env)
 a=rgb(base/f'{slug}-final.mp4',clip['startFrame']);b=rgb(base/clip['file'],0)
 mae=float(np.abs(a-b).mean());assert mae<3,(stem,mae)
 checks.append(dict(clip=clip['file'],masterFrame=clip['startFrame'],meanAbsoluteError=round(mae,4),status='PASS',excludedTopPixels=160))
 subprocess.run([ffmpeg(),'-y','-v','error','-i',str(base/clip['file']),'-frames:v','1',str(base/f'{stem}-opening.png')],check=True)
(base/'posting-clips-picture-check.json').write_text(json.dumps(checks,indent=2))
print(json.dumps(checks,indent=2))
