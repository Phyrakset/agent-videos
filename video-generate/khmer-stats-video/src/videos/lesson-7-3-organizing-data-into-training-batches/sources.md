# Lesson 7.3 source checks

Primary source: [Raschka, ch07.ipynb §7.3](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.3, pp. 211–222 (PDF 233–244). Print PDF reread locally on 2026-11-22; worked arrays and losses independently recomputed in calculations.json.

- `InstructionDataset` pre-tokenizes `format_input(entry) + "\n\n### Response:\n" + output` for every entry (similar to chapter 6's SpamDataset).
- Padding token: `<|endoftext|>` → ID 50256 (notebook output `[50256]`).
- Chapter 6 padded all examples in the dataset to the same length; the custom collate function pads each batch to its own longest sequence (+1 end-of-text token), so different batches can have different lengths.
- Toy batch (notebook outputs, re-derived by hand in this session):
  - inputs: [[0,1,2,3,4], [5,6,50256,50256,50256], [7,8,9,50256,50256]]
  - targets (shift +1): [[1,2,3,4,50256], [6,50256,50256,50256,50256], [8,9,50256,50256,50256]]
  - after masking: [[1,2,3,4,50256], [6,50256,−100,−100,−100], [8,9,50256,−100,−100]]
- All but the first padding token in each target row are replaced by −100; the first end-of-text token is kept because it signals the end of the response.
- Cross-entropy check, recomputed in this session in pure Python: logits [[−1,1],[−0.5,1.5]], targets [0,1] → 1.1269; adding a third example [−0.5,1.5] with target 1 → 0.7936; third target −100 → 1.1269 (equal to the two-example loss). PyTorch's default `ignore_index` is −100.
- `allowed_max_length` optionally truncates sequences (useful beyond GPT-2's 1,024-token context). Masking instruction tokens in the targets is common in practice and left as a reader exercise.
- Real batch widths shown in the collate scene (8 × 61, 8 × 76) are the first two train-loader shapes printed in §7.4 of the notebook. The chapter-6 long bars are illustrative.
- The token IDs 21106 318 281 12064 326 8477 are the first IDs of `inputs[0]` printed in §7.4 ("Below is an instruction that describes …").

## Narration clarification, 2026-11-22
The book describes the target offset as a right shift, while the implementation uses padded[1:]. The narration now states the unambiguous relationship: each target is the next input token, followed by the exact example. This changes wording, not the algorithm or values. A new narration job is required; do not release the earlier queued script.
