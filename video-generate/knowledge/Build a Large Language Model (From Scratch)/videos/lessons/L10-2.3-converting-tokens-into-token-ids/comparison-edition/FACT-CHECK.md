# Fact-check and coverage — Lesson 2.3 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §2.3 Converting tokens into token IDs (print pp. 24–28 (PDF pp. 46–50)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Vocabulary = sorted unique Tokens with integer IDs | p03–p06 | §2.3 | Own code | Supported |
| Verdict vocabulary has 1,130 entries | h01 | Book regex on the-verdict.txt | Recomputed | Supported |
| Classroom encode [3, 0, 2, 1] | p07–p08 | Illustration | Own code | Supported |
| Book sentence → 21 IDs | h09 | SimpleTokenizerV1 on the-verdict.txt | Recomputed (matches book) | Supported |
| Decode = inverse lookup, spaces before punctuation removed | p09–p11 | §2.3 | Own code | Supported |
| Hello not in vocabulary → KeyError | h04 | §2.3 | Recomputed (Hello absent) | Supported |
