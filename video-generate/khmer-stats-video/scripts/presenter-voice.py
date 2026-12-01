"""Generate only the new demo speech using the approved VoxCPM2 profile.

No existing narration manifest or voice files are modified.
"""
from pathlib import Path
import argparse, array, base64, hashlib, json, math, urllib.request, wave

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/audio/presenter'; OUT.mkdir(parents=True,exist_ok=True)
DEST=ROOT/'src/presenter'; DEST.mkdir(parents=True,exist_ok=True)
REVIEW=ROOT/'out/presenter'; REVIEW.mkdir(parents=True,exist_ok=True)
TEXTS=[
    'តើស្ថិតិជាអ្វី?',
    'ស្ថិតិគឺជាវិទ្យាសាស្ត្រដែលទាក់ទងនឹងការប្រមូល',
    'ការវិភាគ និងការបង្ហាញទិន្នន័យ។',
]
profile=json.loads((ROOT/'src/short03voiced/voice-model.json').read_text(encoding='utf8'))
reference=Path(profile['reference']).read_bytes()
assert hashlib.sha256(reference).hexdigest()==profile['referenceHash']
settings=profile['settings']
p=argparse.ArgumentParser();p.add_argument('--url',default='http://127.0.0.1:8766');p.add_argument('--rebuild',action='store_true');a=p.parse_args()
segments=[];master=bytearray();cursor=0;rate=48000
for i,text in enumerate(TEXTS):
    name=f'demo-{i+1:02}';target=OUT/(name+'.wav');meta=target.with_suffix('.json')
    signature=hashlib.sha256(json.dumps(dict(text=text,reference=profile['referenceHash'],settings=settings,model=profile['model']),sort_keys=True,ensure_ascii=False).encode()).hexdigest()
    cached=target.exists() and meta.exists() and json.loads(meta.read_text(encoding='utf8')).get('signature')==signature
    if not cached:
        if a.rebuild:raise ValueError('Missing matching phrase cache: '+name)
        print('Generating '+name+' '+text,flush=True)
        payload=dict(model='voxcpm2',input=text,voice='default',reference_audio=base64.b64encode(reference).decode(),response_format='wav',**settings)
        req=urllib.request.Request(a.url+'/v1/audio/speech',data=json.dumps(payload,ensure_ascii=False).encode(),headers={'Content-Type':'application/json'})
        with urllib.request.urlopen(req,timeout=3600) as res:target.write_bytes(res.read())
        meta.write_text(json.dumps(dict(signature=signature,text=text,referenceHash=profile['referenceHash'],settings=settings),ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    with wave.open(str(target),'rb') as w:
        assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(48000,1,2)
        pcm=w.readframes(w.getnframes())
    seconds=len(pcm)/2/rate
    assert .25<seconds<25.7
    values=array.array('h',pcm);assert max(abs(v) for v in values)<32767,'Clipping'
    rms=math.sqrt(sum(v*v for v in values)/len(values))/32768
    assert rms>.005,'Unexpectedly quiet speech'
    frames=math.ceil((seconds+.18)*30)
    segments.append(dict(id=name,text=text,audio='audio/presenter/'+target.name,startFrame=cursor,speechDurationSeconds=seconds,durationInFrames=frames,audioHash=hashlib.sha256(target.read_bytes()).hexdigest()))
    master.extend(pcm);master.extend(bytes((frames*1600-len(pcm)//2)*2));cursor+=frames
    print(f'{name}: {seconds:.3f}s, {frames} frames',flush=True)
tail=45;master.extend(bytes(tail*1600*2))
with wave.open(str(OUT/'narration.wav'),'wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(master)
def event(id,start,end,behavior,expression,layout,overlay=None):
    return dict(id=id,startFrame=start,endFrame=end,behavior=behavior,expression=expression,headMotion='slight_tilt' if behavior=='asking_question' else 'subtle',layout=layout,overlay=overlay)
s1,s2,s3=segments
split=s2['startFrame']+round(s2['durationInFrames']*.58)
events=[event('question',0,s2['startFrame'],'asking_question','curious','full','question_mark'),event('idea',s2['startFrame'],split,'explaining','confident','lower_third','lightbulb'),event('collect',split,s3['startFrame'],'pointing_right','confident','split_left','target'),event('analyze',s3['startFrame'],cursor,'emphasizing','thoughtful','split_left','target'),event('rest',cursor,cursor+tail,'explaining','neutral','full')]
manifest=dict(fps=30,width=1080,height=1920,durationInFrames=cursor+tail,script=' '.join(TEXTS),audio='audio/presenter/narration.wav',segments=segments,events=events,avatar=dict(mode='photo',identity='images/my-profile.jpg',clips=[]),voiceProfile='src/short03voiced/voice-model.json',voiceSampleApproved=True,fullDemoPronunciationReviewed=False)
pose_sheet=ROOT/'public/presenter/presenter-poses-v2.png'
if pose_sheet.exists():manifest['avatar'].update(mode='generated-key-poses',poseSheet='presenter/presenter-poses-v2.png',poseSheetHash=hashlib.sha256(pose_sheet.read_bytes()).hexdigest(),lipSyncRequired=False)
(DEST/'demo.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
def stamp(t):
    ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
(REVIEW/'subtitles.srt').write_text('\n'.join(f"{i+1}\n{stamp(s['startFrame']/30)} --> {stamp(s['startFrame']/30+s['speechDurationSeconds'])}\n{s['text']}\n" for i,s in enumerate(segments)),encoding='utf8')
print(f"Demo ready: {(cursor+tail)/30:.2f}s; semantic events follow measured WAVs",flush=True)
