"""Validate the demo without falsely approving realistic avatar motion."""
from pathlib import Path
import hashlib,json,subprocess,wave
import numpy as np
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'out/presenter'
m=json.loads((ROOT/'src/presenter/demo.json').read_text(encoding='utf8'))
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
preserved=json.loads((OUT/'preserved-assets.json').read_text(encoding='utf8'))
for p,h in preserved.items():assert sha(ROOT/p)==h,'Existing file changed: '+p
assert m['script']=='តើស្ថិតិជាអ្វី? ស្ថិតិគឺជាវិទ្យាសាស្ត្រដែលទាក់ទងនឹងការប្រមូល ការវិភាគ និងការបង្ហាញទិន្នន័យ។'
for i,e in enumerate(m['events']):
    assert 0<=e['startFrame']<e['endFrame']<=m['durationInFrames']
    if i:assert m['events'][i-1]['endFrame']==e['startFrame']
assert m['events'][0]['startFrame']==0 and m['events'][-1]['endFrame']==m['durationInFrames']
for s in m['segments']:
    p=ROOT/'public'/s['audio'];assert sha(p)==s['audioHash']
    with wave.open(str(p),'rb') as w:assert abs(w.getnframes()/w.getframerate()-s['speechDurationSeconds'])<1e-8
ff=ROOT/'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';probe=ff.with_name('ffprobe.exe')
video=OUT/'animated-presenter-demo-preview.mp4'
info=json.loads(subprocess.check_output([str(probe),'-v','error','-show_streams','-show_format','-of','json',str(video)],text=True))
v=next(x for x in info['streams'] if x['codec_type']=='video');a=next(x for x in info['streams'] if x['codec_type']=='audio')
assert (v['width'],v['height'],v['r_frame_rate'],v['pix_fmt'],v['codec_name'])==(1080,1920,'30/1','yuv420p','h264')
assert a['codec_name']=='aac'
assert abs(float(info['format']['duration'])-m['durationInFrames']/30)<.1
decoded=OUT/'decoded-audio.wav'
subprocess.run([str(ff),'-hide_banner','-loglevel','error','-y','-i',str(video),'-vn','-ac','1','-ar','48000','-c:a','pcm_s16le',str(decoded)],check=True)
def read(p):
    with wave.open(str(p),'rb') as w:return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
expected=read(ROOT/'public'/m['audio']);actual=read(decoded);reports=[]
for s in m['segments']:
    start=round((s['startFrame']/30+.25)*48000);n=round(min(1.,s['speechDurationSeconds']-.3)*48000);pad=4800
    x=expected[start:start+n];y=actual[start-pad:start+n+pad];x=x-x.mean();y=y-y.mean()
    size=1<<(len(x)+len(y)-2).bit_length();conv=np.fft.irfft(np.fft.rfft(y,size)*np.fft.rfft(x[::-1],size),size)
    index=int(np.argmax(conv[n-1:len(y)]));lag=index-pad;match=y[index:index+n]
    corr=float(np.dot(x,match)/(np.linalg.norm(x)*np.linalg.norm(match)))
    assert abs(lag)<=1600 and corr>.9,'Audio synchronization failed'
    reports.append(dict(segment=s['id'],lagMilliseconds=lag/48,correlation=corr))
visual=json.loads((OUT/'visual-review.json').read_text(encoding='utf8'))
for field in ['khmerShaping','safeAreas','captionReadability','diagramVisibility','originalIdentityPreserved']:
    assert visual[field] is True,'Visual review pending: '+field
if m['avatar'].get('poseSheet'):assert sha(ROOT/'public'/m['avatar']['poseSheet'])==m['avatar']['poseSheetHash']
report=dict(composition='AnimatedPresenterDemo',durationSeconds=m['durationInFrames']/30,avatarMode=m['avatar']['mode'],preservedFileCount=len(preserved),preservedFilesVerified=True,scriptVerified=True,measuredPhraseTiming=True,audioSync=reports,visualReview=visual,lipSyncRequired=False,facialExpressionGeneration='Six reference-based generated key poses; discrete pose changes with deterministic motion',humanGestureAnatomy='Visually inspected generated key poses; not a continuously synthesized body-motion video',secondPhotoAvailable=(ROOT/'public/images/WIN_20250510_15_22_47_Pro.jpg').exists(),media=info)
(OUT/'validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print(json.dumps({k:v for k,v in report.items() if k!='media'},ensure_ascii=False,indent=2))
