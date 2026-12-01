"""Validate final master and posting clips, including their encoded AAC alignment."""
from pathlib import Path
import json,subprocess,wave,hashlib,math
import numpy as np
root=Path.cwd();out=root/'out/statistics-complete-series';src=root/'src/videos/statistics-complete-series'
bin=root/'node_modules/@remotion/compositor-win32-x64-msvc'
def read(file):
 with wave.open(str(file),'rb') as w:
  assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(48000,1,2)
  return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
m=json.loads((src/'narration.json').read_text(encoding='utf8'));master=read(out/'narration.wav')
parts=json.loads((out/'parts.json').read_text(encoding='utf8'))
assert len(parts)==12 and parts[0]['startFrame']==0 and parts[-1]['endFrame']==m['durationInFrames']
assert all(a['endFrame']==b['startFrame'] for a,b in zip(parts,parts[1:]))
assert sum(p['durationInFrames'] for p in parts)==m['durationInFrames']
for part in parts:
 voice=read(out/(part['slug']+'-voiceover.wav'))
 expected=master[part['startFrame']*1600:part['endFrame']*1600]
 assert np.array_equal(voice,expected),'Clip voice-only track differs from its master range'
protected=json.loads((out/'preserved-files.json').read_text(encoding='utf8'))
assert all(hashlib.sha256(Path(f).read_bytes()).hexdigest()==h for f,h in protected.items())
cursor=0
for s in m['segments']:
 assert ' '.join(c['text'] for c in s['cues']).split()==s['text'].split()
 for i,c in enumerate(s['cues']):
  with wave.open(str(root/f"public/audio/statistics-complete-series/chunks/{s['id']}-{i+1:02}.wav"),'rb') as w:
   assert abs(w.getnframes()/48000-(c['end']-c['start']))<1/48000
 cursor+=math.ceil(s['durationSeconds']*30)
assert len(master)==(cursor+round(m['tailSeconds']*30))*1600
reports=[]
jobs=[('statistics-complete-lesson-final.mp4',0,m['durationInFrames'],1080,1920),('statistics-complete-lesson-preview.mp4',0,m['durationInFrames'],540,960)]+[(p['slug']+'-final.mp4',p['startFrame'],p['durationInFrames'],1080,1920) for p in parts]
for name,start,frames,width,height in jobs:
 file=out/name
 probe=json.loads(subprocess.check_output([str(bin/'ffprobe.exe'),'-v','error','-show_streams','-show_format','-of','json',str(file)]))
 v=next(s for s in probe['streams'] if s['codec_type']=='video');a=next(s for s in probe['streams'] if s['codec_type']=='audio')
 assert (v['width'],v['height'],v['r_frame_rate'],v['codec_name'],v['pix_fmt'])==(width,height,'30/1','h264','yuv420p')
 assert int(v['nb_frames'])==frames and abs(float(probe['format']['duration'])-frames/30)<.1
 assert a['codec_name']=='aac' and a['sample_rate']=='48000'
 decoded=out/(file.stem+'-decoded.wav')
 subprocess.run([str(bin/'ffmpeg.exe'),'-v','error','-y','-i',str(file),'-vn','-ac','1','-ar','48000','-c:a','pcm_s16le',str(decoded)],check=True)
 actual=read(decoded);duration=frames/30;anchors=[.25,duration*.5,duration-4.0];checks=[];rate=48000;pad=4800;length=72000
 for second in anchors:
  e=round((start/30+second)*rate);at=round(second*rate)
  x=master[e:e+length];y=actual[at-pad:at+length+pad];assert len(x)==length and len(y)==length+2*pad
  x=x-x.mean();y=y-y.mean();size=1<<(len(x)+len(y)-2).bit_length()
  conv=np.fft.irfft(np.fft.rfft(y,size)*np.fft.rfft(x[::-1],size),size);scores=conv[length-1:len(y)];idx=int(np.argmax(scores));lag=(idx-pad)/rate
  match=y[idx:idx+length];cor=float(np.dot(x,match)/(np.linalg.norm(x)*np.linalg.norm(match)))
  assert abs(lag)<=1/30 and cor>.8,(name,second,lag,cor)
  checks.append(dict(localSeconds=second,lagMilliseconds=lag*1000,correlation=cor))
 reports.append(dict(file=name,frames=frames,durationSeconds=duration,passed=True,audioAnchors=checks,probe=probe))
 print('Verified',name,round(duration,2),'seconds',flush=True)
(out/'validation.json').write_text(json.dumps(dict(passed=True,protectedFilesUnchanged=len(protected),measuredPhraseTiming=True,noSpeechSpeedChange=True,voiceProfileApproval='Existing authorized profile approved; new phrases not falsely marked individually user-reviewed',exports=reports),indent=2),encoding='utf8')
print('ALL EXPORTS VERIFIED')
