# Fact-check and coverage — Lesson 2.5 comparison edition

Source: Raschka, *Build a Large Language Model (From Scratch)*, §2.5 Byte pair encoding (print pp. 33–34 (PDF pp. 55–56)). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Toy merges l+o ×3 → lo; lo+w ×2 → low | p03–p05 | Frequent-pair rule (Sennrich et al.) | Own counting script | Supported (illustrative) |
| tiktoken GPT-2 encoding; encode/decode | p06–p07 | §2.5 | Book / own run | Supported |
| Vocabulary 50,257; <|endoftext|> = 50256 | p08 | tiktoken GPT-2 encoding | Recomputed | Supported |
| Book sentence → 20 IDs | h04 | GPT-2 BPE from the author's vocab.bpe/encoder.json | Recomputed | Supported |
| Akwirw ier → Ak, w, ir, w, space, ier | p09–p12, h05 | Exercise 2.1 | Recomputed | Supported |
