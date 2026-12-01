# Sources · Lesson 1.2 · How Audio Becomes Tokens

All facts opened on 2026-11-24 by claude-code. The Moshi paper HTML was downloaded and searched verbatim (not a summary).

## Primary sources

| Source | URL | What it supports | Quote (verbatim) |
|---|---|---|---|
| Moshi paper, Défossez et al. 2024 (Kyutai), arXiv 2410.00037v2, CC BY-NC-SA 4.0 | https://arxiv.org/html/2410.00037v2 | 24 kHz in, 12.5 frames/s | "Mimi's encoder projects a 24kHz waveform to a latent representation of 12.5 frames per second and dimension D=512" (§3.3.1) |
| same | same | 80 ms frame, streaming | "Mimi is causal and can be used in a streaming fashion, both for encoding and decoding. Both its initial frame size and overall stride correspond to 80ms, meaning that given a first audio frame of 80ms, Mimi outputs a first latent timestep, which can be decoded to 80ms of output audio." |
| same | same | causal | "All convolutions are causal, such that this autoencoder can run in a streaming fashion." |
| same | same | RVQ definition | "a Residual Vector Quantizer ..., which iteratively applies vector quantization (VQ) to the residuals of the previous quantizer" |
| same | same | 8 × 2048, 1.1 kbps | "We use Q=8 quantizers, each with a codebook size of N_A=2048. At 12.5Hz, this represents a bitrate of 1.1kbps." |
| same | same | WavLM distillation, cosine distance | "we distill semantic information from a self-supervised model (WavLM ...) into the first level of the RVQ" · "We then compute a cosine distance between the output of the first quantizer and the transformed WavLM embeddings, to perform distillation." |
| same | same | split RVQ and why | "this distillation loss conflicts with reconstruction and adversarial losses targeting quality" · "Rather than a single RVQ with 8 levels, we distill semantic information into a plain VQ and apply an RVQ with 7 levels in parallel. We sum their outputs" |
| same | same | adversarial-only training | "we experiment with pure adversarial training, where we only keep the feature loss and discriminator loss" · baseline = "multi-scale mel-spectrogram reconstruction loss along with a multi-scale STFT discriminator" |
| same | same, Table 4 | MUSHRA | Ground Truth 90.6 ± 1.0 · "Mimi, adv. loss only" 81.0 ± 1.3 · "Mimi, non adv. only" 58.8 ± 1.8 (caption: both Mimi codecs trained with distillation, "either with the same combination of reconstruction and adversarial losses as Encodec ... or adversarial losses only") |
| same, §4.2 | same | 7M hours belong to Moshi pre-training | "We use an audio collection of 7 million hours, which we call the unsupervised audio dataset ... We use this data for the audio pre-training phase" |
| same | searched | Mimi data hours | No sentence gives Mimi's training hours or languages (searched for "train Mimi", "Mimi is trained", "codec on", hours). |
| Kyutai, Mimi model card (CC BY 4.0) | https://huggingface.co/kyutai/mimi | 12.5 Hz, 1.1 kbps; licence of the diagram shown | "audio tokens running at 12.5Hz and a bitrate of 1.1kbps"; License: cc-by-4.0; "The training data is detailled in the paper." |
| Kyutai, moshi repo | https://github.com/kyutai-labs/moshi | Mimi is a streaming codec | "It uses Mimi, a state-of-the-art streaming neural audio codec." |
| LESSON-PLANS.md L02 + note §0, §1.2a | `knowledge/AI Voice and Smart Slides/` | lesson order and scope | — |

## Recomputed numbers (calculations.json, asserted in the generator)

- 1000 ms ÷ 80 ms = **12.5** frames/s
- 24,000 × 0.08 = **1,920** samples per frame (= encoder stride product 4·5·6·8·2 = 1,920 ✔)
- 2048 = 2¹¹ → **11** bits; 11 × 8 × 12.5 = **1,100** bit/s = 1.1 kbps ✔ (matches the paper)
- Example: 2 s ÷ 0.08 s = **25** frames; 25 × 8 = **200** tokens; 2 × 24,000 = **48,000** samples
- Quiz: 12.5 × 8 = **100** tokens per second

## Illustrations (labelled on screen)

- Code values in the token grid (0–2047) are illustrative («លេខកូដឧទាហរណ៍ · illustrative codes»).
- The RVQ curve is a concept illustration («រូបបង្ហាញគំនិត»), not Mimi output.
- Split-RVQ diagram is redrawn from the paper's Fig. 2 (the paper figure is CC BY-NC-SA, so it is not copied); the real Mimi diagram shown in l12 is from the CC BY 4.0 model card.

## Media credits

| File | Source | Licence | On-screen credit |
|---|---|---|---|
| sampling.png | Wikimedia Commons, File:Pcm.svg (https://commons.wikimedia.org/wiki/File:Pcm.svg) | CC BY-SA 3.0 | Wikimedia Commons (File:Pcm.svg) · CC BY-SA 3.0 |
| moshi-abstract.png (crop of moshi-paper.png) | arXiv abstract page 2410.00037 | page shown as citation of the paper (CC BY-NC-SA 4.0 paper) | arXiv 2410.00037 · Défossez et al. (Kyutai) |
| mimi-diagram.png (crop of mimi-card.png) | huggingface.co/kyutai/mimi | CC BY 4.0 (model card) | huggingface.co/kyutai/mimi · Kyutai · CC BY 4.0 |
| moshi-repo-top.png (crop of moshi-repo.png) | github.com/kyutai-labs/moshi | official repo page (Apache-2.0 / MIT code) | github.com/kyutai-labs/moshi |
