# Fact-check and coverage — Lesson 2.4 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §2.4 Adding special context tokens (print pp. 29–32 (PDF pp. 51–54)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| SimpleTokenizerV2 maps unknown words to <|unk|> | p04–p08 | §2.4 | Own code | Supported |
| <|endoftext|> separates independent sources | p09, h03 | §2.4 | Original fact-check | Supported |
| Vocabulary 1,130 + 2 = 1,132; IDs 1130 (<|endoftext|>) and 1131 (<|unk|>) | h04 | Author's current repo code on the-verdict.txt | Recomputed | Supported — differs from older transcription |
| Original fact-check transcription: 1,159 / 1,160 / 1,161 | h04 footnote | Book transcription (older regex) | Original fact-check | Discrepancy flagged |
| BOS, EOS, PAD roles; padding | p10–p11 | §2.4 | Original fact-check | Supported |
| GPT-2 uses subwords and needs no <|unk|> | p12–p13 | §2.4; Lesson 2.5 check | tiktoken check | Supported |
