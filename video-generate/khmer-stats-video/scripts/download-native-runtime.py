from pathlib import Path
import urllib.request,concurrent.futures,time,hashlib,json
root=Path('C:/Users/SOPHY/.cache/video-voice/downloads');out=root/'Comni-Setup-1.0.22-win64.exe';parts=root/'comni-parts';parts.mkdir(exist_ok=True)
url='https://github.com/tc-mb/llama.cpp-omni/releases/download/v1.0.22/Comni-Setup-1.0.22-win64.exe';total=564212994;step=2*1024*1024
items=[(i,a,min(total-1,a+step-1)) for i,a in enumerate(range(0,total,step))]
def get(item):
 i,a,b=item;p=parts/f'{i:04}.part'
 if p.exists() and p.stat().st_size==b-a+1:return i
 for attempt in range(5):
  try:
   req=urllib.request.Request(url,headers={'Range':f'bytes={a}-{b}'})
   with urllib.request.urlopen(req,timeout=90) as r:
    if r.status!=206 or r.headers.get('Content-Range')!=f'bytes {a}-{b}/{total}':raise ValueError('Range not honored')
    with p.open('wb') as f:
     while chunk:=r.read(256*1024):f.write(chunk)
   if p.stat().st_size!=b-a+1:raise ValueError('Incomplete range')
   return i
  except Exception as e:
   if attempt==4:raise
   time.sleep(1)
with concurrent.futures.ThreadPoolExecutor(max_workers=24) as ex:
 done=0
 for f in concurrent.futures.as_completed([ex.submit(get,x) for x in items]):
  f.result();done+=1
  if done%12==0:print(f'{done}/{len(items)} chunks',flush=True)
with out.open('wb') as w:
 for i,a,b in items:
  with (parts/f'{i:04}.part').open('rb') as r:
   while chunk:=r.read(1024*1024):w.write(chunk)
print('Installer ready:',out.stat().st_size,flush=True)
