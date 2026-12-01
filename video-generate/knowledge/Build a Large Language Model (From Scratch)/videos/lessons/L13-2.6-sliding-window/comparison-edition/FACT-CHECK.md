# Fact-check and coverage — Lesson 2.6 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §2.6 Data sampling with a sliding window (print pp. 35–40 (PDF pp. 57–62)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Target = Input shifted by one | p03–p05 | §2.6 | Own slicing script | Supported |
| Stride 2 → [13..16], overlap 13, 14; Stride 4 → no overlap | p06–p09 | §2.6 | Own slicing script | Supported |
| Two pairs of length 4 → shape (2, 4) | p12 | §2.6 | Own script | Supported |
| 5,145 Tokens; x/y IDs from position 50 | h01 | Book §2.6; GPT-2 BPE on author's file | Recomputed | Supported |
| Batch 8 × 4 Inputs | h04 | GPTDatasetV1 logic, stride 4 | Recomputed | Supported |
| Batch size trade-off; shuffle; drop_last | p13–p16 | §2.6 | Original fact-check | Supported (no performance claim) |
