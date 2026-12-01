# Lesson 2.5 — source and calculation check

The PDF path is a placeholder. Read [§2.5 of the book transcription](https://studylib.net/doc/28208866/sebastian-raschka-build-a-large-language-model-from-scrat...) and checked [the author's chapter implementation](https://github.com/rasbt/LLMs-from-scratch/tree/main/ch02/01_main-chapter-code). The simplified merge follows the frequent-pair rule in [Sennrich et al.](https://arxiv.org/abs/1508.07909).

- Toy corpus low, low, lot. Initially l+o appears three times, o+w twice, and o+t once. After merging l+o, lo+w appears twice and lo+t once. This example is illustrative, not a GPT-2 merge trace.
- Independently ran tiktoken with GPT-2 encoding on `Akwirw ier`. Exact IDs: [33901, 86, 343, 86, 220, 959]. Single-ID decoding produced Ak, w, ir, w, one ASCII space, and ier. Whole decoding recovered the original string. The encoding has 50,257 vocabulary entries and End of Text ID 50,256.
- Full-section edition because Lesson 2.2’s completed Video 03 excludes the later BPE topic. No on-screen code.
