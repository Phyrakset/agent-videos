"""Local VoxCPM2 generation, resumable phrase cache, and audio-driven timing."""
from pathlib import Path
import argparse,base64,json,hashlib,urllib.request,wave,math,array,re,subprocess
ROOT=Path(__file__).resolve().parents[1]
MANIFEST=ROOT/'src/short03voiced/narration.json'
OUT=ROOT/'public/audio/short03voiced';CHUNKS=OUT/'chunks';CHUNKS.mkdir(parents=True,exist_ok=True)
REFERENCE=ROOT.parent/'my-voice/my-voice-reference-16k-normalized.wav'
SETTINGS={'seed':42,'cfg_value':2.0,'inference_timesteps':10,'max_steps':160,'temperature':1.0}
def phrases(text):
    # Sentence/clause boundaries, then whitespace breaks; never drop source text.
    result=[]
    for clause in re.split(r'(?<=[។?!])\s+|(?<=,)\s+',text):
        line=''
        for word in clause.split(' '):
            if line and len(line)+1+len(word)>88:result.append(line);line=''
            line+=((' ' if line else '')+word)
        if line:result.append(line)
    # Avoid tiny terminal fragments while keeping subtitle cards short.
    for i in range(len(result)-1,0,-1):
        if len(result[i])<18 and len(result[i-1])+len(result[i])<108:
            result[i-1]+=' '+result.pop(i)
    assert ' '.join(result)==' '.join(text.split())
    return result

def readwav(p):
    with wave.open(str(p),'rb') as w:
        assert w.getnchannels()==1 and w.getsampwidth()==2,'Expected PCM16 mono'
        return w.getframerate(),w.readframes(w.getnframes())
def writewav(p,rate,pcm):
    with wave.open(str(p),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(pcm)

a=argparse.ArgumentParser();a.add_argument('mode',choices=['sample','generate','rebuild','plan']);a.add_argument('--url',default='http://127.0.0.1:8766');args=a.parse_args()
m=json.loads(MANIFEST.read_text(encoding='utf8'));reference=base64.b64encode(REFERENCE.read_bytes()).decode()
reference_hash=hashlib.sha256(REFERENCE.read_bytes()).hexdigest()
jobs=[]
for s in m['segments']:
    for i,text in enumerate(phrases(s['text'])):
        jobs.append({'id':f"{s['id']}-{i+1:02}",'segment':s['id'],'text':text})
(ROOT/'out/short03voiced/generation-plan.json').write_text(json.dumps(jobs,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print(f'{len(jobs)} semantic audio phrases',flush=True)
if args.mode=='plan':raise SystemExit(0)
selected=[j for j in jobs if j['segment'] in ['s01','s02','s05']] if args.mode=='sample' else jobs
if args.mode!='rebuild':
    for k,j in enumerate(selected):
        output=CHUNKS/(j['id']+'.wav');meta=output.with_suffix('.json')
        signature=hashlib.sha256(json.dumps({'text':j['text'],'reference':reference_hash,'model':'VoxCPM2-Q8_0+Acoustic-F16','settings':SETTINGS},sort_keys=True,ensure_ascii=False).encode()).hexdigest()
        if output.exists() and meta.exists() and json.loads(meta.read_text(encoding='utf8')).get('signature')==signature:
            print(f"Cached {j['id']}",flush=True);continue
        print(f"Generating {k+1}/{len(selected)}: {j['id']} {j['text']}",flush=True)
        payload={'model':'voxcpm2','input':j['text'],'voice':'default','reference_audio':reference,**SETTINGS,'response_format':'wav'}
        request=urllib.request.Request(args.url+'/v1/audio/speech',data=json.dumps(payload,ensure_ascii=False).encode(),headers={'Content-Type':'application/json'})
        with urllib.request.urlopen(request,timeout=3600) as response:audio=response.read()
        output.write_bytes(audio)
        rate,pcm=readwav(output);seconds=len(pcm)/2/rate
        if not .25<seconds<25.7:raise ValueError(f"Abnormal duration {j['id']}: {seconds}")
        values=array.array('h',pcm);peak=max(abs(x) for x in values);rms=math.sqrt(sum(x*x for x in values)/len(values))/32768
        report={**j,'signature':signature,'referenceHash':reference_hash,'duration':seconds,'sampleRate':rate,'rmsDBFS':20*math.log10(max(1e-8,rms)),'clippedSamples':sum(abs(x)>=32767 for x in values),'pronunciationReviewed':False}
        meta.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
        print(f"Saved {j['id']}: {seconds:.2f}s",flush=True)
if args.mode=='sample':
    pcm=bytearray();rate=None
    for j in selected:
        r,data=readwav(CHUNKS/(j['id']+'.wav'));rate=r;pcm.extend(data);pcm.extend(bytes(round(r*.2)*2))
    writewav(ROOT/'out/short03voiced/voice-sample.wav',rate,pcm)
    print('Voice sample ready; pronunciation and voice similarity require listening.',flush=True);raise SystemExit(0)

energy=0;count=0;peak=1
for j in jobs:
    _,pcm=readwav(CHUNKS/(j['id']+'.wav'));v=array.array('h',pcm)
    energy+=sum(x*x for x in v);count+=len(v);peak=max(peak,max(abs(x) for x in v))
rms=math.sqrt(energy/max(1,count))/32768
gain=min(4.0,.1/max(rms,1e-8),10**(-1.5/20)*32767/peak)
print(f'Voice gain: {20*math.log10(gain):.2f} dB; target -20 dBFS RMS, peak limited to -1.5 dBFS',flush=True)
master=bytearray();sample_rate=None
for s in m['segments']:
    data=bytearray();cues=[];rate=None
    for j in [j for j in jobs if j['segment']==s['id']]:
        r,pcm=readwav(CHUNKS/(j['id']+'.wav'))
        if rate is not None and r!=rate:raise ValueError('Sample rates differ')
        rate=r;start=len(data)/2/r;data.extend(pcm)
        cues.append({'start':start,'end':len(data)/2/r,'text':j['text']})
        data.extend(bytes(round(r*.16)*2))
    data=array.array('h',(round(x*gain) for x in array.array('h',data))).tobytes()
    target=OUT/(s['id']+'.wav');writewav(target,rate,data)
    audio_hash=hashlib.sha256(target.read_bytes()).hexdigest()
    if s.get('audioHash')!=audio_hash:s['pronunciationApproved']=False
    s.update(audio='audio/short03voiced/'+target.name,audioHash=audio_hash,durationSeconds=len(data)/2/rate,cues=cues)
    frames=math.ceil(s['durationSeconds']*30);master.extend(data);master.extend(bytes((round(frames*rate/30)-len(data)//2)*2));sample_rate=rate
master.extend(bytes(round(sample_rate*m['tailSeconds'])*2))
writewav(ROOT/'out/short03voiced/narration.wav',sample_rate,master)
m['normalizationGainDB']=20*math.log10(gain);m['status']='generated-voice-awaiting-pronunciation-review';m['voiceModel']='VoxCPM2-Q8_0+Acoustic-F16';m['referenceHash']=reference_hash;m['alignment']='Measured boundaries of individually synthesized semantic phrases'
MANIFEST.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
subprocess.run(['node','scripts/short03voiced.mjs','check'],cwd=ROOT,check=True)
print('Audio-driven timeline built. No speech was accelerated.',flush=True)
