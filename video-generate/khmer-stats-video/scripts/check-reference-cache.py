from pathlib import Path
import urllib.request,base64,json,time,hashlib,wave
root=Path.cwd();ref=base64.b64encode((root.parent/'my-voice/my-voice-reference-16k-normalized.wav').read_bytes()).decode();text=json.loads(Path('src/short03voiced/narration.json').read_text(encoding='utf8'))['segments'][0]['text'];payload=dict(model='voxcpm2',input=text,voice='default',reference_audio=ref,seed=42,cfg_value=2.0,inference_timesteps=10,max_steps=160,temperature=1.0,response_format='wav');reports=[]
for name in ['fresh','cached']:
 t=time.time();request=urllib.request.Request('http://127.0.0.1:8766/v1/audio/speech',data=json.dumps(payload,ensure_ascii=False).encode(),headers={'Content-Type':'application/json'})
 with urllib.request.urlopen(request,timeout=3600) as r:b=r.read()
 Path(f'out/short03voiced/cache-test-{name}.wav').write_bytes(b);reports.append(dict(mode=name,seconds=time.time()-t,sha256=hashlib.sha256(b).hexdigest()));print(reports[-1],flush=True)
assert reports[0]['sha256']==reports[1]['sha256'],'Reference feature cache changed audio output'
prior=hashlib.sha256(Path('public/audio/short03voiced/chunks/s01-01.wav').read_bytes()).hexdigest();report={'tests':reports,'identicalCachedAndFresh':True,'matchesPriorSample':reports[0]['sha256']==prior};Path('out/short03voiced/cache-validation.json').write_text(json.dumps(report,indent=2));print('Reference cache preserves exact generated audio.',flush=True)
