# FACT-CHECK · Lesson 1.2 · How Audio Becomes Tokens

Checked 2026-11-24 by claude-code. Primary source: Moshi paper, arXiv 2410.00037v2 (https://arxiv.org/html/2410.00037v2), full HTML downloaded and searched verbatim. Exact quotes: `khmer-stats-video/src/videos/lesson-1-2-audio-tokens-codec/sources.md`. Numbers: `calculations.json` (asserted in `scripts/prepare-avss-l02.py`).

## Coverage table (LESSON-PLANS.md L02, in order)

| Plan step | Point | Item(s) | Source cue | Status |
|---|---|---|---|---|
| A Hook | LLM reads tokens; how can it read a voice? | l01 | plan | Supported (framing) |
| B Recap | L1.1: end-to-end reads/writes audio tokens | l02 | L01 | Supported |
| Step 1 Waveform | sound = long list of numbers (samples) | l03 | general; Commons Pcm.svg | Supported |
| Step 1 | 24 kHz = 24,000 numbers per second | l04 | §3.3.1 "24kHz waveform" | Supported |
| Step 2 Frames | 80 ms frames; 1000/80 = 12.5 | l05 | §3.3.1 "80ms", "12.5 frames per second" | Supported, recomputed |
| Step 2 | 1,920 samples per frame | l06 | 24,000 × 0.08; = stride product 4·5·6·8·2 | Computed (labelled "Computed") |
| Step 3 Codec | encoder → codes → decoder | l07 | note §0; paper abstract "residual quantizer of a neural audio codec" | Supported |
| Step 4 RVQ | codebook 1 rough, next fix residual | l08, l09 | §3.3.1 RVQ definition; note §0 | Supported (curve = concept illustration, labelled) |
| Step 5 Mimi numbers | 8 × 2048; 1.1 kbps | l10, l11 | §3.3.1 "Q=8 ... 2048 ... 1.1kbps" | Supported, recomputed 11 × 8 × 12.5 = 1100 |
| Step 6 Semantic vs acoustic | token 1 ← WavLM, cosine distance; 7 acoustic; split RVQ | l12, l13 | §3.3.2 | Supported |
| Step 7 Streaming | causal → streaming, first 80 ms frame → first output | l14 | §3.3.1 "Causality and streaming" | Supported |
| Step 8 Training | adversarial losses only, no mel reconstruction loss | l15 | §3.3.1 "Adversarial-only training" | Supported |
| Step 8 | MUSHRA 81.0 vs 58.8 (ground truth 90.6) | l16 | Table 4 | Supported ("non adv. only" row = recon + adversarial per caption) |
| D Example | 2 s → 25 frames → 200 tokens (vs 48,000 samples) | l17, l18 | computed | Computed, labelled «ឧទាហរណ៍គណនា» |
| E Limitations | 1.1 kbps loses detail; 81.0 < 90.6 | l19 | Table 4 | Supported |
| E Limitations | Mimi training hours/languages not stated → other languages (Khmer) an open question | l20 | paper searched: not stated; card: "detailled in the paper" | Supported; stated as a question, no claim about Khmer quality |
| F Mistakes | 24 kHz vs 12.5 Hz; 7M h = Moshi pre-training | l21 | §3.3.1; §4.2 | Supported |
| G Key points | 5 cards | l22 | above | Supported |
| H Quiz | 1 s → 100 tokens (B) | l23, h01, h02, l24 | 12.5 × 8 | Computed |
| I Next | L1.3 How Moshi Learned to Talk | l25 | LESSON-ORDER | — |

"Do not say yet": how well Mimi handles Khmer — not said.

## Sources opened (2026-11-24)

- https://arxiv.org/html/2410.00037v2 — §3.3, §3.3.1, §3.3.2, Table 4, §4.2 (verbatim)
- https://arxiv.org/abs/2410.00037 — licence CC BY-NC-SA 4.0
- https://huggingface.co/kyutai/mimi — CC BY 4.0, 12.5 Hz, 1.1 kbps
- https://github.com/kyutai-labs/moshi — "streaming neural audio codec"
