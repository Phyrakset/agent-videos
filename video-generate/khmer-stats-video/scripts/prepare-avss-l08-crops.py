"""Lesson 3.1: crop the python-pptx docs captures (intro, feature list, Hello World)."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-3-1-ai-chatbot-makes-slides')
CROPS = {
    'pptx-intro.png': ('pptx-docs.png', (540, 210, 2130, 560)),        # what python-pptx is; JSON payload; no PowerPoint needed
    'pptx-features.png': ('pptx-docs.png', (540, 1460, 2130, 2100)),   # Feature Support list
    'pptx-hello.png': ('pptx-quickstart.png', (540, 560, 2080, 1640)), # Hello World example (slide + code)
}
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
