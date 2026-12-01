"""Export four shorter posting clips from the preserved Remotion video and lossless mix."""
from pathlib import Path
import json,math,subprocess,wave
ID='hypothesis-testing-p-values';p=Path('out')/ID;m=json.loads((Path('src/videos')/ID/'narration.json').read_text(encoding='utf8'));ff='node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
timeline=[];cursor=0
for s in m['segments']:
 frames=math.ceil(s['durationSeconds']*30);timeline.append(dict(**s,start=cursor,frames=frames));cursor+=frames
meta=[('1A','Hypotheses and the illustrative experiment','hypotheses'),('1B','Calculate and interpret the p-value','p-value'),('2A','Significance and insufficient evidence','decisions'),('2B','Type I and II errors; quiz','errors-quiz')]
parts=[]
def stamp(t):
 v=round(t*1000);return f'{v//3600000:02}:{v//60000%60:02}:{v//1000%60:02},{v%1000:03}'
with wave.open(str(p/'narration.wav'),'rb') as w:master=w.readframes(w.getnframes())
for i,(label,title,slug) in enumerate(meta):
 group=timeline[i*3:i*3+3];start=group[0]['start'];end=group[-1]['start']+group[-1]['frames']+(round(m['tailSeconds']*30) if i==3 else 0);frames=end-start
 base=f'{ID}-clip-{label.lower()}-{slug}';duration=frames/30
 subprocess.run([ff,'-v','error','-y','-ss',str(max(0,start/30-.001)),'-i',str(p/'video-only.mp4'),'-ss',str(start/30),'-i',str(p/'final-mix.wav'),'-t',str(duration),'-map','0:v:0','-map','1:a:0','-vf','scale=in_range=auto:out_range=tv,format=yuv420p','-frames:v',str(frames),'-c:v','libx264','-crf','18','-preset','fast','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart',str(p/(base+'-final.mp4'))],check=True)
 with wave.open(str(p/(base+'-voiceover.wav')),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(48000);w.writeframes(master[start*3200:end*3200])
 caps=[dict(start=(s['start']-start)/30+c['start'],end=(s['start']-start)/30+c['end'],text=c['text']) for s in group for c in s['cues']]
 (p/(base+'.srt')).write_text('\n'.join(f"{j+1}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n" for j,c in enumerate(caps)),encoding='utf8')
 (p/(base+'-script-kh.txt')).write_text('\n\n'.join(s['text'] for s in group)+'\n',encoding='utf8')
 part=dict(number=i+1,label=label,title=title,slug=base,startFrame=start,endFrame=end,durationInFrames=frames,durationSeconds=duration)
 (p/(base+'-timeline.json')).write_text(json.dumps(dict(**part,segments=[dict(s,start=s['start']-start) for s in group]),ensure_ascii=False,indent=2),encoding='utf8');parts.append(part)
 print('Posting clip ready:',label,round(duration,2),'seconds',flush=True)
(p/'posting-parts.json').write_text(json.dumps(parts,indent=2),encoding='utf8')
