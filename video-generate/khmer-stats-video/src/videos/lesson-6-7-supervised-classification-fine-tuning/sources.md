# Lesson 6.7 source checks

Primary source: [Raschka’s Chapter 6 notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch06/01_main-chapter-code/ch06.ipynb). Print PDF not independently reread.

Gemini 4 Argon Medium draft reviewed against ch06 §6.7, book pp.195–199. 1,045=130×8+5; drop-last leaves 1,040 examples per epoch; five epochs produce 650 updates and 5,200 presentations. Periodic metrics are sampled, final metrics traverse each loader. Epoch validation accuracy 72.50%, 85%, 90%, 97.50%, 97.50%. Full test accuracy is 1.54 percentage points below train in this run. The train loader still drops the incomplete final batch; the gap alone does not diagnose severity.
