"""Reusable script-to-voice pipeline; new IDs never overwrite completed videos."""
from pathlib import Path
import argparse,array,base64,hashlib,json,math,re,urllib.request,wave
ROOT=Path(__file__).resolve().parents[1]
def sha(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for b in iter(lambda:f.read(4*1024*1024),b''):h.update(b)
    return h.hexdigest()
def phrases(text):
    result=[]
    for clause in re.split(r'(?<=[។?!])\s+|(?<=,)\s+',text):
        line=''
        for word in clause.split():
            if line and len(line)+1+len(word)>88:result.append(line);line=''
            line+=(' ' if line else '')+word
        if line:result.append(line)
    for i in range(len(result)-1,0,-1):
        if len(result[i])<18 and len(result[i-1])+len(result[i])<108:result[i-1]+=' '+result.pop(i)
    assert ' '.join(result).split()==text.split()
    return result
def writewav(p,rate,pcm):
    with wave.open(str(p),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(pcm)
def readwav(p):
    with wave.open(str(p),'rb') as w:
        assert (w.getnchannels(),w.getsampwidth(),w.getframerate())==(1,2,48000),'Use 48-kHz mono PCM16'
        return w.readframes(w.getnframes())
def stamp(t):
    ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
p=argparse.ArgumentParser();p.add_argument('mode',choices=['init','plan','generate','rebuild']);p.add_argument('--id',required=True);p.add_argument('--script',type=Path);p.add_argument('--kind',default='educational explainer');p.add_argument('--url',default='http://127.0.0.1:8766');a=p.parse_args()
assert re.fullmatch(r'[a-z][a-z0-9-]{1,63}',a.id),'Use a lowercase slug with letters, digits and hyphens'
folder=ROOT/'src/videos'/a.id;manifest=folder/'narration.json';out=ROOT/'out'/a.id;audio=ROOT/'public/audio'/a.id;chunks=audio/'chunks'
if a.mode=='init':
    if not a.script:p.error('init needs --script')
    assert not folder.exists() and not out.exists() and not audio.exists(),'ID already exists; choose a new edition ID'
    text=a.script.read_text(encoding='utf-8-sig').strip();assert text
    parts=[s.strip() for s in re.split(r'\n\s*\n',text) if s.strip()]
    if len(parts)==1:parts=[s.strip() for s in re.split(r'(?<=[។!?])\s+',text) if s.strip()]
    folder.mkdir(parents=True);out.mkdir(parents=True);chunks.mkdir(parents=True)
    (folder/'script.txt').write_text(text+'\n',encoding='utf8')
    m=dict(id=a.id,kind=a.kind,fps=30,width=1080,height=1920,tailSeconds=1.5,status='script-ready',segments=[dict(id=f's{i+1:02}',text=s,cues=[]) for i,s in enumerate(parts)])
    manifest.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf8');print('Initialized '+str(folder));raise SystemExit(0)
assert manifest.exists(),'Run init first'
m=json.loads(manifest.read_text(encoding='utf8'));assert ' '.join(s['text'] for s in m['segments']).split()==(folder/'script.txt').read_text(encoding='utf8').split(),'Segment text differs from locked script'
chunks.mkdir(parents=True,exist_ok=True);out.mkdir(parents=True,exist_ok=True)
profile=json.loads((ROOT/'private/voice/profile.json').read_text(encoding='utf8'));ref=ROOT/profile['reference'];assert sha(ref)==profile['referenceHash']
settings=profile['settings'];jobs=[dict(id=f"{s['id']}-{i+1:02}",segment=s['id'],text=t) for s in m['segments'] for i,t in enumerate(phrases(s['text']))]
if m.get('phrasePlan'):
    explicit=(folder/m['phrasePlan']).resolve();assert explicit.is_relative_to(folder.resolve()),'Phrase plan must stay in the video source folder'
    jobs=json.loads(explicit.read_text(encoding='utf8'))
    expected_ids=[f"{s['id']}-{i+1:02}" for s in m['segments'] for i,j in enumerate([j for j in jobs if j['segment']==s['id']])]
    assert [j['id'] for j in jobs]==expected_ids,'Phrase IDs/order differ from segment order'
    for s in m['segments']:assert ' '.join(j['text'] for j in jobs if j['segment']==s['id']).split()==s['text'].split(),'Explicit phrase plan differs from locked script'
(out/'generation-plan.json').write_text(json.dumps(jobs,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
if a.mode=='plan':print(f'{len(m["segments"])} segments, {len(jobs)} phrases');raise SystemExit(0)
for job in jobs:
    target=chunks/(job['id']+'.wav');meta=target.with_suffix('.json')
    signature=hashlib.sha256(json.dumps(dict(text=job['text'],reference=profile['referenceHash'],model=profile['model'],settings=settings),sort_keys=True,ensure_ascii=False).encode()).hexdigest()
    cached=target.exists() and meta.exists() and json.loads(meta.read_text(encoding='utf8')).get('signature')==signature
    if a.mode!='rebuild' and not cached:
        payload=dict(model='voxcpm2',input=job['text'],voice='default',reference_audio=base64.b64encode(ref.read_bytes()).decode(),response_format='wav',**settings)
        req=urllib.request.Request(a.url+'/v1/audio/speech',data=json.dumps(payload,ensure_ascii=False).encode(),headers={'Content-Type':'application/json'})
        print('Generating '+job['id'],flush=True)
        with urllib.request.urlopen(req,timeout=3600) as r:target.write_bytes(r.read())
        meta.write_text(json.dumps(dict(**job,signature=signature,pronunciationReviewed=False),ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    assert target.exists(),f'Missing phrase {target}'
    pcm=readwav(target);seconds=len(pcm)/96000;assert .25<seconds<25.7,f'Invalid duration: {job["id"]}'
    values=array.array('h',pcm);peak=max(abs(v) for v in values);assert peak<32767,f'Clipping: {job["id"]}'
    rms=math.sqrt(sum(v*v for v in values)/len(values))/32768;assert rms>10**(-45/20),f'Quiet phrase: {job["id"]}'
energy=count=0;peak=1
for job in jobs:
    v=array.array('h',readwav(chunks/(job['id']+'.wav')));energy+=sum(x*x for x in v);count+=len(v);peak=max(peak,max(abs(x) for x in v))
gain=min(4.,.1/max(math.sqrt(energy/count)/32768,1e-8),10**(-1.5/20)*32767/peak)
master=bytearray();cursor=0;captions=[];timeline=[]
for s in m['segments']:
    data=bytearray();cues=[]
    for job in (j for j in jobs if j['segment']==s['id']):
        begin=len(data)/96000;data.extend(readwav(chunks/(job['id']+'.wav')));end=len(data)/96000;cues.append(dict(start=begin,end=end,text=job['text']))
        pause=float(m.get('pauseAfterPhraseSeconds',{}).get(job['id'],.16));assert 0<=pause<=10,'Pause must be between 0 and 10 seconds'
        data.extend(bytes(round(pause*48000)*2))
    processed=array.array('h',(round(x*gain) for x in array.array('h',data))).tobytes();target=audio/(s['id']+'.wav');writewav(target,48000,processed)
    duration=len(processed)/96000;frames=math.ceil(duration*30);old_hash=s.get('audioHash');s.update(audio=f'audio/{a.id}/{target.name}',audioHash=sha(target),durationSeconds=duration,cues=cues)
    if old_hash!=s['audioHash']:s['pronunciationReviewed']=False
    timeline.append(dict(id=s['id'],startFrame=cursor,durationInFrames=frames,text=s['text']))
    captions.extend(dict(start=cursor/30+c['start'],end=cursor/30+c['end'],text=c['text']) for c in cues)
    master.extend(processed);master.extend(bytes((frames*1600-len(processed)//2)*2));cursor+=frames
master.extend(bytes(round(m['tailSeconds']*48000)*2));writewav(audio/'narration.wav',48000,master)
m.update(status='audio-ready-review-required',durationInFrames=cursor+round(m['tailSeconds']*30),audio=f'audio/{a.id}/narration.wav',referenceHash=profile['referenceHash'],voiceModel=profile['model'],normalizationGainDB=20*math.log10(gain),alignment='Measured phrase WAV boundaries',voiceProfileApprovalScope=profile['sampleReview']['scope'])
manifest.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
(out/'timeline.json').write_text(json.dumps(dict(fps=30,durationInFrames=m['durationInFrames'],segments=timeline),ensure_ascii=False,indent=2)+'\n',encoding='utf8')
(out/'subtitles.srt').write_text('\n'.join(f"{i+1}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n" for i,c in enumerate(captions)),encoding='utf8')
print(f'Audio ready: {m["durationInFrames"]/30:.2f}s; gain {m["normalizationGainDB"]:.2f}dB; no speed change. Review new speech before final delivery.')
