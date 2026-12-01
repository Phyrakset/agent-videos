# Lesson 6.8 source checks

Read [Raschka’s Chapter 6 notebook §6.8](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch06/01_main-chapter-code/ch06.ipynb), book pp.200–203 in the project queue. Print PDF not independently reread.

- Reuse tokenizer, training length 120, and pad ID 50,256. Truncate within the context and right-pad, add batch dimension, use evaluation mode and no gradient tracking, choose the last-position logits and use Argmax across the two classes.
- The notebook corrects a print typo. The supported context uses the position embedding table's number of rows, giving 1,024, rather than its width of 768. 120 ≤ 1,024.
- Notebook outputs: prize-message example is spam; dinner-message example is not spam. Video paraphrases the inputs and labels the outputs as notebook observations. These two cases do not estimate real-world accuracy.
- Save the model state dict and load into the matching classifier architecture, mapping the checkpoint to the target device. Reuse the input preprocessing.
