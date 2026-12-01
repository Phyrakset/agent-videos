# Lesson 2.2 — source and verification

Read [§2.2 transcription](https://studylib.net/doc/28208866/sebastian-raschka-build-a-large-language-model-from-scrat...) and [Manning’s Chapter 2 guide](https://livebook.manning.com/learn/build-a-large-language-model-from-scratch/chapter-2). The local PDF path remains a placeholder. Page references come from the tracker.

- §2.2 starts from a whitespace split, adds commas and periods, then handles additional punctuation. It preserves case and drops whitespace for this example while discussing how indentation can matter.
- Edith Wharton’s The Verdict is the book’s public-domain example. [Author's sample](https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/ch02/01_main-chapter-code/the-verdict.txt)
- Independently ran the classroom punctuation-and-whitespace rule on `Hello, Dara.`. Whitespace-only gives `["Hello,","Dara."]`; capturing punctuation and filtering whitespace gives `["Hello",",","Dara","."]`. The classroom text and presses are illustrative. No numeric teaching claims.
- The older Video 03 also discussed Token IDs and BPE. This edition leaves implementation of those topics to their assigned sections.
