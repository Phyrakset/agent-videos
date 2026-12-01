# [AI Voice and Smart Slides] Lesson 2.1 · Inside LFM2-Audio · sources

Captured and read 2026-11-24; every fact below is visible in the on-screen crops.

| Fact | Source |
|---|---|
| Liquid AI's first end-to-end audio foundation model; low latency, real-time conversation; 1.5 billion parameters; pretrained LFM2 backbone; FastConformer audio encoder for continuous audio inputs; RQ-transformer generating discrete Mimi tokens; two generation routines | LFM2-Audio-1.5B model card, https://huggingface.co/LiquidAI/LFM2-Audio-1.5B (card-intro.png) |
| LM 1.2B; FastConformer 115M (canary-180m-flash); hybrid conv+attention; Mimi 8 codebooks; context 32,768; vocab 65,536 text / 2049*8 audio; bfloat16; LFM Open License v1.0; Supported languages: English | same, Model details (card-details.png) |
| pip install liquid-audio; liquid-audio-demo; port 7860, http://localhost:7860/ | same, How to run (card-run.png) |
| two generation modes interleaved / sequential; interleaved minimizes time to first audio; sequential: model switches via special tokens, for ASR / TTS | liquid-audio README, https://github.com/Liquid4All/liquid-audio (repo-modes.png) |
| text tokens = tensors with 1 entry; audio tokens = 8 entries (8 Mimi codebooks); processor: waveforms → log-mel features | README Usage (repo-usage.png) |
| "Perform ASR."; four TTS voices (US/UK male/female) | README ASR / TTS (repo-tts.png) |
| 24 kHz output | README example code (torchaudio.save … 24_000) |
| licences: LFM Open License v1.0; encoder code Apache 2.0 (NVIDIA NeMo), canary-180m-flash CC-BY 4.0, Kyutai Mimi MIT | model card License section |
| Moshi > 7B parameters (hook) | Moshi paper: Helium 7B backbone; kyutai/moshiko card "8B params" |

No latency number is published on the card (checked 2026-11-23 and 2026-11-24) – the lesson says so.

## Media credits

| File | Item | Credit | URL |
|---|---|---|---|
| card-intro.png, card-details.png, card-run.png | l04, l09, l13 | huggingface.co/LiquidAI/LFM2-Audio-1.5B · Liquid AI | https://huggingface.co/LiquidAI/LFM2-Audio-1.5B |
| repo-usage.png, repo-modes.png, repo-tts.png | l10, l11, l14 | github.com/Liquid4All/liquid-audio · Liquid AI | https://github.com/Liquid4All/liquid-audio |

Short cited views of official public documentation (source-only on-screen credit).
