"""Repair posting cuts from the preserved rendered master with frame-grid-preserving seeks and exact output frame counts."""
from pathlib import Path
import subprocess,json
p=Path('out/statistics-complete-series');parts=json.loads((p/'parts.json').read_text(encoding='utf8'));ff='node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
for c in parts:
 start=c['startFrame']/30;frames=c['durationInFrames']
 # A 1 ms preroll stays within the preceding 30-fps gap, preventing rounded
 # fractional seeks from discarding the requested first frame. Encoder PTS
 # quantization resets that subframe residue to zero; cap the frame count.
 subprocess.run([ff,'-v','error','-y','-ss',str(max(0,start-.001)),'-i',str(p/'video-only.mp4'),'-ss',str(start),'-i',str(p/'final-mix.wav'),'-t',str(frames/30),'-map','0:v:0','-map','1:a:0','-vf','scale=in_range=auto:out_range=tv,format=yuv420p','-frames:v',str(frames),'-c:v','libx264','-crf','18','-preset','fast','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart',str(p/(c['slug']+'-final.mp4'))],check=True)
 print('Frame-accurate cut:',c['label'],flush=True)
