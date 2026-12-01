# Lesson 7.9 source checks

Primary source: [Raschka, ch07.ipynb §7.9](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.9.1–7.9.3, pp. 247–250 (PDF 269–272). Print PDF not independently reread in this session.

- 7.9.1: final chapter; covered the major steps of the LLM development cycle — implementing an LLM architecture, pretraining, and fine-tuning (book figure: build → pretrain → fine-tune for classification and instructions). Preference fine-tuning is an optional step sometimes used after instruction fine-tuning, useful to customize a model to user preferences; the repository's DPO notebook (`ch07/04_preference-tuning-with-dpo`) covers it.
- 7.9.2 "Staying up to date in a fast-moving field": the notebook has no code here. The narration's summary (read recent research papers such as on arXiv; follow researcher and practitioner communities) is from recollection of the print text — **re-check against print p. 248–249** before marking DONE.
- 7.9.3: implementing an LLM from scratch is, in the author's opinion, the best way to understand how LLMs work; for real-world use, consider tools such as Axolotl or LitGPT (the author helps develop LitGPT).
- Chapter-7 recap facts are from Lessons 7.2–7.8 (each has its own sources.md).
- Tool names shown as plain text chips only, no logos.

Local source check, 2026-11-22: independently read book pp. 247–250 (PDF 269–272) from the user's PDF at `knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf`. Section 7.9.2 does recommend recent arXiv research, researcher/practitioner discussion on X and Reddit (especially r/LocalLLaMA), and the author's blogs. This resolves the recollection flag above; the video still needs narration, rendering and delivery QA.

## Book re-read by Claude (2026-11-23, PDF 269–271 = book pp. 247–249)

- Confirmed against the print: chapter 7 closes the LLM development cycle (architecture, pretraining, fine-tuning), Figure 7.21 three stages (p. 248); optional preference fine-tuning, the repo folder 04_preference-tuning-with-dpo (p. 247); stay current with arXiv cs.LG recent papers and researcher/practitioner communities (p. 248); the author's view that building from scratch is the most effective way to understand LLMs, and Axolotl or LitGPT for real-world work (pp. 248–249). No narration change needed.
- Real images (image_review PASS, 5 real): Figure 7.21 excerpt (l02, ≤ 8 s), the DPO folder crop (path + notebooks) in l05, arXiv cs.LG recent list in l06, Axolotl and LitGPT repositories in l07 (latest-commit rows hidden). Credits: source URLs only.
