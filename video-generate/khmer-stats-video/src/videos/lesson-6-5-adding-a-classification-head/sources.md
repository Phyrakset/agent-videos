# Lesson 6.5 source and calculation checks

Read [Raschka’s Chapter 6 notebook §6.5](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch06/01_main-chapter-code/ch06.ipynb). Book pp.183–189 per project index. Print PDF not independently reread. The prior spam-detector folder has no playable export.

- Freeze the pretrained model, replace the vocabulary head with a trainable Linear(768, 2), then unfreeze the last Transformer Block and final LayerNorm. The rest remain frozen. Training just the head is possible; the book chooses to adapt these additional layers. The new head uses seed 123.
- The notebook’s input “Do you have time” has four tokens. The new output shape for one message is 1 × 4 × 2, or eight logits. Selecting the last position yields 1 × 2. No actual logit values are shown.
- Under causal attention, a position can access itself and earlier tokens. The last position can incorporate the whole input, so the book selects that position for spam classification. The head has yet to be trained.
