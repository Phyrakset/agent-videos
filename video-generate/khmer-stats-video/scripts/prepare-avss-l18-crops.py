"""Lesson 6.2: crop long captures to the lines the narration uses."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-6-2-khmer-speech-recognition')
CROPS = {
    'hf-whisper-args-crop.png': ('hf-whisper-args.png', (0, 170, 1600, 690)),   # training_args … lr 1e-5, warmup 500, max_steps 5000
    'tha-fleurs-crop.png': ('tha-fleurs.png', (0, 0, 1163, 545)),              # header + FLEURS Khmer + khm-asr-open rows
    'gcp-km-crop.png': ('gcp-km.png', (0, 0, 1450, 171)),                       # asia-southeast1 · Khmer (Cambodia) · km-KH · chirp
}
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
