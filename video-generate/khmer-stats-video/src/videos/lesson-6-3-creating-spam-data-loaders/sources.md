# Lesson 6.3 source and calculation checks

Read [Raschka’s Chapter 6 notebook §6.3](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch06/01_main-chapter-code/ch06.ipynb). The book queue identifies pp.175–180. The print PDF was not independently reread.

- l01–l05: pre-tokenize each CSV; the notebook obtains GPT-2 end-of-text token ID 50,256 and training max length 120. It uses that training length for validation and test, truncating longer sequences and right-padding shorter ones. The three- and five-token pair is illustrative; 5−3=2.
- l06: each example returns an integer token tensor and label. Eight examples of length 120 give input shape (8,120) and label shape (8,). The notebook uses num_workers=0 and seed 123.
- l07–l09: training shuffles and drops its short final batch. Evaluation loaders keep every example in order. Independently computed 1,045=130×8+5, 149=18×8+5, and 300=37×8+4. Thus 130, 19, and 38 batches.

Independent dataset replay: fetched the UCI ZIP, applied the book's Pandas sampling and shuffle with seed 123, then tokenized the first 1,045 shuffled rows using tiktoken's GPT-2 encoding. This reproduced the maximum length of 120 and the end-of-text ID of 50,256.
