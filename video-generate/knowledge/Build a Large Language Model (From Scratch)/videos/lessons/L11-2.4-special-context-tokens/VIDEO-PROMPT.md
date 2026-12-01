# Lesson 2.4 — Special Tokens: Unknown Words and Document Boundaries

Full §2.4, print pp. 29–32 / PDF pp. 51–54 per tracker. Use a berry-and-slate document binder. Lesson 2.3 used a mint lookup counter. Here an inserted divider physically separates document pages and becomes the signature interaction. Measure runtime from narration. Keep all technical terms in English.

| Focus | English master | Visual | Effect |
|---|---|---|---|
| Why Special Tokens? | A tokenizer sometimes needs to mark information beyond words. The book adds two Special Tokens to SimpleTokenizerV2, one for unfamiliar words and one for document boundaries. | Special Tokens · <\|unk\|> · <\|endoftext\|> | Studio Reveal · berry-colored document dividers |
| Unknown word | Remember Mira? The old Tokenizer had no entry. SimpleTokenizerV2 substitutes the Unknown Token. The lookup can now return an ID, but Decode recovers the marker because it no longer has the original word. | Mira → <\|unk\|> → ID → <\|unk\|> | Frame Escape exchanges the unfamiliar word for a marked tile |
| Document boundary | When two independent documents are joined for training, End of Text marks the boundary. In the book’s example, the vocabulary grew from 1,159 to 1,161. End of Text and Unknown Token were assigned 1,159 and 1,160. | Document A · <\|endoftext\|> · Document B / 1,159 + 2 = 1,161 | Zoom Portal inserts the divider and reveals book-specific IDs |
| Other conventions | Other tokenizers can use BOS to mark the beginning, EOS to mark the end, and PAD to equalize sequence lengths in a batch. GPT-2’s tokenizer uses End of Text and can represent unfamiliar text using subword pieces. It does not need an Unknown Token for that. | BOS · EOS · PAD / GPT-2 · <\|endoftext\|> + Subwords | Checklist Pop reveals the roles in order |
| Quick check | Which marker belongs between two unrelated documents? | <\|unk\|> or <\|endoftext\|>? | Checklist reveals End of Text after a think pause |
