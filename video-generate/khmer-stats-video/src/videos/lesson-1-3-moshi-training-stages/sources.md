# [AI Voice and Smart Slides] Lesson 1.3 · How Moshi Learned to Talk · sources

All facts re-checked 2026-11-24 on the pages below (the paper pages are also shown on screen).

| Fact | Source | Where |
|---|---|---|
| Helium 7B, 2.1T tokens of public English data | Défossez et al. 2024, Moshi, arXiv 2410.00037v2 | §1 |
| 12.5 % curated, 87.5 % CommonCrawl | same | §4.1 |
| 7 million hours, "the majority of which contains English speech", Whisper large-v3 | same | §4.2 (image moshi-audio-data.png) |
| Fisher 2000 h of phone conversations, separate channels, 8 kHz → 24 kHz with AudioSR | same | §4.2 |
| > 20k hours of synthetic speech, single actor, more than 70 speaking styles | same | §4.3 (Table 19 lists 92; we say "70+") |
| AdamW, H100 GPUs, FSDP + activation checkpointing; half of pre-training on text-only batches; PyAnnote diarization; Fisher "to have the model learn real multi-stream interaction" | same | §4.4 (image moshi-stages.png) |
| Fisher English Training Speech: 8000 Hz sample rate; two parts ≈ 1,960 hours, 11,699 calls | LDC catalog LDC2004S13, https://catalog.ldc.upenn.edu/LDC2004S13 | catalog page (image fisher-ldc.png) |
| Moshi models its own speech and the user's "into parallel streams" | Kyutai model card, https://huggingface.co/kyutai/moshiko-pytorch-bf16 (CC BY 4.0) | Model Description (image moshiko-card.png) |
| General 6-step recipe | key note §1.3 (our summary of the paper) | labelled as summary |

Calculations (calculations.json): 12.5 + 87.5 = 100 %; 7,000,000 ÷ 24 ÷ 365 = 799.1 years; 2,000 ÷ 24 = 83.3 days.

Left out on purpose: per-stage hours for stage 2 (paper gives batch sizes only); augmentation details (not needed for this lesson).

## Media credits

| File | Item | Credit (on screen) | Licence | URL |
|---|---|---|---|---|
| moshi-audio-data.png | l05 | arXiv 2410.00037 · Défossez et al. (Kyutai) · §4.2 · CC BY-NC-SA 4.0 | CC BY-NC-SA 4.0 (non-commercial; redraw if the channel is monetised) | https://arxiv.org/html/2410.00037v2#S4.SS2 |
| moshi-stages.png | l06, l13 | arXiv 2410.00037 · Moshi paper §4.4 · CC BY-NC-SA 4.0 | CC BY-NC-SA 4.0 | https://arxiv.org/html/2410.00037v2#S4.SS4 |
| moshiko-card.png | l08 | huggingface.co/kyutai/moshiko-pytorch-bf16 · Kyutai · CC BY 4.0 | CC BY 4.0 | https://huggingface.co/kyutai/moshiko-pytorch-bf16 |
| fisher-ldc.png | l09 | catalog.ldc.upenn.edu · Fisher English Training Speech (LDC2004S13) | public catalog page (short cited view) | https://catalog.ldc.upenn.edu/LDC2004S13 |
