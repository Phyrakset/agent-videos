"""Lesson 1.3: crop the full-page captures to the passage each line talks about (readable at the used size)."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-1-3-moshi-training-stages')
S = 1.35  # captures are 2160x2700; boxes below are in 1600x2000 preview coordinates
CROPS = {  # out name: (source, (x0, y0, x1, y1))
    'moshi-audio-data-crop.png': ('moshi-audio-data.png', (170, 90, 1430, 590)),   # §4.2 heading + 7 million hours paragraph
    'moshi-pretrain-crop.png': ('moshi-stages.png', (170, 440, 1430, 880)),        # §4.4 Moshi pre-training (half text-only)
    'moshi-tools-crop.png': ('moshi-stages.png', (170, 90, 1430, 400)),            # §4.4 heading + AdamW / H100 / FSDP
    'moshiko-card-crop.png': ('moshiko-card.png', (50, 860, 770, 1420)),           # model description: parallel streams
    'fisher-ldc-crop.png': ('fisher-ldc.png', (330, 1165, 1540, 1420)),            # introduction: 984 h, ~1,960 hours
}
for out, (src, box) in CROPS.items():
    im = Image.open(D / src)
    c = im.crop(tuple(round(v * S) for v in box))
    c.save(D / out); print(out, c.size)
