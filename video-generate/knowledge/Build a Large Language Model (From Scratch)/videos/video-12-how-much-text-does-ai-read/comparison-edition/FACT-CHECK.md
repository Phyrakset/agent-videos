# Fact-check and coverage — Lesson 1.5 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §1.5 Utilizing large datasets (print pp. 10–11 (PDF pp. 32–33)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Diverse data teaches structure, meaning, context | p02–p03 | §1.5 | Original fact-check | Supported |
| Token = word, part of word, or punctuation | p04–p05 | §1.5 | Original fact-check | Supported |
| ‘Books, websites and Wikipedia!’ → 6 GPT-2 tokens | p04 | tiktoken with GPT-2 vocab.bpe/encoder.json from rasbt/LLMs-from-scratch | Computed | Supported |
| Sources 410/19/12/55/3 billion tokens; total 499 | p07–p10 | Brown et al. 2020 Table 2.2 | Primary paper + computed | Supported |
| 300 billion tokens seen; Common Crawl ≈ 60% of training mix | p11–p15 | Brown et al. 2020 Table 2.2 | Primary paper | Supported |
| Weights 60/22/8/8/3% (rounded, sum 101%) | h03 | Table 2.2 | Primary paper + computed | Supported |
| Filtered Common Crawl ≈ 570 GB | p16 | Brown et al. 2020 §2.2 | Primary paper | Supported |
| The Pile; research papers and code Q&A in later datasets; licensing varies | p17–p19 | §1.5 | Original fact-check | Supported |
| Estimated pretraining cost ≈ $4.6 million in cloud credits | h04 | §1.5 wording | Recollection | Supported (re-check) |
| Reuse pretrained weights; fine-tune from base model | p21–p23 | §1.5 | Original fact-check | Supported |
