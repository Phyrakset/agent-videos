# AI Voice and Smart Slides · Chapter 1 · Speech-to-speech models · concepts

Page rule: n/a. "Where" = section of `extracted/big-data-engineer-key-note.txt` + primary URL (see `research.md`).

## Speech-to-speech (S2S) model
- **Simple explanation:** a model that takes spoken audio in and gives spoken audio out.
- **Why it matters:** voice assistants that answer quickly and naturally, keeping tone and emotion.
- **Where:** note §0 · quote: "spoken audio in, spoken audio out."
- **Good visual for video:** microphone → box → speaker icon.

## Cascaded pipeline (ASR → LLM → TTS)
- **Simple explanation:** three separate models: speech to text, text answer, text back to speech.
- **Why it matters:** easy to swap parts and uses big text LLM knowledge, but slow, errors pile up and tone is lost. In the SLM paper a cascade dropped BLEU from 38 to 32 because of ASR errors.
- **Where:** note §1.1 · SLM arXiv 2310.00230 (SEARCH-ONLY) · quote: "Errors pile up: an ASR mistake is passed to the LLM and the TTS."
- **Good visual for video:** three translators passing a note; a red mistake travelling down the chain.

## End-to-end S2S and hybrids
- **Simple explanation:** one model reads audio tokens and writes audio tokens. Hybrids (KAME) add a back-end text LLM that streams guidance.
- **Why it matters:** lower latency, natural prosody, handles interruptions; harder to train, needs lots of audio.
- **Where:** note §1.1 · KAME arXiv 2510.02327 (SEARCH-ONLY).
- **Good visual for video:** one box vs three boxes, latency bars.

## Audio codec / tokenizer, RVQ and codebooks
- **Simple explanation:** the codec cuts sound into 80 ms frames and describes each frame with 8 small codes; codebook 1 is a rough sketch, each next one adds missing detail (RVQ).
- **Why it matters:** language models work on tokens, so sound must become tokens.
- **Where:** note §0, §1.2a · Moshi paper §3.3 · quote: "8 quantizers (codebooks), each with 2048 entries; bitrate 1.1 kbps."
- **Good visual for video:** waveform → 8 stacked rows of numbers; sketch → detailed drawing.

## Mimi codec (semantic + acoustic tokens)
- **Simple explanation:** Kyutai's codec at 24 kHz, 12.5 frames/s; token 1 is trained to match WavLM (meaning), 7 more carry sound detail ("split RVQ"); trained with adversarial losses only.
- **Why it matters:** one token carries meaning, the rest carry the voice; listening score MUSHRA 81.0 vs 58.8 for the classic loss.
- **Where:** note §1.2a · Moshi paper §3.3, Table 4. Mimi data hours are NOT stated in the paper (7M h is Moshi's audio pre-training).
- **Good visual for video:** one gold "meaning" row above seven grey "sound" rows.

## Helium text backbone
- **Simple explanation:** Moshi's 7B text LLM, trained on 2.1T tokens (12.5 % curated sites, 87.5 % filtered CommonCrawl).
- **Why it matters:** gives the talking model its knowledge and language.
- **Where:** note §1.2b · Moshi paper §3.2, §4.4.
- **Good visual for video:** data-mix pie chart.

## Moshi training stages
- **Simple explanation:** text pretraining → 7M hours unlabeled audio (Whisper transcripts) → simulated two speakers (diarization) → 2000 h Fisher phone calls → 20k+ h synthetic dialogues with augmentation.
- **Why it matters:** shows the general S2S recipe: start from text, learn sound, learn conversation, learn instructions.
- **Where:** note §1.2f, §1.3 · Moshi paper Table 1.
- **Good visual for video:** staircase with hours on each step.

## RQ-Transformer (temporal + depth)
- **Simple explanation:** a big Temporal Transformer moves through time (one step per 80 ms); a small Depth Transformer (6 layers) predicts the 8 codebooks inside each step.
- **Why it matters:** perplexity 36.8 vs 135.4 with independent heads.
- **Where:** note §1.2c · Moshi paper §3.4.1, Table 3.
- **Good visual for video:** grid: time to the right, codebooks downwards.

## Inner Monologue and acoustic delay
- **Simple explanation:** Moshi first writes the text of what it will say (time-aligned, ~65 % padding tokens), then the audio; acoustic codebooks are shifted 1–2 frames later.
- **Why it matters:** better facts and language; changing the text delay turns the model into streaming ASR or TTS.
- **Where:** note §1.2d–e · Moshi paper §3.4.2–3.4.4.
- **Good visual for video:** text row slightly ahead of the audio rows.

## Latency and limits
- **Simple explanation:** "theoretical latency of 160 ms, 200 ms in practice" (80 ms frame + 80 ms delay). Quality drops below 6-bit quantization (MMLU 49.7 → 39.8); watermarks removed by Mimi re-encoding; safety score 83.05 vs GPT-4 99.18.
- **Why it matters:** sets realistic expectations.
- **Where:** note §1.2g–h · Moshi paper abstract, §5.8, §6.
- **Good visual for video:** 80 + 80 = 160 ms timeline; small bar chart.

## Data needed in practice
- **Simple explanation:** training from scratch needs millions of hours and GPU clusters; fine-tuning a small existing model needs a few thousand examples.
- **Why it matters:** decides what our team can do.
- **Where:** note §1.4 (DESIGN view, based on Moshi + community fine-tune).
- **Good visual for video:** mountain vs small hill.
