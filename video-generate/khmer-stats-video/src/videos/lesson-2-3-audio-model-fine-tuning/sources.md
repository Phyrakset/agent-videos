# [AI Voice and Smart Slides] Lesson 2.3 · Fine-Tuning a Small Audio Model · sources

| Fact | Source |
|---|---|
| ChatMessage interface; TextSegment / AudioSegment / InterleavedSegment; LFM2AudioChatMapper; preprocess_jenny_tts.py; train.py | https://github.com/Liquid4All/liquid-audio README Finetuning (repo-finetune.png, repo-commands.png) |
| train.py defaults: model LiquidAI/LFM2.5-Audio-1.5B, context 256, batch 64, 5000 steps, warmup 250, lr 1e-4 | https://github.com/Liquid4All/liquid-audio/blob/main/examples/train.py (train-args.png, train-call.png) |
| AdamW (0.9, 0.95), weight decay 0.1, warmup + cosine, bf16, DDP, full fine-tune (no LoRA) | src/liquid_audio/trainer.py (opened 2026-11-23, research.md) |
| Jenny rows → system/user/assistant; rows > 256 tokens skipped (163) | examples/preprocess_jenny_tts.py (opened 2026-11-23) |
| community: 3000 train + 400 eval, 2× RTX 4090, AdamW lr 5e-5, effective batch 8, 700 steps (~3.5 epochs), ~21 min, ~97 % overall, synthetic Kokoro audio, real speech untested, English only | https://huggingface.co/matbee/lfm2.5-audio-tool-aware-v2 (NOT official) |

Our math: 700 × 8 = 5,600; 5,600 ÷ 3,000 = 1.87 passes vs the card's ~3.5 epochs → inconsistency stated on screen.

## Media credits
Crops of the liquid-audio GitHub repo (Liquid AI) and the matbee Hugging Face card (community), source-only credits.
