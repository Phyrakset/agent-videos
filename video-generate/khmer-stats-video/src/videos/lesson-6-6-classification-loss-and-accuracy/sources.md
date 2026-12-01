# Lesson 6.6 source checks

Primary source: [Raschka’s Chapter 6 notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch06/01_main-chapter-code/ch06.ipynb). Print PDF not independently reread.

Opus 5.5 Medium draft reviewed against ch06 §6.6, book pp.190–194. For the four illustrative items, logits are [2,−1], [.5,1.5], [−.2,.3], [1.2,.4]; labels 0,1,0,0. Recomputed mean CE 0.4267566723. Third CE moves 0.9740769842→0.9432489460 with the wrong logit .30→.25; corrected the draft’s last value. Notebook 10-batch accuracy uses 80 examples, with 37,36,39 correct respectively. Five-batch losses are sampled. Model and data share the selected device.
