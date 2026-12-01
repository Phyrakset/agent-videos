"""Lesson 6.5: crop the Microsoft Khmer OpenType passage to the dotted-circle sentence."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-6-5-khmer-slides-render')
CROPS = {'ms-dotted-crop.png': ('ms-dotted.png', (0, 0, 1584, 400))}  # "... a new cluster ... dotted circle as the base glyph."
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
