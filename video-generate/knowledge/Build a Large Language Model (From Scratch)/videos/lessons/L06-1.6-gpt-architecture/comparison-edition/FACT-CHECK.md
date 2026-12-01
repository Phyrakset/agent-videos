# Fact-check and coverage — Lesson 1.6 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §1.6 A closer look at the GPT architecture (print pp. 12–14 (PDF pp. 34–36)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| GPT = Generative Pretrained Transformer; first GPT paper 2018; GPT-3 2020 | p02–p04 | Radford et al. 2018; Brown et al. 2020 | Original fact-check + primary papers | Supported |
| Launch ChatGPT fine-tuned from GPT-3.5 series with human feedback | p05 | OpenAI launch post | Original fact-check | Supported |
| ChatGPT launch year 2022 | p05 label | OpenAI launch post (Nov 2022) | Primary source | Supported |
| Next-token prediction; self-supervised label from text | p06–p09, h01 | §1.6 | Original fact-check | Supported |
| GPT is Decoder-only; uses tokens to the left | p10–p12 | §1.6 | Original fact-check | Supported |
| Autoregressive generation feeds output back as input | p13–p16 | §1.6 | Original fact-check | Supported |
| Original Transformer 6+6 layers; GPT-3 largest 96 layers, 175B parameters | p17–p18 | Vaswani §3.1; Brown Table 2.1 | Primary papers | Supported |
| 96 ÷ 6 = 16 | h02 | — | Computed | Supported |
| Emergent behavior, e.g. translation | p21–p23, h03 | §1.6 | Original fact-check | Supported |
| “We drink water daily”, cat/dog few-shot | — | — | Teaching example | Illustration (labelled) |
