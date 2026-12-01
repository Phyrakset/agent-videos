# Narration table: Lesson 4.6 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 4.6៖ Coding the GPT Model។ ឥឡូវយើងដាក់ Transformer Blocks ចូលទៅក្នុង GPT Model ពេញលេញមួយ។ | not synthesized |
| l02 | arch | GPTModel ចាប់ផ្ដើមដោយ Token Embedding និង Positional Embedding ដែលបូកបញ្ចូលគ្នា រួចឆ្លងកាត់ Dropout។ | not synthesized |
| l03 | arch | បន្ទាប់មក Transformer Blocks ចំនួន 12 តម្រៀបតាមលំដាប់ ហើយបន្ទាប់ពីនោះមាន Final LayerNorm។ | not synthesized |
| l04 | arch | ចុងក្រោយ Linear Output Head បំប្លែង Vector 768 នីមួយៗ ទៅជា Logits 50,257 គឺមួយសម្រាប់ Token នីមួយៗក្នុង Vocabulary។ | not synthesized |
| l05 | demo | យើងសាកជាមួយ Batch ដែលមានអត្ថបទពីរ៖ Every effort moves you និង Every day holds a ដែលនីមួយៗមាន 4 Tokens។ | not synthesized |
| l06 | demo | Input មាន shape (2, 4) ហើយ Output Logits មាន shape (2, 4, 50257)។ | not synthesized |
| l07 | predict | សាកទាយ៖ តើ GPTModel នេះមាន Parameters សរុបប៉ុន្មាន? | not synthesized |
| l08 | tying | ចម្លើយ៖ 163,009,536 គឺប្រហែល 163 លាន មិនមែន 124 លានទេ! | not synthesized |
| l09 | tying | មូលហេតុគឺ Weight Tying។ GPT-2 ដើមប្រើ Weights របស់ Token Embedding ម្ដងទៀតសម្រាប់ Output Layer។ | not synthesized |
| l10 | tying | Layers ទាំងពីរមាន shape (50257, 768) ពោលគឺ 38,597,376 Parameters។ បើដកមួយចេញ នៅសល់ 124,412,160។ | not synthesized |
| l11 | tying | ប៉ុន្តែក្នុងសៀវភៅនេះ យើងរក្សា Layers ទាំងពីរដាច់ដោយឡែក ព្រោះវាជួយឲ្យ Training និង Model Performance ល្អជាង។ | not synthesized |
| l12 | memory | Model នេះត្រូវការ Memory ប្រហែល 621.83 MB បើ Parameter នីមួយៗជា float32 ទំហំ 4 bytes។ | not synthesized |
| l13 | recap | មេរៀនបន្ទាប់៖ 4.7 Generating Text។ | not synthesized |
