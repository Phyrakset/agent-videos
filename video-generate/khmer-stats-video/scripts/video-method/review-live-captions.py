"""Extract encoded caption pages for visual QA; timing estimates are not forced alignment."""
import json
from pathlib import Path
import subprocess
import sys

from PIL import Image, ImageDraw
from _tools import ffmpeg

ROOT = Path(__file__).resolve().parents[2]
slug = sys.argv[1]
source = ROOT / 'src/videos' / slug
out = ROOT / 'out' / slug
video = out / f'{slug}-final.mp4'
assert video.exists(), 'Export the video first'
js = r"""
const fs = require('node:fs');
require('esbuild').buildSync({entryPoints:['src/videos/comparison-kit/LiveCaption.tsx'],bundle:true,
 platform:'node',format:'cjs',external:['react'],outfile:'build/live-caption-review.cjs'});
const {wordTiming,pagesOf}=require('./build/live-caption-review.cjs');
const tl=JSON.parse(fs.readFileSync(process.argv[1],'utf8'));
const samples=[];
for(const it of tl.items.filter(x=>x.kind==='say')){
 const toks=wordTiming(it),pages=pagesOf(toks,46);
 for(let p=0;p<pages.length;p++){
  const pg=pages[p],ids=[pg[Math.floor(pg.length/2)]];
  if(p===0)ids.unshift(pg[0]);
  if(p===pages.length-1)ids.push(pg[pg.length-1]);
  for(const i of [...new Set(ids)]){
   const t=toks[i];samples.push({item:it.id,page:p+1,pages:pages.length,
    frame:Math.max(it.startFrame+8,Math.round((t.start+t.end)/2)),estimatedWord:t.text});
  }
 }
}
process.stdout.write(JSON.stringify(samples.sort((a,b)=>a.frame-b.frame)));
"""
samples = json.loads(subprocess.check_output(
    ['node', '-e', js, str(source / 'timeline.json')], cwd=ROOT, encoding='utf-8'))
unique = {s['frame']: s for s in samples}
samples = [unique[f] for f in sorted(unique)]
folder = out / 'caption-review'
folder.mkdir(exist_ok=True)
select = '+'.join(f'eq(n\\,{s["frame"]})' for s in samples)
subprocess.run([ffmpeg(), '-y', '-v', 'error', '-i', str(video), '-vf',
                f'select={select},crop=1080:360:0:1380,scale=540:180',
                '-fps_mode', 'vfr', str(folder / '%03d.png')], check=True)
cols, w, h = 3, 540, 208
sheet = Image.new('RGB', (cols*w, ((len(samples)+cols-1)//cols)*h), '#101018')
draw = ImageDraw.Draw(sheet)
for i,s in enumerate(samples):
    x,y = i%cols*w,i//cols*h
    draw.text((x+8,y+6), f'{s["item"]}  page {s["page"]}/{s["pages"]}  f{s["frame"]}', fill='#ffe27a')
    sheet.paste(Image.open(folder / f'{i+1:03d}.png'), (x,y+28))
sheet.save(out / 'live-caption-review.jpg', quality=90)
(out / 'live-caption-review.json').write_text(json.dumps(dict(
    timing='speech-energy and weighted-text estimates, not forced word alignment',
    budget=46, samples=samples,
    review='Inspect all pages for two-line layout, one active highlight, shaping and page changes; human speech/word alignment listening remains pending'),
    ensure_ascii=False, indent=2), encoding='utf-8')
print(f'{len(samples)} encoded caption samples: {out / "live-caption-review.jpg"}')
