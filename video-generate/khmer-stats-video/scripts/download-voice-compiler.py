from pathlib import Path
import urllib.request,concurrent.futures,time,zipfile,json
root=Path('C:/Users/SOPHY/.cache/video-voice');api=json.load(urllib.request.urlopen('https://api.github.com/repos/mstorsjo/llvm-mingw/releases/latest'));a=next(a for a in api['assets'] if a['name'].endswith('ucrt-x86_64.zip'));url=a['browser_download_url'];total=a['size'];parts=root/'downloads/compiler-parts';parts.mkdir(exist_ok=True);step=2*1024*1024;items=[(i,n,min(total-1,n+step-1)) for i,n in enumerate(range(0,total,step))]
def get(item):
 i,x,y=item;p=parts/f'{i:04}.part'
 if p.exists() and p.stat().st_size==y-x+1:return
 for attempt in range(5):
  try:
   with urllib.request.urlopen(urllib.request.Request(url,headers={'Range':f'bytes={x}-{y}'}),timeout=90) as r:
    if r.status!=206 or r.headers.get('Content-Range')!=f'bytes {x}-{y}/{total}':raise ValueError('Invalid range')
    with p.open('wb') as w:
     while b:=r.read(256*1024):w.write(b)
   if p.stat().st_size!=y-x+1:raise ValueError('Incomplete download')
   return
  except Exception:
   if attempt==4:raise
with concurrent.futures.ThreadPoolExecutor(max_workers=16) as ex:
 for n,f in enumerate(concurrent.futures.as_completed([ex.submit(get,i) for i in items]),1):
  f.result()
  if n%10==0:print(f'Compiler: {n}/{len(items)} parts',flush=True)
archive=root/'downloads'/a['name']
with archive.open('wb') as w:
 for i,x,y in items:w.write((parts/f'{i:04}.part').read_bytes())
with zipfile.ZipFile(archive) as z:z.extractall(root/'toolchain')
print('Compiler ready',flush=True)
