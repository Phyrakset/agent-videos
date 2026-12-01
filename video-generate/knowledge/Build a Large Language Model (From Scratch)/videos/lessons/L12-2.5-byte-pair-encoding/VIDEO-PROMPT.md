# Lesson 2.5 — Byte Pair Encoding: How GPT-2 Handles Unfamiliar Words

Full §2.5, print pp. 33–34 / PDF pp. 55–56. A coral-and-blue tile puzzle replaces the berry document binder. Physically merge pairs, then switch to measured GPT-2 token IDs. Label the toy merge illustration. Final timing follows measured Khmer narration.

| Focus | English master | Visual | Effect |
|---|---|---|---|
| Hook | What happens when GPT-2’s tokenizer meets an unfamiliar word? Byte Pair Encoding can represent it using smaller pieces. | Byte Pair Encoding · unfamiliar text → Subwords | Magazine Cover opens a coral-and-blue tile puzzle |
| Build merges | In a simplified example, start with the pieces of low, low, and lot. The pair l and o appears three times. Merge them into lo. Then lo and w appear together twice, so they can merge into low. | l + o → lo · 3 / lo + w → low · 2 | Frame Escape lifts matching pieces and Snap Zoom shows each merge |
| GPT-2 in practice | The book uses tiktoken with the GPT-2 encoding. Encode returns Token IDs. Decode reconstructs the text. For this encoding, End of Text has ID 50256 and the Vocabulary has 50257 entries. | tiktoken · GPT-2 · End of Text ID 50256 · Vocabulary 50257 | Zoom Portal from toy tiles into the actual encoding result |
| Unfamiliar input | For the book’s unfamiliar input Akwirw ier, the tokenizer uses Ak, w, ir, w, a space, and ier. Decode puts those pieces back together. The model can receive the text even if the whole word has no single entry. | Ak / w / ir / w / ␠ / ier → Akwirw ier | Sequential scan reveals verified Token IDs and rejoins pieces |
| Quick check | For GPT-2, should we replace an unfamiliar word with Unknown Token, or use the pieces it can represent? | Unknown Token or Subword pieces? | Checklist reveals Subword pieces after a think pause |
