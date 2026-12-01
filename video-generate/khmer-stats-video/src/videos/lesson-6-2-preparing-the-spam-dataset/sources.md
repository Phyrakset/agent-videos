# Lesson 6.2 source and calculation checks

Primary sources: [Raschka’s Chapter 6 notebook, §6.2](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch06/01_main-chapter-code/ch06.ipynb) and [UCI SMS Spam Collection](https://archive.ics.uci.edu/dataset/228/sms+spam+collection). Book pp.172–174 are identified in the project queue. Print PDF not independently reread.

Read the UCI ZIP directly and counted 4,827 ham and 747 spam rows. The book randomly samples 747 ham with seed 123, retains all 747 spam and maps ham→0, spam→1. Recomputed total 1,494. After reproducible shuffle, floor(1,494×0.7)=1,045, floor(1,494×0.1)=149 and the remainder is 300. The code does not stratify the split. The three outputs are train.csv, validation.csv and test.csv. Keep synthetic example text labeled illustrative. A balanced teaching dataset does not imply real-world SMS has a 50/50 class distribution.
