# Lesson 2.7 fact check

Source: [Sebastian Raschka's Chapter 2 notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch02/01_main-chapter-code/ch02.ipynb), sections 2.7 and 2.8.

The chapter uses input IDs [2, 3, 5, 1], vocabulary size 6 and embedding dimension 3. The weight shape is (6, 3), and the output is (4, 3) in input order. Row index 3 is the fourth row, and index 5 is the sixth row. The video uses illustrative weights for legibility. It distinguishes fixed-weight lookup from updates during training and introduces positions as the next lesson.

Independent row-index check returned [1, 0, -2], [-1, 2, 0], [2, -1, 1], [2, 1, 0]. Repeating index 3 selects [-1, 2, 0] twice. The sixth row is [2, -1, 1].
