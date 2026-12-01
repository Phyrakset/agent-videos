# [AI Voice and Smart Slides] Lesson 6.1 · Why AI Speaks English Better Than Khmer · sources

| Fact | Source |
|---|---|
| LFM2-Audio-1.5B "Supported languages: English" | https://huggingface.co/LiquidAI/LFM2-Audio-1.5B (lfm2-lang.png) |
| LFM3-Audio: 18 languages, none Southeast Asian; SeamlessM4T v2 Khmer speech/text in, text out | key note §K1.1 (official cards, opened 2026-11-24) |
| Moshi audio: 7M hours, "the majority of which contains English speech" | arXiv 2410.00037 §4.2 (moshi-english.png), CC BY-NC-SA 4.0 |
| LFM2 audio data "dominated by English and other high-resource languages" | LFM2 report §6.4/§9.2 via key note §K5 |
| SLR42: Khmer TTS data, male speakers (2,906 clips, ≈3.97 h, 16 speakers per zip directory) | https://www.openslr.org/42/ (slr42.png) + key note §K2 |
| FLEURS ≈12 h per language; km-speech-corpus 10.41 h; Common Voice 27.0: 0.28 h validated; DDD HF card 727.94 h, 12 speakers (Mozilla page: 106.53 h "V2") | key note §K2 (pages opened 2026-11-24) |
| J-Moshi pre-training: J-CHAT corpus, 69,000 hours of Japanese spoken dialogue; 69,000 ÷ 727.94 ≈ 95 | https://arxiv.org/html/2506.02979 (jmoshi-69k.png); calculations.json |
| Tokens EN vs KM, 5 parallel sentences: LFM2 44/557 (12.66×), Whisper 45/422 (9.38×), Qwen2.5 44/230 (5.23×), LFM3-Audio 44/133 (3.02×); 190 chars = 564 bytes | OUR TEST, re-run 2026-11-25: knowledge/AI Voice and Smart Slides/poc-tests/tokenizer-test (sentences.tsv, count_tokens.py, results.json) |
| ព្រះរាជាណាចក្រកម្ពុជា: 21 chars, 63 bytes → LFM2 63, Whisper 46, Qwen2.5 23, LFM3-Audio 15 tokens | same (token-split.png, token_split_image.py) |
| LFM2 tokenizer: byte-level BPE tuned for 7 other languages | LFM2 report §2.2 via key note §K5 |
| Petrov et al. 2023: Khmer 8.88× (cl100k), 15.33× (GPT-2) | key note §K5 (NeurIPS 2023, FLORES-200 length table) |

Note: the first tokenizer test (2026-11-24, 12.8× / 9.2× / 5.5×) did not save its sentences; this lesson uses the reproducible re-run.
Not said: Kiri-S2S or any Khmer S2S quality; Gemini consumer app Khmer support.

## Media credits
Exact-passage captures of huggingface.co (LiquidAI/LFM2-Audio-1.5B), arXiv 2410.00037 (Moshi, CC BY-NC-SA 4.0), arXiv 2506.02979 (J-Moshi) and openslr.org (SLR42); our own tokenizer-test image credited "Our test".
