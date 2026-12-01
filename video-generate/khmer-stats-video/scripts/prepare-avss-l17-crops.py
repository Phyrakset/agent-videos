"""Lesson 6.1: crop the reused Moshi §4.2 capture to its first paragraph ("the majority of which contains English speech")."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-6-1-why-ai-english-better-than-khmer')
CROPS = {'moshi-english.png': ('moshi-audio-data-crop.png', (0, 0, 1701, 382))}
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
