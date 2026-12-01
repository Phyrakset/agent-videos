# Lesson 2.4 — source and calculation check

The local PDF path is a placeholder. Compared [§2.4 of the book transcription](https://studylib.net/doc/28208866/sebastian-raschka-build-a-large-language-model-from-scrat...) with [Manning's guide](https://livebook.manning.com/learn/build-a-large-language-model-from-scratch/chapter-2) and the [author's chapter implementation](https://github.com/rasbt/LLMs-from-scratch/tree/main/ch02/01_main-chapter-code).

- SimpleTokenizerV2 appends the end-of-text and unknown markers to the vocabulary, maps out-of-vocabulary words to the unknown marker, and uses inverse lookup to decode it.
- End of Text signals the separation between independent sources. BOS, EOS and PAD have distinct common roles.
- The book's toy IDs are 1159 for End of Text and 1160 for Unknown Token. From zero-based IDs, the first appended entry is 1159 and the next 1160. Independently computed 1159 + 2 = 1161. These IDs are not GPT-2's IDs.
- GPT-2 can represent unfamiliar text with subword pieces and does not require an unknown marker for this purpose. Lesson 2.5 explains the mechanism. The Mira and page examples are illustrative.
