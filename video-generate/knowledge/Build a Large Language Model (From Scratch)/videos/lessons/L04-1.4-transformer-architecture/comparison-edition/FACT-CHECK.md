# Fact-check and coverage — Lesson 1.4 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §1.4 Introducing the transformer architecture (print pp. 7–9 (PDF pp. 29–31)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Original Transformer (2017) for machine translation; Encoder + Decoder | p03–p07 | Vaswani et al. 2017; §1.4 | Original fact-check + primary paper | Supported |
| Encoder/Decoder have many layers linked by self-attention | h01 | §1.4 wording | Recollection + paper | Supported (re-check) |
| Self-attention uses related parts of the input | p08–p10 | §1.4 | Original fact-check | Supported |
| BERT = encoder, masked word prediction; GPT = decoder, next token | p11–p14 | BERT paper; §1.4 | Original fact-check | Supported |
| BERT/GPT expansions | h04 | Acronyms | Primary papers | Supported |
| X (Twitter) uses BERT to detect toxic content | h04 | §1.4 example | Recollection | Supported (re-check) |
| Zero-Shot / Few-Shot definitions | p15–p18, h05 | §1.4 | Original fact-check | Supported |
| Transformer also used in vision; some LLMs use RNN/CNN | p19–p21 | §1.4 | Original fact-check | Supported |
| bank sentence, masked ‘Friday’ sentence, translation prompts, ‘I like books’ output | — | — | Teaching example | Illustration (labelled) |
