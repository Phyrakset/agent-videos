"""Check encoded movie audio against the frame-aligned voice master."""
from pathlib import Path
import argparse,json,subprocess,wave,math
import numpy as np
p=argparse.ArgumentParser();p.add_argument('video');p.add_argument('--start-frame',type=int,default=0);p.add_argument('--excerpt',action='store_true');a=p.parse_args()
root=Path.cwd();video=Path(a.video);out=root/'out/what-is-statistics-short02-v2';mixed=out/(video.stem+'-decoded-audio.wav')
subprocess.run(['node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe','-hide_banner','-loglevel','error','-y','-i',str(video),'-vn','-ac','1','-ar','48000','-c:a','pcm_s16le',str(mixed)],check=True)
def read(file):
 with wave.open(str(file),'rb') as w:
  assert w.getframerate()==48000 and w.getnchannels()==1 and w.getsampwidth()==2
  return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
expected=read(out/'narration.wav');actual=read(mixed)
m=json.loads((root/'src/videos/what-is-statistics-short02-v2/narration.json').read_text(encoding='utf8'));cursor=0;starts={}
for s in m['segments']:starts[s['id']]=cursor;cursor+=math.ceil(s['durationSeconds']*30)
anchors=[a.start_frame/30+.25] if a.excerpt else [starts[s]/30+.25 for s in ['s01','s03','s06','s09']]
reports=[];rate=48000;pad=round(.1*rate);n=round(1.5*rate)
for second in anchors:
 exp_start=round(second*rate);act_start=round((second-a.start_frame/30)*rate)
 x=expected[exp_start:exp_start+n];begin=act_start-pad;y=actual[begin:act_start+n+pad]
 assert len(x)==n and len(y)==n+2*pad
 x=x-x.mean();y=y-y.mean();size=1<<(len(x)+len(y)-2).bit_length()
 conv=np.fft.irfft(np.fft.rfft(y,size)*np.fft.rfft(x[::-1],size),size)
 scores=conv[n-1:len(y)];index=int(np.argmax(scores));lag=index-pad
 match=y[index:index+n];correlation=float(np.dot(x,match)/(np.linalg.norm(x)*np.linalg.norm(match)))
 report={'voiceMasterSeconds':second,'lagMilliseconds':lag/rate*1000,'correlation':correlation};reports.append(report)
 assert abs(lag/rate)<=1/30,f'Audio drift exceeds one frame: {report}'
 assert correlation>.8,f'Voice not clearly present at expected time: {report}'
report={'video':str(video),'passed':True,'method':'Cross-correlation of decoded AAC mix with synthesized voice master; tolerance one video frame.','anchors':reports}
(out/(video.stem+'-sync.json')).write_text(json.dumps(report,indent=2)+'\n',encoding='utf8')
print(json.dumps(report,indent=2),flush=True)
