# Template from Lesson 1.1 comparison edition. Change N for a new video. Run from the khmer-stats-video root.
import sys
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f.replace('+','_')+'.png') for f in fs]
w,h=ims[0].size; n=len(ims); cols=4; rows=(n+3)//4
sheet=Image.new('RGB',(w*cols,h*rows),'white')
for i,im in enumerate(ims): sheet.paste(im,((i%cols)*w,(i//cols)*h))
sheet.save(sys.argv[1],quality=78)
