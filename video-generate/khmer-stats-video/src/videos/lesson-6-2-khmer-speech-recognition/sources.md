# [AI Voice and Smart Slides] Lesson 6.2 · Teaching AI to Hear Khmer · sources

| Fact | Source |
|---|---|
| Whisper large-v2 FLEURS Khmer WER 99.7 % (Table 13) | arXiv 2212.04356 via key note §K3 (opened 2026-11-24) |
| Whisper language detection "can drift to Thai or Lao on Khmer speech" | https://huggingface.co/Thareah/Tha-ASR (tha-drift.png) |
| CER for Khmer: no spaces between words; space-insensitive CER | https://huggingface.co/seanghay/Qwen3-ASR-0.6B-Khmer (q3-cer-note.png); MMS paper "no standard tokenization" via §K3 |
| FLEURS Khmer CER: Whisper large-v2 128.9, MMS L-1107 with LM 19.7, MMS fine-tuned on FLEURS 10.3 | arXiv 2305.13516 Tables A1, A3 via key note §K3 |
| Tha-ASR (whisper-small, 36.5 h): FLEURS Khmer CER 12.74 % (v1) / 12.57 % (v2) — self-reported | Tha-ASR card (tha-fleurs-crop.png) |
| 537 of 765 khm-asr-open test sentences also in FLEURS Khmer test | same (tha-overlap.png) |
| Qwen3-ASR-0.6B-Khmer: ~700 h DDD; CER 1.96 % in-domain, 7.91 % out-of-domain — self-reported | Qwen3-ASR-Khmer card (q3-cer.png) |
| Whisper fine-tune recipe: batch 16, lr 1e-5, warmup 500, max_steps 5000 | https://huggingface.co/blog/fine-tune-whisper (hf-whisper-args-crop.png) |
| MMS Khmer adapter as a cheap baseline; text normalisation (seanghay/tha), segmentation (khmer-nltk / ICU) | key note §K6 (HF MMS adapters blog, GitHub repos) |
| Google Speech-to-Text v2: Khmer (Cambodia) km-KH, chirp; Azure km-KH speech-to-text | https://cloud.google.com/speech-to-text/v2/docs/speech-to-text-supported-languages (gcp-km-crop.png); key note §K1.4 |

Our example (labelled): 30 letters, 4 wrong → CER 13.3 %, WER 100 %.
Not said: "Qwen3-ASR-Khmer is the best Khmer ASR".

## Media credits
Exact-passage captures of huggingface.co (Thareah/Tha-ASR, seanghay/Qwen3-ASR-0.6B-Khmer model cards — self-reported numbers; Hugging Face blog "Fine-Tune Whisper") and cloud.google.com (Speech-to-Text v2 supported languages); source-only credits.
