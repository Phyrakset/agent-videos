import sys,glob,os
from PIL import Image
d=sys.argv[1]; names=sys.argv[3:]; out=sys.argv[2]
ims=[Image.open(f'{d}/{n.replace("+","_")}.png') for n in names]
w,h=ims[0].size; cols=4; rows=(len(ims)+3)//4; s=Image.new('RGB',(w*cols,h*rows),'white')
for i,im in enumerate(ims): s.paste(im,((i%cols)*w,(i//cols)*h))
s.save(out,quality=72)
