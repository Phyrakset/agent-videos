Lesson 7.3 uses a navy-and-cyan "batch workbench" look (tokens motif) with lemon highlights, distinct from 7.1 (plum chat) and 7.2 (green ledger).

One toy batch from the notebook carries the whole lesson: inputs [0,1,2,3,4], [5,6], [7,8,9].

1. Title.
2. Dataset: three uneven token rows grow (first IDs of a real formatted example: 21106 318 281 12064 …), then a "pad token <|endoftext|> = 50256" chip.
3. Collate: left "Chapter 6: pad everything to one length" (illustrative long bars) versus right "Chapter 7: pad per batch" with two real batch widths from the notebook (8 × 61 and 8 × 76).
4. Toy: 3 × 5 grid; 50256 cells fill the short rows.
5. Targets: an input row and its target row; arrows show the one-position shift.
6. Quiz: target row 2 = [6, 50256, 50256, 50256, 50256]: replace all with −100, or keep the first?
7. Answer: cells flip to −100 except the first 50256 (lemon "end of response" tag).
8. Ignore: three cross-entropy cards 1.1269 / 0.7936 / 1.1269 with an equality check.
9. Extras: allowed_max_length (1,024 GPT-2 context) and instruction masking (exercise).
10. Recap checklist → Lesson 7.4 data loaders.

## Local production review — 2026-11-22

The target slide now uses vertical prediction arrows (input 0 predicts target1, and so on) and shows padded[:-1] / padded[1:] explicitly, avoiding ambiguous spatial shift wording. Masked rows visibly flip at the value change. The loss scene shows the exact logits behind the book’s numbers. A five-second attributed notebook reference card follows the extra options. Add measured action cues and one ducked bed; review all effect states after rendering.
