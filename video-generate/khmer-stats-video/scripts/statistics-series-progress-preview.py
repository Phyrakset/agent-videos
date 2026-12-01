"""Stage completed first-part narration for an early preview while remaining synthesis runs.
The full generator replaces this interim manifest/master at successful completion.
"""
from pathlib import Path
import json,wave,math,array,hashlib
r=Path.cwd();src=r/'src/videos/statistics-complete-series';audio=r/'public/audio/statistics-complete-series';out=r/'out/statistics-complete-series'
m=json.loads((src/'narration.json').read_text(encoding='utf8'));plan=json.loads((out/'generation-plan.json').read_text(encoding='utf8'));jobs=[j for j in plan if j['segment'] in ['s01','s02','s03','s04']]
def read(p):
 with wave.open(str(p),'rb') as w:
  assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(48000,1,2)
  return w.readframes(w.getnframes())
def write(p,b):
 with wave.open(str(p),'wb') as w:w.setframerate(48000);w.setnchannels(1);w.setsampwidth(2);w.writeframes(b)
raw={j['id']:read(audio/'chunks'/(j['id']+'.wav')) for j in jobs};v=array.array('h',b''.join(raw.values()));gain=min(4,.1/(math.sqrt(sum(x*x for x in v)/len(v))/32768),10**(-1.5/20)*32767/max(abs(x) for x in v));master=bytearray();cursor=0
for s in m['segments'][:4]:
 data=bytearray();cues=[]
 for j in [j for j in jobs if j['segment']==s['id']]:
  begin=len(data)/96000;data.extend(raw[j['id']]);end=len(data)/96000;cues.append(dict(start=begin,end=end,text=j['text']));data.extend(bytes(15360))
 processed=array.array('h',(round(x*gain) for x in array.array('h',data))).tobytes();frames=math.ceil(len(processed)/96000*30);master.extend(processed);master.extend(bytes(frames*3200-len(processed)));cursor+=frames
 target=audio/(s['id']+'.wav');write(target,processed);s.update(durationSeconds=len(processed)/96000,cues=cues,audio='audio/statistics-complete-series/'+target.name,audioHash=hashlib.sha256(target.read_bytes()).hexdigest())
write(audio/'narration.wav',master);m['status']='interim-part-1-preview-only';(src/'narration.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf8');(out/'draft-part01-range.json').write_text(json.dumps(dict(frames=cursor,durationSeconds=cursor/30)),encoding='utf8');print(cursor,cursor/30)
