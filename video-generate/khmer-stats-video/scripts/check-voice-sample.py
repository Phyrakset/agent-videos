from faster_whisper import WhisperModel
from pathlib import Path
import json,subprocess,numpy as np,wave
model=WhisperModel('C:/Users/SOPHY/.cache/video-voice/asr-small',device='cpu',compute_type='int8',cpu_threads=2)
reports=[]
for file in ['../my-voice/my-voice-reference-16k-normalized.wav','out/short03voiced/voice-sample.wav']:
 subprocess.run(['node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe','-hide_banner','-loglevel','error','-y','-i',file,'-ac','1','-ar','16000','-c:a','pcm_s16le','out/short03voiced/asr-input.wav'],check=True)
 with wave.open('out/short03voiced/asr-input.wav','rb') as w:pcm=w.readframes(w.getnframes())
 segments,info=model.transcribe(np.frombuffer(pcm,dtype=np.int16).astype(np.float32)/32768,beam_size=3,word_timestamps=True)
 ss=[dict(start=s.start,end=s.end,text=s.text,avg_logprob=s.avg_logprob) for s in segments]
 reports.append(dict(file=file,language=info.language,languageProbability=info.language_probability,segments=ss))
 print(json.dumps(reports[-1],ensure_ascii=False),flush=True)
Path('out/short03voiced/sample-asr.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2),encoding='utf8')
