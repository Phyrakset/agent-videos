"""Validate the Hypothesis Testing & P-Values master and 2 posting clips (adapted from statistics-series-verify.py).
Checks: protected originals, measured phrase timing, voice-only ranges, codec/size/fps/frame counts,
decoded AAC alignment against the voice master at start/middle/end (tolerance one frame), first-frame accuracy."""
from pathlib import Path
import json,subprocess,wave,hashlib,math,sys
import numpy as np
ID='p-values-simple-coins'
root=Path.cwd();out=root/'out'/ID;src=root/'src/videos'/ID
win=sys.platform=='win32'
binf=root/'node_modules/@remotion/compositor-win32-x64-msvc'
FF=str(binf/'ffmpeg.exe') if win else 'ffmpeg';FP=str(binf/'ffprobe.exe') if win else 'ffprobe'
def read(file):
 with wave.open(str(file),'rb') as w:
  assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(48000,1,2)
  return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
m=json.loads((src/'narration.json').read_text(encoding='utf8'));master=read(out/'narration.wav')
parts=[dict(slug=ID+'-part-'+str(p['n']),startFrame=p['start'],endFrame=p['start']+p['frames'],durationInFrames=p['frames']) for p in json.loads((out/'parts.json').read_text(encoding='utf8'))]
assert len(parts)==2 and parts[0]['startFrame']==0 and parts[-1]['endFrame']==m['durationInFrames'] and parts[0]['endFrame']==parts[1]['startFrame']
postings=json.loads((out/'posting-parts.json').read_text(encoding='utf8')) if (out/'posting-parts.json').exists() else []
if postings:
 assert len(postings)==4 and postings[0]['startFrame']==0 and postings[-1]['endFrame']==m['durationInFrames']
 assert all(a['endFrame']==b['startFrame'] for a,b in zip(postings,postings[1:]))
for part in parts+postings:
 voice=read(out/(part['slug']+'-voiceover.wav'));expected=master[part['startFrame']*1600:part['endFrame']*1600]
 assert np.array_equal(voice,expected),'Clip voice-only track differs from its master range'
protected=json.loads((out/'preserved-files.json').read_text(encoding='utf8'))
assert all(hashlib.sha256((root/f).read_bytes()).hexdigest()==h for f,h in protected.items()),'Protected file changed'
cursor=0
for s in m['segments']:
 assert ' '.join(c['text'] for c in s['cues']).split()==s['text'].split()
 for i,c in enumerate(s['cues']):
  with wave.open(str(root/f"public/audio/{ID}/chunks/{s['id']}-{i+1:02}.wav"),'rb') as w:
   assert abs(w.getnframes()/48000-(c['end']-c['start']))<1/48000
 cursor+=math.ceil(s['durationSeconds']*30)
assert len(master)==(cursor+round(m['tailSeconds']*30))*1600
def frame(file,source=None):
 args=[FF,'-v','error']
 if source is not None:
  whole,skip=divmod(source,30);args+=['-ss',str(whole)]
 args+=['-i',str(file)]
 if source is not None:args+=['-vf',f'trim=start_frame={skip}:end_frame={skip+1},scale=in_range=auto:out_range=tv,format=yuv420p']
 args+=['-frames:v','1','-pix_fmt','rgb24','-c:v','rawvideo','-f','image2pipe','pipe:1']
 raw=subprocess.check_output(args);assert len(raw)==1080*1920*3
 return np.frombuffer(raw,dtype=np.uint8).astype(np.float32)
reports=[]
jobs=[(ID+'-full-final.mp4',0,m['durationInFrames'],1080,1920),(ID+'-preview.mp4',0,m['durationInFrames'],540,960)]+[(p['slug']+'-final.mp4',p['startFrame'],p['durationInFrames'],1080,1920) for p in parts+postings]
for name,start,frames,width,height in jobs:
 file=out/name
 probe=json.loads(subprocess.check_output([FP,'-v','error','-show_streams','-show_format','-of','json',str(file)]))
 v=next(s for s in probe['streams'] if s['codec_type']=='video');a=next(s for s in probe['streams'] if s['codec_type']=='audio')
 assert (v['width'],v['height'],v['r_frame_rate'],v['codec_name'],v['pix_fmt'])==(width,height,'30/1','h264','yuv420p'),name
 assert int(v['nb_frames'])==frames and abs(float(probe['format']['duration'])-frames/30)<.1,name
 assert a['codec_name']=='aac' and a['sample_rate']=='48000',name
 decoded=out/(file.stem+'-decoded.wav')
 subprocess.run([FF,'-v','error','-y','-i',str(file),'-vn','-ac','1','-ar','48000','-c:a','pcm_s16le',str(decoded)],check=True)
 actual=read(decoded);duration=frames/30;checks=[];rate=48000;pad=4800;length=72000
 for second in [.25,duration*.5,duration-4.0]:
  e=round((start/30+second)*rate);at=round(second*rate)
  x=master[e:e+length];y=actual[at-pad:at+length+pad] if at>=pad else np.concatenate([np.zeros(pad-at,np.float32),actual[:at+length+pad]])
  assert len(x)==length and len(y)==length+2*pad
  x=x-x.mean();y=y-y.mean();size=1<<(len(x)+len(y)-2).bit_length()
  conv=np.fft.irfft(np.fft.rfft(y,size)*np.fft.rfft(x[::-1],size),size);scores=conv[length-1:len(y)];idx=int(np.argmax(scores));lag=(idx-pad)/rate
  match=y[idx:idx+length];cor=float(np.dot(x,match)/(np.linalg.norm(x)*np.linalg.norm(match)+1e-12))
  assert abs(lag)<=1/30 and cor>.8,(name,second,lag,cor)
  checks.append(dict(localSeconds=second,lagMilliseconds=lag*1000,correlation=cor))
 first=None
 if width==1080 and name!=ID+'-full-final.mp4':
  act=frame(file);scores={str(d):float(np.mean((act-frame(out/'video-only.mp4',start+d))**2)) for d in (-1,0,1) if start+d>=0}
  assert min(scores,key=scores.get)=='0',(name,scores);first=scores
 reports.append(dict(file=name,frames=frames,durationSeconds=duration,passed=True,audioAnchors=checks,firstFrameMse=first))
 print('Verified',name,round(duration,2),'seconds',flush=True)
(out/'validation.json').write_text(json.dumps(dict(passed=True,protectedFilesUnchanged=len(protected),measuredPhraseTiming=True,noSpeechSpeedChange=True,
 voiceProfileApproval='Existing authorized profile approved by user for a 4-phrase sample; these new phrases are not individually user-reviewed unless visual-review.json says so',exports=reports),indent=2),encoding='utf8')
print('ALL EXPORTS VERIFIED')
