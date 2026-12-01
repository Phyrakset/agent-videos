# Lesson E.2 source checks

Primary source: [appendix-E.ipynb §E.2](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-E/01_main-chapter-code/appendix-E.ipynb); book pp. 324–325 (PDF 346–347). Print PDF not reread.

- Repeats chapter 6 data code: `download_and_unzip_spam_data` (SMS Spam Collection), `create_balanced_dataset`, `random_split`; `SpamDataset` with train max length reused for val/test.
- The LoRA code was originally the last section of chapter 6 and moved to the appendix because of chapter 6's length; LoRA could likewise be applied to chapter 7 models (notebook markdown).
- batch_size 8; input batch torch.Size([8, 120]); label batch torch.Size([8]); 130 training, 19 validation, 38 test batches (outputs).
