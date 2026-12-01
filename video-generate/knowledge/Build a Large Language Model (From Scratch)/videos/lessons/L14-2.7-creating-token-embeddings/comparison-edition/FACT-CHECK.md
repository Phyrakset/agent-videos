# Fact-check and coverage — Lesson 2.7 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §2.7 Creating token embeddings (print pp. 41–42 (PDF pp. 63–64)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Input IDs [2, 3, 5, 1]; vocab 6; dim 3; weight (6, 3) | p04–p07, p10 | ch02.ipynb §2.7 | Author's official notebook | Supported |
| Seed-123 weight values | h01 | ch02.ipynb cell output | Author's official notebook | Supported |
| ID 3 → fourth row [−0.4015, 0.9666, −1.1481] | p09, h04 | ch02.ipynb | Author's official notebook | Supported |
| Output (4, 3) in input order | p11–p12, h05 | ch02.ipynb | Author's official notebook | Supported |
| Random init, updated in training | p13 | ch02.ipynb markdown | Author's official notebook | Supported |
| Embedding = efficient one-hot + matmul | h06 | ch02.ipynb markdown; bonus embedding-vs-matmul | Author's official notebook | Supported |
