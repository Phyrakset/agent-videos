# Lesson 7.1 source checks

Primary source: [Raschka, ch07.ipynb §7.1, §7.5, §7.6](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.1, pp. 205–206 (PDF 227–228). Independently reread these PDF pages on 2026-11-22 from the user's copy at `D:/My Agent/video-generate/knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf`; page 206 was also rendered and visually inspected.

- Pretraining teaches the LLM to generate one word at a time, so a pretrained LLM is good at text completion but not at following instructions (notebook §7.1 bullets).
- Instruction fine-tuning is often called *supervised* instruction fine-tuning because the dataset explicitly provides input–output pairs (notebook §7.2).
- Worked example: `val_data[0]` = "Convert the active sentence to passive: 'The chef cooks the meal every day.'", dataset output "The meal is cooked by the chef every day." (recomputed from instruction-data.json with the 85/10/5 split: 935/110/55).
- Base model: GPT-2 Medium (355M) loaded in §7.5. Notebook output before fine-tuning repeats "The chef cooks the meal every day." and then "### Instruction: Convert the active sentence to passive: 'The chef cooks the". Shown as a notebook observation.
- After fine-tuning (§7.6 markdown): the model converts the sentence to "The meal is cooked every day by the chef." Shown as a notebook observation.
- Chapter roadmap (book Figure 7.3, verified against the PDF on 2026-11-22): Stage 1 preparing the dataset (1 dataset download and formatting, 2 batching, 3 data loaders); Stage 2 fine-tuning (4 load pretrained LLM, 5 instruction fine-tuning, 6 inspect modeling loss); Stage 3 evaluation (7 extract responses, 8 qualitative evaluation, 9 scoring responses). Each step matches a notebook section 7.2–7.8.
- Not from the book: the "chat studio" visual style and the phrase "like a chatbot should" are framing only.

## Local continuation check — 2026-11-22

- Opened the author's current chapter notebook and independently recomputed the dataset split: 1,100 entries = 935 train + 110 test + 55 validation. The first validation example and its target match the lesson.
- Visually inspected the author's [chapter roadmap](https://sebastianraschka.com/images/LLMs-from-scratch-images/ch07_compressed/03.webp): all three stages and nine steps above match. This resolves the roadmap recollection flag; it does not constitute a full printed-book reread.
- Captured the public [chapter code directory](https://github.com/rasbt/LLMs-from-scratch/tree/main/ch07) with Playwright, inspected the screenshot, and added a five-second source reading card. Attribution is on screen. Screenshot provenance is in `public/images/lesson-7-1-introduction-to-instruction-fine-tuning/provenance.json`. It is a source-identification screenshot, not a copied book page or stock illustration.
- The notebook's exact before/after output is an example observation, not a guarantee that fine-tuning makes every response correct.
