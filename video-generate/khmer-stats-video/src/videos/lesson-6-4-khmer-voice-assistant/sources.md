# [AI Voice and Smart Slides] Lesson 6.4 · Building a Khmer Voice Assistant Today · sources

| Fact | Source |
|---|---|
| Cascade (ASR → LLM → TTS) vs end-to-end | Lesson 1.1; key note §K0 |
| Khmer ASR options, force the Khmer token, CER | Lesson 6.2; key note §K3, §K6 |
| SeaLLMs "tailored for … languages spoken in the SEA region, including … Khmer" | https://huggingface.co/SeaLLMs/SeaLLMs-v3-7B-Chat (sea-langs.png) |
| SeaLLMs-v3-7B-Chat Flores-200 Khmer translation chrF 27.3; Sailor2, SEA-LION v4, Qwen3 list Khmer; no Khmer QA score published | same card (table read 2026-11-25); key note §K6 |
| VoxCPM2 lists Khmer; zero-shot then LoRA | https://github.com/OpenBMB/VoxCPM (vox-langs.png, from Lesson 6.3); Lesson 6.3 |
| KAME Table 2: cascade (Unmute) median 2.1 s | Lesson 1.1 sources (KAME paper) |
| Azure Speech km-KH: real-time and batch transcription | https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=stt (az-km-table.png) |
| Gemini Live API lists "Khmer | km" | key note §K1.4 (opened 2026-11-24; ai.google.dev does not render for our capture tool, so no image) |
| J-Moshi 69,000 h; Typhoon2-Audio ~404K synthetic TTS utterances; Speechless ~880K utterances | arXiv 2506.02979 (jmoshi-69k.png, from Lesson 6.1); key note §K6 (arXiv 2412.13702, 2505.17417) |

Not said: any latency for our own Khmer cascade (to measure in the PoC).

## Media credits
Exact-passage captures of huggingface.co (SeaLLMs-v3-7B-Chat card), learn.microsoft.com (Azure Speech language support), github.com/OpenBMB/VoxCPM (README) and arXiv 2506.02979 (J-Moshi); source-only credits.
