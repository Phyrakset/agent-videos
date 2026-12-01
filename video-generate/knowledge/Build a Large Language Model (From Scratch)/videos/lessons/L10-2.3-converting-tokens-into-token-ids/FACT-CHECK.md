# Lesson 2.3 — source and calculation check

The PDF path is a placeholder. [Manning’s Chapter 2 guide](https://livebook.manning.com/learn/build-a-large-language-model-from-scratch/chapter-2) and [§2.3 transcription](https://studylib.net/doc/28208866/sebastian-raschka-build-a-large-language-model-from-scrat...) describe assigning integer IDs to unique Tokens, inverse lookup, and failure on unseen vocabulary. Print pp. 24–28 / PDF pp. 46–50 from tracker.

Illustration independently checked by sorting distinct Tokens from `Hello, Dara. Hello.` and assigning zero-based IDs: `[",",".","Dara","Hello"]`. Encode yields `[3, 0, 2, 1]`; inverse lookup gives Hello, comma, Dara, period. Formatting removes the space before comma and period. ID 2 maps to Dara. Mira has no entry. None of these IDs are GPT vocabulary IDs.
