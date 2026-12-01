# [AI Voice and Smart Slides] Lesson 2.2 · LFM2 to LFM3 Audio: What Improved · sources

| Fact | Source (card shown on screen) |
|---|---|
| LFM2.5: custom LFM-based detokenizer, llama.cpp GGUFs for CPU, better ASR and TTS | https://huggingface.co/LiquidAI/LFM2.5-Audio-1.5B (lfm25-intro.png) |
| LFM2.5 card ASR WER average: LFM2.5 7.53, LFM2 9.38, Whisper-large-v3 7.44 | same (lfm25-asr.png) |
| LFM2.5 card VoiceBench: LFM2 52.77; LFM2.5 54.92 | raw LFM2.5 card, opened 2026-11-23 (research.md) |
| LFM2 own card VoiceBench 56.78 | raw LFM2-Audio-1.5B card, opened 2026-11-23 (research.md) |
| LFM3-Audio-2B: runs on laptops and edge devices; voice chat English only; 18 speech languages (list) | https://huggingface.co/LiquidAI/LFM3-Audio-2B (lfm3-intro.png, lfm3-limits.png) |
| LiquidCodec: 80 ms of speech = 12 discrete tokens; causal encoder | same (lfm3-codec.png) |
| time to first token as low as 50 ms; LiquidCodec ~87× real time on a single CPU thread on Apple M4 Max | same (lfm3-streaming.png) |
| LFM3 card benchmarks: VoiceBench LFM3 73.13, LFM2.5 55.17, Gemma 4 E4B 72.90, Qwen2.5-Omni 3B 66.37; English ASR WER 6.23 vs 6.13; multilingual ASR 6.03; English TTS UTMOS 3.83 vs 3.22 | same (lfm3-bench.png) |
| "not recommended for agentic coding or complex multi-step reasoning due to its small size"; use retrieval/search | same (lfm3-limits.png) |
| Mimi = 8 tokens per 80 ms | Lesson 1.2 (Moshi paper §3.3) |

All numbers are self-reported by Liquid AI; the video names the card for every number. The cards do not explain why the same model scores differently on different cards; the video says so.

## Media credits
Crops of https://huggingface.co/LiquidAI/LFM2.5-Audio-1.5B and https://huggingface.co/LiquidAI/LFM3-Audio-2B · Liquid AI (official public model cards, source-only on-screen credit).
