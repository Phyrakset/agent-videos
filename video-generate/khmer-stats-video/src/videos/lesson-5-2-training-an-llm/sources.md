# Lesson 5.2 source checks

Read the [author’s chapter notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch05/01_main-chapter-code/ch05.ipynb), §5.2. Print pp. 146–150 are identified in the project queue. The print PDF was unavailable for independent re-read.

- l01–l05: training starts with a batch of shifted input/target pairs and follows zero gradients → forward/loss → backward → optimizer step. An epoch is a pass through the training loader. The input tensor element count increments tokens seen.
- l06–l08: notebook uses AdamW with learning rate 0.0004, weight decay 0.1, ten epochs, an evaluation interval of five global steps, and at most five batches per loader for each evaluation. Evaluation disables dropout and gradients, then restores training mode. Generation after each epoch reuses the same prompt and asks for up to 50 additional tokens.
- l09–l12: notebook training loss falls while validation loss eventually rises. Qualitative samples become more readable while later output can reproduce training text. This is evidence of overfitting in the tiny repeated training run. Hardware and library differences can alter exact losses.
- Chart source, selected notebook checkpoints, each tuple step/training/validation: 0/9.817/9.924, 20/5.524/6.508, 40/3.879/6.130, 50/2.960/6.123, 65/1.691/6.186, 85/0.569/6.373. Plot selected points at their actual step spacing and label them as notebook results. The first recorded point follows the first optimizer update because global step starts at −1.
- Appendix D adds learning-rate warmup, cosine annealing, and gradient clipping. Later the book loads pretrained weights. A reading hold covers these pointers.
