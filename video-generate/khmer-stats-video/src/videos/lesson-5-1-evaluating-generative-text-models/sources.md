# Lesson 5.1 source and calculation checks

Primary source: [Sebastian Raschka’s Chapter 5 notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch05/01_main-chapter-code/ch05.ipynb), section 5.1. The project lesson order maps it to book pp. 129–145. PDF pages have not been independently reviewed.

- 5.1.1 (l01–l04): qualitative generated sample, random initialization, shortened context, encode and decode helpers.
- 5.1.2 (l05–l12): shifted input/target alignment, target probabilities, mean negative log probability, PyTorch logits and flattening, and perplexity.
- 5.1.3 (l13–l16): contiguous character split of The Verdict, token window and batches, batch and loader aggregation, no-grad baseline and interpretation. Show batch size two, stride equal to context length, training shuffle and drop-last, and validation retaining its last batch in the visual. Use a reading card for the book’s small-data resource motivation.

Illustrative example, separate from the book’s results: model A assigns 0.5 to each of two target tokens, model B assigns 0.25 to each. Cross-entropy is the mean of the negative natural logs. Display 0.69 and 1.39 from the unrounded results. Perplexity uses the unrounded loss and is exactly 2 and 4 for these inputs.
