"""Lesson 4.2: crop the Silent Egress paragraph captures to the sentences the narration uses (readable at the used size)."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-4-2-ssrf-ai-chatbot')
CROPS = {  # out name: (source, (x0, y0, x1, y1))
    'se-mediated-crop.png': ('se-mediated.png', (0, 0, 1410, 430)),      # "confused deputy and LLM-mediated SSRF ... architectural trust assumptions"
    'se-flattening-crop.png': ('se-flattening.png', (0, 0, 1410, 418)),  # "context flattening ... weakening the intended privilege separation"
    'se-single-crop.png': ('se-single.png', (0, 0, 1410, 408)),          # "focus on a single model (qwen2.5:7b) and HTTP-based egress"
}
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
