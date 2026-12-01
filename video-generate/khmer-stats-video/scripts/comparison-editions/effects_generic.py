# python3 build/effects_generic.py <slug> : encoded start/peak/settled frames for plan.EFFECT_CHECKS
import json, subprocess, sys, os, importlib.util
from PIL import Image, ImageDraw
N=sys.argv[1]
spec=importlib.util.spec_from_file_location('plan',f'src/videos/{N}/plan.py'); P=importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
tl=json.load(open(f'src/videos/{N}/timeline.json')); at={i['id']:i['startFrame'] for i in tl['items']}
os.makedirs(f'build/enc/{N}',exist_ok=True); tiles=[]
checks_path=f'src/videos/{N}/effect-checks.json'
checks=json.load(open(checks_path)) if os.path.isfile(checks_path) else P.EFFECT_CHECKS
for name,ref,offs in checks:
    for k,o in enumerate(offs):
        fr=at[ref]+o; p=f'build/enc/{N}/{ref}_{o}.png'
        subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{fr/30+0.001:.3f}','-i',f'out/{N}/{N}-final.mp4','-frames:v','1','-vf','scale=270:480',p],check=True)
        im=Image.open(p).convert('RGB'); d=ImageDraw.Draw(im); d.rectangle((0,0,270,22),fill=(0,0,0)); d.text((4,4),f"{name} {['start','peak','settled'][k]} f{fr}",fill=(255,255,0)); tiles.append(im)
cols=6; rows=(len(tiles)+cols-1)//cols; s=Image.new('RGB',(270*cols,480*rows))
for i,im in enumerate(tiles): s.paste(im,((i%cols)*270,(i//cols)*480))
s.save(f'out/{N}/{N}-encoded-effects-review.jpg',quality=78); print('EFFECTS',len(tiles))
