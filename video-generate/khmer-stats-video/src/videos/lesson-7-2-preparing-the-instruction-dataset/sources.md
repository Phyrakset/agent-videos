# Lesson 7.2 source checks

Primary source: [Raschka, ch07.ipynb §7.2](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.2, pp. 207–210 (PDF 229–232). Print PDF independently reread locally on 2026-11-22; Figure 7.4 visually checked in the rendered page 208.

Recomputed in this session from `instruction-data.json` in the repository:
- `len(data)` = 1,100 entries; each entry has keys `instruction`, `input`, `output`.
- `data[50]` = instruction "Identify the correct spelling of the following word.", input "Ocassion", output "The correct spelling is 'Occasion.'"
- `data[999]` = instruction "What is an antonym of 'complicated'?", input "", output "An antonym of 'complicated' is 'simple'."
- Split: `train_portion = int(1100*0.85)` = 935, `test_portion = int(1100*0.1)` = 110, `val_portion = 1100 − 935 − 110` = 55. Order in the code: train, then test, then validation.

Notebook statements:
- Instruction fine-tuning is often called supervised instruction fine-tuning because input–output pairs are explicitly provided.
- Alpaca and Phi-3 prompt formats are shown (book Figure 7.4); the chapter uses Alpaca-style formatting, "the original prompt template for instruction finetuning".
- `format_input` writes the preamble "Below is an instruction that describes a task. Write a response that appropriately completes the request." then `### Instruction:`; it adds `### Input:` only if the input is non-empty. The desired response is appended as `### Response:` + output.
- Phi-3 template shown on screen as `<|user|>` … `<|assistant|>` (book Figure 7.4; role markers and response verified against the rendered print page).

## Local PDF check - 2026-11-22

Book pp. 207-211 (PDF 229-233), including Figure 7.4: the shown Phi-3 user/assistant tokens, separate role lines, instruction and response agree with the book. The chapter uses the Alpaca style. Independently checked against the user-provided PDF at knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf. This resolves the corresponding recollection flags above; narration/render/delivery status is unchanged.

Independent numeric receipt: `calculations.json` records the downloaded dataset SHA-256, count, split and exact entries 50/999. The real GitHub dataset screenshot is attributed on screen; its code is background context and the large workflow text explains download once → JSON load → list length.
