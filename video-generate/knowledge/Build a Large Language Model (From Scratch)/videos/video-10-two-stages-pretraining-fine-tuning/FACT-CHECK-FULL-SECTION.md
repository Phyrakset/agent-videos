# Fact-check — Lesson 1.3 full-section edition

Read the [book section transcription](https://studylib.net/doc/28208866/sebastian-raschka-build-a-large-language-model-from-scrat...) and cross-checked [Manning’s §1.3 learning guide](https://livebook.manning.com/learn/build-a-large-language-model-from-scratch/chapter-1). The prompt's local PDF path remains a placeholder. Print and PDF page mapping is from the workspace offset and the existing Video 10 fact-check. The latter places the two Fine-Tuning categories on print p. 7, so the updated tracker includes it.

| Claim | Short source excerpt or source pointer | Print / PDF | Status |
|---|---|---|---|
| Building a model teaches its operation and limitations and prepares readers to adapt existing open-source models. | “understand its mechanics and limitations” | 5 / 27 | Supported |
| Custom models may perform better for a specific task. BloombergGPT and medical question answering are the book's examples. | “BloombergGPT, which is specialized for finance” | 5 / 27 | Supported |
| Local deployment can keep input data local, reduce reliance on external services and network delays, and leave updates under team control. | Manning chapter preview §1.3 overview discusses local deployment, privacy, latency, and autonomy. | §1.3 | Supported as conditional |
| Pretraining uses large, diverse unlabeled text. Next-word prediction gets its target from text. | “pretraining an LLM involves next-word prediction” | 6 / 28 | Supported |
| A Base or Foundation Model can perform text completion and, in the GPT-3 example, limited Few-Shot Learning. | “finishing a half-written sentence” | 6–7 / 28–29 | Supported |
| Fine-Tuning continues training from the pretrained model on a smaller labeled dataset for a task. | “a smaller labeled dataset” | 6 / 28 | Supported |
| Instruction Fine-Tuning uses instruction/answer pairs. Classification Fine-Tuning uses text/class pairs. | “instruction and answer pairs” | 7 / 29 | Supported |
| Sample sentence, Khmer translation pair, assembly line and exact data tiles. | Classroom demonstrations. | — | Illustration |

The two stages and two dataset types are the counts described in the section. GPT-3 is a model name. No numerical performance results appear. Broadened the old script to include why teams build or adapt models, what a Base Model can do, and how the two datasets differ.

[Publisher chapter preview](https://www.manning.com/preview/build-a-large-language-model-from-scratch/chapter-1)
