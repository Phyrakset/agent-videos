from pathlib import Path
import urllib.request,concurrent.futures,time
root=Path('C:/Users/SOPHY/.cache/video-voice')
files=[('https://github.com/tc-mb/llama.cpp-omni/releases/download/v1.0.22/Comni-Setup-1.0.22-win64.exe',root/'downloads/Comni-Setup-1.0.22-win64.exe'),('https://huggingface.co/DennisHuang648/VoxCPM2-GGUF/resolve/main/VoxCPM2-BaseLM-Q8_0.gguf',root/'models/VoxCPM2-BaseLM-Q8_0.gguf'),('https://huggingface.co/DennisHuang648/VoxCPM2-GGUF/resolve/main/VoxCPM2-Acoustic-F16.gguf',root/'models/VoxCPM2-Acoustic-F16.gguf')]
def download(item):
 url,path=item
 if path.exists():return str(path)+' exists'
 start=time.time();tmp=path.with_suffix(path.suffix+'.part')
 with urllib.request.urlopen(url,timeout=60) as r,tmp.open('wb') as f:
  total=int(r.headers.get('Content-Length',0));done=0;last=time.time()
  while chunk:=r.read(1024*1024):
   f.write(chunk);done+=len(chunk)
   if time.time()-last>20:print(path.name,round(done/1e6),'MB',flush=True);last=time.time()
 tmp.rename(path);return f'{path.name}: {done/1e6:.1f} MB in {time.time()-start:.1f}s'
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
 for result in ex.map(download,files):print(result,flush=True)
