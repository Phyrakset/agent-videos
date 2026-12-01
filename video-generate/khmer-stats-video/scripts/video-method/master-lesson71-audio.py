"""Master the in-progress 7.1 mix if needed; mux from original video and PCM once."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import wave
from _tools import ffmpeg

ROOT = Path(__file__).resolve().parents[2]
os.chdir(ROOT)
parser = argparse.ArgumentParser()
parser.add_argument('--lesson', default='lesson-7-1-introduction-to-instruction-fine-tuning')
slug = parser.parse_args().lesson
if not re.fullmatch(r'lesson-[0-9]+-[0-9]+-[a-z0-9-]+', slug):
    raise ValueError('Invalid lesson slug')
out = ROOT / 'out' / slug
mix = out / 'mix.wav'
exe = ffmpeg()
def run(args):
    subprocess.run([exe, '-y', '-v', 'error', *map(str, args)], check=True)
meter = subprocess.run([exe, '-hide_banner', '-nostats', '-i', str(mix), '-af',
                        'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True, check=True)
measure = json.loads(re.search(r'\{\s*"input_i".*?\}', meter.stderr, re.S).group())
integrated, peak = float(measure['input_i']), float(measure['input_tp'])
if -20 <= integrated <= -13 and peak <= -1:
    print('Complete mix already meets loudness/peak targets; no remux needed')
    raise SystemExit(0)
gain = round(-18.5 - integrated, 3)
mastered = out / 'mix-mastered.wav'
audio_filter = f'volume={gain}dB,alimiter=limit=0.794328:attack=5:release=50:level=false:latency=true'
run(['-i', mix, '-af', audio_filter, '-c:a', 'pcm_s16le', '-ar', '48000', mastered])
with wave.open(str(mix)) as before, wave.open(str(mastered)) as after:
    assert before.getnframes() == after.getnframes(), 'Mastering changed duration'
    assert before.getframerate() == after.getframerate() == 48000
final = out / f'{slug}-final.mp4'
preview = out / f'{slug}-preview.mp4'
def video_hash(file):
    return subprocess.check_output([exe,'-v','error','-i',str(file),'-map','0:v','-c','copy','-f','hash','-hash','sha256','-'],text=True).strip()
before_hashes={p.name:video_hash(p) for p in (final,preview)}
pending=out/f'{slug}-final.pending.mp4'
run(['-i',final,'-i',mastered,'-map','0:v','-map','1:a','-c:v','copy',
     '-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',pending])
assert video_hash(pending)==before_hashes[final.name]
pending.replace(final)
pending=out/f'{slug}-preview.pending.mp4'
run(['-i',preview,'-i',final,'-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',pending])
assert video_hash(pending)==before_hashes[preview.name]
pending.replace(preview)
(out/'audio-mastering.json').write_text(json.dumps(dict(inputIntegratedLufs=integrated,inputTruePeakDbtp=peak,
    gainDb=gain,filter=audio_filter,source='original lossless mix.wav',audioEncoding='one AAC generation from mastered PCM',
    tempoChanged=False,videoStreamHashesUnchanged=before_hashes,validation='Run audio_qa.py and export-lesson.ps1 -VerifyExisting after this step'),indent=2),encoding='utf-8')
print('Mastered and remuxed; final QA required')
