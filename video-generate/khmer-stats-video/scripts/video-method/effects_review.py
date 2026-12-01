# Template from Lesson 1.1 comparison edition. Change N for a new video. Run from the khmer-stats-video root.
import json, subprocess, os
from PIL import Image, ImageDraw
N='lesson-1-1-what-is-an-llm-comparison'
tl=json.load(open(f'src/videos/{N}/timeline.json')); at={i['id']:i['startFrame'] for i in tl['items']}
checks=[('studio-reveal','p01',[2,12,60]),('frame-escape','p09',[0,20,50]),('think→select→snap','h04',[15,108,130]),
 ('reveal+target','p12',[0,20,70]),('zoom-through-cut','p15',[0,9,22]),('attention beams','p16',[12,30,60]),
 ('paper-cutout sort','p20',[8,40,120]),('magazine-cover','p23',[0,10,30]),('checklist-pop','h12',[0,12,60])]
tiles=[]; os.makedirs(f'out/{N}/review', exist_ok=True)
for name,ref,offs in checks:
    for k,o in enumerate(offs):
        fr=at[ref]+o; t=fr/30
        p=f'out/{N}/review/enc_{ref}_{o}.png'
        subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{t+0.001:.3f}','-i',f'out/{N}/{N}-final.mp4','-frames:v','1','-vf','scale=270:480',p],check=True)
        im=Image.open(p).convert('RGB'); d=ImageDraw.Draw(im); d.rectangle((0,0,270,22),fill=(0,0,0)); d.text((4,4),f"{name} {['start','peak','settled'][k]} f{fr}",fill=(255,255,0))
        tiles.append(im)
cols=6; rows=(len(tiles)+cols-1)//cols
s=Image.new('RGB',(270*cols,480*rows))
for i,im in enumerate(tiles): s.paste(im,((i%cols)*270,(i//cols)*480))
s.save(f'out/{N}/{N}-encoded-effects-review.jpg',quality=80); print(len(tiles))
