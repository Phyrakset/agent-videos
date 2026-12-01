"""Verify narrated media, derive review/Shorts copies, and preserve exact cue timing."""
from pathlib import Path
import subprocess,json,wave,math,hashlib
root=Path.cwd();out=root/'out/short03presenter';manifest=json.loads((root/'src/short03voiced/narration.json').read_text(encoding='utf8'))
ffmpeg=root/'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';ffprobe=ffmpeg.with_name('ffprobe.exe')
frames=0;global_cues=[];starts={}
for s in manifest['segments']:
    starts[s['id']]=frames
    assert ' '.join(c['text'] for c in s['cues']).split()==s['text'].split()
    for i,c in enumerate(s['cues'],1):
        chunk=root/f"public/audio/short03voiced/chunks/{s['id']}-{i:02}.wav"
        with wave.open(str(chunk),'rb') as w:duration=w.getnframes()/w.getframerate()
        assert abs(c['end']-c['start']-duration)<1e-6
        global_cues.append(dict(start=frames/30+c['start'],end=frames/30+c['end'],text=c['text']))
    with wave.open(str(root/'public'/s['audio']),'rb') as w:assert abs(w.getnframes()/w.getframerate()-s['durationSeconds'])<1e-6
    frames+=math.ceil(s['durationSeconds']*30)
frames+=math.ceil(manifest['tailSeconds']*30)
with wave.open(str(out/'narration.wav'),'rb') as w:assert abs(w.getnframes()/w.getframerate()-frames/30)<1e-6
final=out/'data-science-short03-presenter-final.mp4'
media=json.loads(subprocess.check_output([str(ffprobe),'-v','error','-show_entries','format=duration,size:stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels,duration,nb_frames','-of','json',str(final)],text=True))
v=next(s for s in media['streams'] if s['codec_name']=='h264');a=next(s for s in media['streams'] if s['codec_name']=='aac')
assert (v['width'],v['height'],v['r_frame_rate'],v['pix_fmt'])==(1080,1920,'30/1','yuv420p')
assert abs(float(media['format']['duration'])-frames/30)<.1
subprocess.run([str(ffmpeg),'-hide_banner','-loglevel','error','-y','-i',str(final),'-vf','scale=540:960','-c:v','libx264','-crf','24','-preset','fast','-c:a','copy','-movflags','+faststart',str(out/'data-science-short03-presenter-preview.mp4')],check=True)
clips=[]
def stamp(t):
    ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
if frames/30>180:
    cut=starts['s12']
    for i,(begin,end) in enumerate([(0,cut),(cut,frames)],1):
        assert (end-begin)/30<=180,'Choose more parts for Shorts'
        target=out/f'data-science-kh-part-{i:02}.mp4'
        subprocess.run([str(ffmpeg),'-hide_banner','-loglevel','error','-y','-ss',str(begin/30),'-i',str(final),'-t',str((end-begin)/30),'-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart',str(target)],check=True)
        cs=[c for c in global_cues if c['start']>=begin/30-1e-5 and c['end']<=end/30+1e-5]
        (out/f'data-science-kh-part-{i:02}.srt').write_text('\n'.join(f"{j+1}\n{stamp(c['start']-begin/30)} --> {stamp(c['end']-begin/30)}\n{c['text']}\n" for j,c in enumerate(cs)),encoding='utf8')
        clips.append(dict(file=target.name,startFrame=begin,durationSeconds=(end-begin)/30))
for second in [min(55,frames/30-3),max(0,frames/30-3)]:
    subprocess.run([str(ffmpeg),'-hide_banner','-loglevel','error','-y','-ss',str(second),'-i',str(final),'-frames:v','1',str(out/f'final-frame-{round(second)}s.png')],check=True)
raw=[json.loads(p.read_text(encoding='utf8')) for p in (root/'public/audio/short03voiced/chunks').glob('*.json')]
profile=json.loads((root/'src/short03voiced/voice-model.json').read_text(encoding='utf8'))
report={'composition':'DataScienceShort03Presenter','durationInFrames':frames,'durationSeconds':frames/30,'voiceSampleApprovedByUser':profile['sampleReview']['approved'],'pronunciationReviewScope':profile['sampleReview']['scope'],'synchronization':'Each subtitle cue checked against the exact duration of its synthesized phrase WAV; scenes follow measured segment duration.','speechTimeStretching':False,'phraseCount':len(raw),'clippedRawPhrases':[r['id'] for r in raw if r['clippedSamples']],'quietRawPhrases':[r['id'] for r in raw if r['rmsDBFS']<-45],'shortsParts':clips,'media':media}
report.update(presenterMode='approved generated key poses',lipSyncRequired=False,presenterBackgroundCard=False,visualReview=json.loads((out/'visual-review.json').read_text(encoding='utf8')),sourceNarrationUnchanged=hashlib.sha256((out/'narration.wav').read_bytes()).hexdigest()==hashlib.sha256((root/'out/short03voiced/narration.wav').read_bytes()).hexdigest())
(out/'validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print(json.dumps({'durationSeconds':frames/30,'clips':clips,'final':str(final)},indent=2),flush=True)
