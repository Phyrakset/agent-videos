"""Lesson 6.3: crop the corpus paragraph (narrow viewport) to its first sentences: Khmer corpus provided by IDRI, Cambodia."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-6-3-khmer-text-to-speech')
CROPS = {'lora-idri-crop.png': ('lora-idri.png', (0, 0, 1464, 400)),
         'lora-mos-crop.png': ('lora-mos.png', (0, 0, 1323, 405))}  # Khmer: MOS 3.85 -> 4.23, +0.38, p < 0.001
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
