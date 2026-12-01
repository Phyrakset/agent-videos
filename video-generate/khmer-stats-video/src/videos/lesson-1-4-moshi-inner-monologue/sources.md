# [AI Voice and Smart Slides] Lesson 1.4 · Inner Monologue and 160 ms Latency · sources

Re-checked 2026-11-24 (full read of the Moshi paper + the on-screen pages).

| Fact | Source |
|---|---|
| 100 steps per second if flattened (12.5 × 8) | Moshi paper arXiv 2410.00037v2 §3.4 |
| Temporal Transformer (from Helium) + Depth Transformer 6 layers, dim 1024, 16 heads; Fig. 3 RQ-Transformer | §3.4.1, Table 1, Fig. 3 |
| Perplexity 36.8 (RQ-Transformer) vs 135.4 (independent heads), delay [0,2,2,2,2,2,2,2] | Table 5 |
| ~65 % of text tokens are padding in English conversation | §3.4.4 |
| "how helpful modeling text tokens along the audio tokens with Inner Monologue is" | §5.3 Discussion |
| acoustic delay 1–2; pre-train delay 2, fine-tune delay 1 | §3.4.2, Table 1, §5.3 |
| minimal latency 80 ms; +80 ms with one step of delay improves quality; theoretical 160 ms | §5.3 |
| "200ms in practice" | abstract; kyutai/moshiko model card (no measurement details) |
| streaming speech recognition and text-to-speech via Inner Monologue; parallel streams, no explicit speaker turns | kyutai/moshiko-pytorch-bf16 model card |
| MMLU Helium 54.3; Moshi 49.7 (bf16 weights); 4-bit weights 39.8 (block 256) / 42.2 (block 32); "5 to 10 points"; demo keeps 8-bit | §5.8, Tables 10–11 |
| Audioseal detection 0.9999 → 0.0805 after Mimi (no mark 0.0855), 10 s clips | §6.4, Table 15 |
| ALERT safety 83.05 vs GPT-4 99.18 (text output) | §6.1, Table 18 |

Our own: padding strip (70 % in our example sentence), latency timeline, delay grid = illustrations, labelled on screen.
Quiz option C changed from "200 − 40" (= 160, misleading) to "2 × 100 ms".

## Media credits

| File | Item | Credit | Licence | URL |
|---|---|---|---|---|
| rq-transformer-fig3.png | l06 | arXiv 2410.00037 · Défossez et al. (Kyutai) · Fig. 3 | CC BY-NC-SA 4.0 | https://arxiv.org/html/2410.00037v2#S3.SS4 |
| latency-discussion.png | l10 | … · §5.3 | CC BY-NC-SA 4.0 | https://arxiv.org/html/2410.00037v2#S5.SS3 |
| latency-ablation.png | l13 | … · §5.3 | CC BY-NC-SA 4.0 | same |
| moshiko-card-crop.png | l14 | huggingface.co/kyutai/moshiko-pytorch-bf16 · Kyutai | CC BY 4.0 | https://huggingface.co/kyutai/moshiko-pytorch-bf16 |
| quant-moshi.png | l17 | … · §5.8 | CC BY-NC-SA 4.0 | https://arxiv.org/html/2410.00037v2#S5.SS8 |
| watermark-table15.png | l19 | … · Table 15 | CC BY-NC-SA 4.0 | https://arxiv.org/html/2410.00037v2#S6.SS4 |

Paper licence is non-commercial share-alike: redraw the figures if the channel is monetised.
