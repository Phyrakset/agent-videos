# python3 build/presenter_check.py <slug> : every 10th encoded frame must show the presenter (white-shirt pixels in the presenter band)
import subprocess, sys, numpy as np, json
N=sys.argv[1]; f=f'out/{N}/{N}-final.mp4'
w,h=270,480
r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','select=not(mod(n\\,10)),scale=270:480','-vsync','0','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True)
a=np.frombuffer(r.stdout,np.uint8).reshape(-1,h,w,3)
band=a[:,int(1150/4):int(1400/4),:,:].astype(int)
white=((band.min(axis=3)>200)).sum(axis=(1,2))
bad=[int(i*10) for i,v in enumerate(white) if v<150]
print('PRESENTER',N,'frames checked',len(white),'min white px',int(white.min()),'missing',bad[:20])
json.dump(dict(framesChecked=len(white),minWhitePixels=int(white.min()),framesMissingPresenter=bad),open(f'out/{N}/{N}-presenter-check.json','w'))
