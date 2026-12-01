# Lesson 1.5 — data verification

The [book section transcription](https://studylib.net/doc/28208866/sebastian-raschka-build-a-large-language-model-from-scrat...) supplies §1.5 context because the local PDF path is a placeholder. Cross-checked quantities and sampling with [Brown et al., §2.2, Table 2.2](https://arxiv.org/html/2005.14165#S2.SS2).

- Available quantities in billions of Tokens: filtered Common Crawl 410, WebText2 19, Books1 12, Books2 55, English Wikipedia 3. Calculated total: 410 + 19 + 12 + 55 + 3 = 499 billion.
- Training saw 300 billion Tokens in total, including repeated sampling. Reported approximate mixture weights: 60, 22, 8, 8, 3 percent. Their rounded sum is 101%, so do not build a stacked 100% chart from them. Only 60% is narrated, and it refers to the training mixture.
- Filtered Common Crawl occupied about 570 GB. The book discusses The Pile as a comparison, and additional sources including research papers and code-related Q&A. No claim about the exact Books1/Books2 provenance.
- Book §1.5 explains diversity, Token units, the cost of large-scale Pretraining, and reuse of Base Model weights for downstream Fine-Tuning. Small-model training is an educational exercise.
- The earlier Video 12's layer and parameter counts belong to §1.6. This edition keeps §1.5 focused on data and reuse. The source-token animation is illustrative.
