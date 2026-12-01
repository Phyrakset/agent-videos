"""Lesson 1.4: crop the arXiv captures (2160x2700) to the figure / passage each line talks about."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-1-4-moshi-inner-monologue')
S = 4  # boxes below are in 540x675 thumbnail coordinates
CROPS = {
    'rq-transformer-fig3.png': ('moshi-arch.png', (55, 222, 485, 532)),        # Figure 3 + caption (RQ-Transformer)
    'latency-ablation.png': ('moshi-latency.png', (55, 335, 530, 475)),        # §5.3 additional ablations: 80 ms + 80 ms, Inner Monologue
    'latency-discussion.png': ('moshi-latency.png', (55, 520, 530, 607)),      # §5.3 discussion: theoretical latency of 160ms
    'quant-moshi.png': ('moshi-quant.png', (55, 330, 530, 468)),               # §5.8 results: Helium vs Moshi, 5 to 10 points of MMLU
    'watermark-table15.png': ('moshi-watermark.png', (55, 490, 485, 602)),     # Table 15 Audioseal detection scores
}
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(tuple(v * S for v in box))
    c.save(D / out); print(out, c.size)
