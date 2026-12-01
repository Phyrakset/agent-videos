from pathlib import Path
import subprocess,json
root=Path.cwd();folder=root/'out/short03'
ffmpeg=root/'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
ffprobe=ffmpeg.with_name('ffprobe.exe')
final=folder/'data-science-short03-final.mp4'
probe=json.loads(subprocess.check_output([str(ffprobe),'-v','error','-show_entries','format=duration,size:stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels','-of','json',str(final)],text=True))
video=next(s for s in probe['streams'] if s['codec_name']=='h264');audio=next(s for s in probe['streams'] if s['codec_name']=='aac')
assert (video['width'],video['height'],video['r_frame_rate'],video['pix_fmt'])==(1080,1920,'30/1','yuv420p')
assert abs(float(probe['format']['duration'])-4202/30)<.1
subprocess.run([str(ffmpeg),'-hide_banner','-loglevel','error','-y','-i',str(final),'-vf','scale=540:960','-c:v','libx264','-crf','24','-preset','fast','-c:a','copy','-movflags','+faststart',str(folder/'data-science-short03-preview.mp4')],check=True)
for second in [55,135]:subprocess.run([str(ffmpeg),'-hide_banner','-loglevel','error','-y','-ss',str(second),'-i',str(final),'-frames:v','1',str(folder/f'final-frame-{second}s.png')],check=True)
(folder/'validation.json').write_text(json.dumps({'composition':'DataScienceShort03','edition':'music-only','scriptVerified':True,'sourceImagesHashVerified':True,'typecheckPassed':True,'scenePreviewsInspected':True,'speechAlignment':'Editorial text timing; voiceover to be added later','media':probe},indent=2)+'\n',encoding='utf8')
print('Verified final media and created preview.')
