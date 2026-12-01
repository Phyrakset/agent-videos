# [AI Voice and Smart Slides] Lesson 6.3 · Giving AI a Khmer Voice · sources

| Fact | Source |
|---|---|
| VoxCPM2: 2B parameters, "over 2 million hours" of multilingual speech, 30 languages, 48 kHz | https://github.com/OpenBMB/VoxCPM README (vox-intro.png); also local D:/My Agent/VoxCPM/README.md |
| Supported languages (30) include Khmer | same (vox-langs.png) |
| Internal 30-language ASR benchmark (ASR by Gemini 3.1 Flash Lite): km CER 2.05 % (VoxCPM2) vs 75.15 % (Fish S2-Pro) — self-reported | same (vox-km-cer-table.png: header + Khmer row) |
| SFT and LoRA; "With as little as 5–10 minutes of audio" | same (vox-lora.png) |
| Khmer LoRA: Khmer raw 4,000 / 3.96 h → cleaned 3,717 / 3.30 h | https://arxiv.org/html/2606.26618 table (lora-table.png) |
| Khmer MOS 3.85 → 4.23 (+0.38, p < 0.001); pronunciation 3.78 → 4.07; 10k steps, ~2.6 h on one H200 | same (lora-mos-crop.png); key note §K4 |
| Khmer corpus provided by IDRI, Cambodia (private) | same (lora-idri-crop.png) |
| "more than 30 minutes of total audio or 300 utterances"; SNR > 35 dB | https://learn.microsoft.com/en-us/azure/ai-services/speech-service/record-custom-voice-samples (ms-300.png) |
| MMS-TTS-khm VITS 36.3M CC-BY-NC; Azure km-KH-SreymomNeural / km-KH-PisethNeural; Google Cloud TTS no Khmer voice; 2–15 s, 24 kHz | key note §K1.4, §K4 (pages opened 2026-11-24) |

Our example (labelled): 300 × ~5 s ≈ 25 minutes; recomputations in calculations.json.
Not said: VoxPocket-TTS-Khmer as the best Khmer TTS.

## Media credits
Exact-passage captures of github.com/OpenBMB/VoxCPM (README; benchmark self-reported), arXiv 2606.26618 (Khmer/Korean LoRA for VoxCPM2) and learn.microsoft.com (Azure custom voice recording); source-only credits.
