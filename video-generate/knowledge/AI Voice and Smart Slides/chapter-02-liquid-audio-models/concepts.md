# AI Voice and Smart Slides · Chapter 2 · Liquid AI audio models and fine-tuning · concepts

Page rule: n/a. "Where" = section of `extracted/big-data-engineer-key-note.txt` + primary URL (see `research.md`).

## LFM2-Audio-1.5B
- **Simple explanation:** Liquid AI's end-to-end audio model for live voice chat, ASR and TTS: about 1.5B parameters (1.2B language model). "Liquid Audio LMF2" in the original task list means this model.
- **Why it matters:** small enough for one consumer GPU, open weights.
- **Where:** note §0, §2.1 · LFM2-Audio-1.5B model card.
- **Good visual for video:** model card image + size badge.

## Parts of LFM2-Audio
- **Simple explanation:** FastConformer encoder (115M, from NVIDIA canary-180m-flash) → LFM2 backbone (convolution + attention) → RQ-transformer writes Mimi tokens (8 codebooks) → 24 kHz audio. Context 32,768 tokens; text vocab 65,536; audio vocab 2049 x 8.
- **Why it matters:** reuses proven parts (NeMo encoder, Kyutai Mimi) around a small fast backbone.
- **Where:** note §2.1.
- **Good visual for video:** left-to-right parts pipeline.

## Interleaved vs sequential generation
- **Simple explanation:** interleaved = text and audio tokens alternate in a fixed pattern (fastest first audio, for chat); sequential = the model decides when to switch (for ASR, TTS). A 1-value step is text, an 8-value step is one audio frame.
- **Why it matters:** the same model does three jobs.
- **Where:** note §2.2 · GitHub README.
- **Good visual for video:** two token strips, colours for text vs audio.

## Running the model
- **Simple explanation:** `pip install liquid-audio`; demo `liquid-audio-demo` at localhost:7860; system prompts "Perform ASR." / "Perform TTS. Use the US male voice."
- **Why it matters:** a PoC can start in minutes.
- **Where:** note §2.6.
- **Good visual for video:** code card.

## LFM2.5-Audio-1.5B
- **Simple explanation:** newer base (LFM2.5-1.2B), fast detokenizer, stronger ASR, better voices; GGUF for CPU; Japanese variant.
- **Why it matters:** recommended over LFM2 for a PoC.
- **Where:** note §2.3 · LFM2.5 card.
- **Good visual for video:** "v2 → v2.5" upgrade arrow.

## LFM3-Audio-2B
- **Simple explanation:** 2B, LiquidCodec (12 tokens per 80 ms), first token as low as 50 ms, ASR in 18 languages/locales (no Khmer), voice chat English only; not for complex multi-step reasoning.
- **Why it matters:** the current best in the family; still no Khmer.
- **Where:** note §2.4 · LFM3-Audio-2B card.
- **Good visual for video:** language list map.

## Benchmarks (and why numbers differ between cards)
- **Simple explanation:** VoiceBench: LFM2 56.78 on its own card but 52.77 on the LFM2.5 card (different test sets); LFM2.5 54.92; LFM3 73.13 (its card, LFM2.5 = 55.17). WER: LFM2 7.24 (5 sets) vs 9.38 (8 sets).
- **Why it matters:** always say which card a number comes from.
- **Where:** note §2.5.
- **Good visual for video:** grouped bar chart with a source label on each bar group.

## Fine-tuning data format
- **Simple explanation:** each example is a list of chat messages made of TextSegment, AudioSegment or InterleavedSegment; the Jenny TTS example uses system "Perform TTS. Use the Irish female voice.", user = transcript, assistant = audio.
- **Why it matters:** this is how we would package our own data.
- **Where:** note §2.7 · preprocess_jenny_tts.py.
- **Good visual for video:** three chat bubbles (system / user / assistant with waveform).

## The official trainer
- **Simple explanation:** train.py defaults: context 256, batch 64, 5000 steps, warmup 250, lr 1e-4; full fine-tune of all weights (no LoRA), AdamW, warmup then cosine, bf16, multi-GPU.
- **Why it matters:** shows the cost: full fine-tune means more GPU memory than LoRA.
- **Where:** note §2.7 · train.py, trainer.py.
- **Good visual for video:** code card of the defaults.

## A real community fine-tune
- **Simple explanation:** 3,000 synthetic examples, 2x RTX 4090, ~21 minutes, ~97 % correct on 5 tool-behaviour classes (community card; English and synthetic audio only).
- **Why it matters:** evidence that a small fine-tune is practical for a PoC.
- **Where:** note §2.8 · matbee card.
- **Good visual for video:** three stat tiles.

## Fine-tuning options compared
- **Simple explanation:** prompting first; full fine-tune with the official trainer; LoRA would need custom code; LFM3 via Transformers notebooks; a new language like Khmer needs far more data.
- **Why it matters:** choose the cheapest option that works.
- **Where:** note §2.9 (DESIGN).
- **Good visual for video:** cost ladder.
