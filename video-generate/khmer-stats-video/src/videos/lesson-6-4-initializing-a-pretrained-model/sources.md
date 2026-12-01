# Lesson 6.4 source and calculation checks

Read [Raschka’s Chapter 6 notebook §6.4](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch06/01_main-chapter-code/ch06.ipynb). Project book pages 181–182; print PDF not independently reread.

- The book selects GPT-2 Small (124M label), vocabulary 50,257, context 1,024, dropout rate 0, enabled QKV bias, width 768, 12 heads and 12 blocks. It validates the dataset length before loading the checkpoint.
- Lesson 6.3 independently reproduced training maximum 120. The context check is 120 ≤ 1,024, leaving 904 token positions.
- The notebook loads weights using the preceding chapter helper, sets eval mode, and runs greedy generation. A 15-new-token continuation of the plain prompt reads coherently. The second test allows 23 new tokens and shows a repeated question fragment rather than the requested yes/no reply. This is one notebook result, not an accuracy benchmark.
- A pretrained next-token model can produce fluent continuations without reliably following instruction formats. The next section changes the output head for classification.
