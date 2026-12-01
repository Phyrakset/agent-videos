"""Lesson 2.2: crop the LFM2.5-Audio-1.5B and LFM3-Audio-2B model-card captures (2160 px wide) to the evidence."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-2-2-lfm-audio-generations')
CROPS = {
    'lfm25-intro.png': ('lfm25-card.png', (54, 1290, 1053, 1530)),      # updated model: custom detokenizer, GGUF, better ASR + TTS
    'lfm25-voicebench.png': ('lfm25-card.png', (54, 9660, 1030, 10840)),  # VoiceBench table (LFM2.5 vs LFM2 vs Moshi …)
    'lfm25-asr.png': ('lfm25-card.png', (54, 10930, 1030, 11870)),      # ASR WER table
    'lfm3-intro.png': ('lfm3-card.png', (86, 1130, 1030, 1975)),        # LFM3-Audio-2B bullets: voice chat English only, 18 languages
    'lfm3-limits.png': ('lfm3-card.png', (86, 3290, 1030, 3890)),       # speech languages + "not recommended for agentic coding …"
    'lfm3-bench.png': ('lfm3-card.png', (81, 8520, 1030, 9750)),        # benchmark table
    'lfm3-streaming.png': ('lfm3-card.png', (81, 10030, 1030, 10505)),  # time to first token as low as 50 ms; LiquidCodec 87x real time
    'lfm3-codec.png': ('lfm3-card.png', (81, 11000, 1030, 11610)),      # causal encoder + LiquidCodec 12 tokens per 80 ms
}
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
# l11: header row + VoiceBench row of the LFM3 benchmark table, stitched into one readable strip
src = Image.open(D / 'lfm3-card.png')
parts = [src.crop((81, 8830, 1030, 8975)), src.crop((81, 9495, 1030, 9565))]
strip = Image.new('RGB', (949, sum(p.height for p in parts)), 'white'); y = 0
for p in parts:
    strip.paste(p, (0, y)); y += p.height
strip.save(D / 'lfm3-voicebench-row.png'); print('lfm3-voicebench-row.png', strip.size)
