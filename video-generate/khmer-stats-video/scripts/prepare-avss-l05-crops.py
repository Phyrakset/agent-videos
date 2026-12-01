"""Lesson 2.1: crop the full-page captures of the LFM2-Audio-1.5B model card and the liquid-audio README."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-2-1-lfm2-audio-parts')
CROPS = {  # out: (source, (x0, y0, x1, y1) in real pixels of the 2160-wide capture)
    'card-intro.png': ('lfm2-card.png', (54, 1215, 1053, 1470)),        # paragraph 1: end-to-end, low latency, 1.5 billion        # what LFM2-Audio is: FastConformer, RQ-transformer, Mimi tokens, two routines
    'card-details.png': ('lfm2-card.png', (54, 2835, 960, 3395)),       # tokenizer, context, vocab, precision, license, languages       # model details table + Supported languages: English
    'card-run.png': ('lfm2-card.png', (54, 3600, 1060, 3790)),          # pip install liquid-audio block          # pip install liquid-audio, liquid-audio-demo, localhost:7860
    'repo-modes.png': ('liquid-audio-repo.png', (100, 2120, 1440, 2470)),  # two generation modes paragraph
    'repo-usage.png': ('liquid-audio-repo.png', (100, 4010, 1440, 4550)),  # text tokens 1 entry, audio tokens 8 entries (Mimi)
    'repo-tts.png': ('liquid-audio-repo.png', (100, 10260, 1420, 10700)),  # TTS: four predefined voices
}
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
