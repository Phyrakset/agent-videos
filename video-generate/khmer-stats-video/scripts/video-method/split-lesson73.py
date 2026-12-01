"""Create two semantic posting clips from original picture and mastered PCM."""
import json
import os
from pathlib import Path
import subprocess
import wave
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'build/clip-font-deps'))
from fontTools.ttLib import TTFont
from _tools import ffmpeg, ffprobe

ROOT=Path(__file__).resolve().parents[2]
os.chdir(ROOT)
fontdir=ROOT/'build/clip-fonts'
fontdir.mkdir(parents=True,exist_ok=True)
font=TTFont(ROOT/'public/fonts/inter-latin-800-normal.woff2')
font.flavor=None
font.save(fontdir/'inter-800.ttf')
fontconfig=fontdir/'fonts.conf'
fontconfig.write_text(f'<fontconfig><dir>{fontdir.as_posix()}</dir><cachedir>{(fontdir/"cache").as_posix()}</cachedir></fontconfig>',encoding='utf-8')
render_env=dict(os.environ,FONTCONFIG_FILE=str(fontconfig))
slug='lesson-7-3-organizing-data-into-training-batches'
out=ROOT/'out'/slug
tl=json.loads((ROOT/'src/videos'/slug/'timeline.json').read_text(encoding='utf-8'))
cut=next(i['startFrame'] for i in tl['items'] if i['id']=='l07')
mix=out/'mix-mastered.wav'
if not mix.exists(): mix=out/'mix.wav'
def stamp(frame):
    ms=round(frame/30*1000)
    return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
receipts=[]
for number,start,end,title in [(1,0,cut,'Tokenizing, padding and next-token targets'),
                              (2,cut,tl['durationInFrames'],'Masking padding and calculating loss')]:
    stem=f'{slug}-part-{number:02d}'
    target=out/f'{stem}.mp4'
    if target.exists(): raise FileExistsError(target)
    pending=out/f'{stem}.pending.mp4'
    vf=(f'trim=start_frame={start}:end_frame={end},setpts=N/(30*TB),'
        f"drawtext=fontfile=build/clip-fonts/inter-800.ttf:text='LESSON 7.3 | PART {number} OF 2':x=64:y=50:fontsize=28:fontcolor=white,"
        'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p')
    af=f'atrim=start_sample={start*1600}:end_sample={end*1600},asetpts=PTS-STARTPTS'
    subprocess.run([ffmpeg(),'-y','-v','error','-r','30','-i',str(out/'video-only.mp4'),'-i',str(mix),
        '-map','0:v','-map','1:a','-vf',vf,'-af',af,'-r','30','-fps_mode','cfr',
        '-c:v','libx264','-threads','2','-preset','fast','-crf','18','-color_range','tv','-colorspace','bt709',
        '-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ar','48000',
        '-movflags','+faststart',str(pending)],check=True,env=render_env)
    items=[dict(i,startFrame=i['startFrame']-start) for i in tl['items'] if start<=i['startFrame']<end]
    clip=dict(tl,id=stem,durationInFrames=end-start,items=items,part=number,title=title,masterStartFrame=start)
    (out/f'{stem}-timeline.json').write_text(json.dumps(clip,ensure_ascii=False,indent=2),encoding='utf-8')
    speech=[i for i in items if i['kind']=='say']
    (out/f'{stem}.srt').write_text('\n'.join(f"{n}\n{stamp(i['startFrame'])} --> {stamp(i['startFrame']+i['speechFrames'])}\n{i['text']}\n" for n,i in enumerate(speech,1)),encoding='utf-8')
    with wave.open(str(ROOT/'public/audio'/slug/'narration.wav')) as source:
        source.setpos(start*1600)
        with wave.open(str(out/f'{stem}-narration.wav'),'wb') as dest:
            dest.setparams(source.getparams()); dest.writeframes(source.readframes((end-start)*1600))
    cues=json.loads((ROOT/'src/videos'/slug/'sfx-cues.json').read_text())
    cues['cues']=[dict(c,frame=c['frame']-start) for c in cues['cues'] if start<=c['frame']<end]
    (out/f'{stem}-sfx-cues.json').write_text(json.dumps(cues,indent=2),encoding='utf-8')
    probe=json.loads(subprocess.check_output([ffprobe(),'-v','error','-count_frames','-show_streams','-of','json',str(pending)]))
    video=next(s for s in probe['streams'] if s['codec_type']=='video')
    assert int(video['nb_read_frames'])==end-start
    pending.replace(target)
    receipts.append(dict(file=target.name,title=title,frames=end-start,seconds=(end-start)/30,startFrame=start))
(out/'posting-clips.json').write_text(json.dumps(receipts,indent=2),encoding='utf-8')
(out/'VIEWING-ORDER.md').write_text(f"# Lesson 7.3 viewing order\n\nThe complete lesson is the `-final.mp4` file ({tl['durationInFrames']/30:.2f} seconds). Optional posting clips preserve every frame in order, with a cut between complete narration phrases.\n\n"+ '\n'.join(f"{i+1}. [{r['title']}]({r['file']}) — {r['seconds']:.2f} seconds." for i,r in enumerate(receipts))+'\n\nEach clip has matching SRT, timeline and voice reference files. Audio is encoded once from lossless mastered PCM.\n',encoding='utf-8')
print(json.dumps(receipts,indent=2))
