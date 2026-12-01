# Fact-check and coverage — Lesson 2.2 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §2.2 Tokenizing text (print pp. 21–23 (PDF pp. 43–45)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| The Verdict by Edith Wharton is the public-domain sample | p05 | §2.2; author repo file | Author's repository | Supported |
| 20,479 characters | h01 | len(raw_text) on the-verdict.txt | Recomputed | Supported |
| Whitespace split, then punctuation split | p06–p11 | §2.2 | Own code run | Supported |
| Extra symbols incl. -- ? ! ; : ( ) quotes | p09–p10 | §2.2 regex | Book / own code | Supported |
| 4,690 Tokens | h04 | Book regex on the-verdict.txt | Recomputed | Supported |
| Keep capitalization | p12–p14 | §2.2 | Original fact-check | Supported |
| Whitespace can matter (Python indentation) | p15–p17 | §2.2 | Original fact-check | Supported |
