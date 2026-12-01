# Lesson 7.6 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 13.13 | title | មេរៀនប្រាំពីរចុចប្រាំមួយ៖ Fine-Tuning the LLM on Instruction Data។ Dataset, Data Loader និង Pretrained Model រួចរាល់ហើយ។ ឥឡូវដល់ពេល Train ពិតប្រាកដ។ |
| l02 | 13.13 | 12.50 | reuse | យើងមិនចាំបាច់សរសេរ Training Code ថ្មីទេ។ Function calc_loss_loader និង train_model_simple ពីជំពូកប្រាំ ប្រើបានដដែល ព្រោះ Target នៅតែជា Token បន្ទាប់។ |
| l03 | 25.63 | 10.27 | initial | មុន Train យើងវាស់ Loss លើប្រាំ Batch។ Training Loss ប្រហែលបីចុចប៉ែតសិបបី ហើយ Validation Loss ប្រហែលបីចុចចិតសិបប្រាំមួយ។ គោលដៅគឺធ្វើឱ្យ Loss ទាំងនេះថយចុះ។ |
| l04 | 35.90 | 15.07 | setup | យើងប្រើ Optimizer AdamW ដែលមាន Learning Rate សូន្យចុចសូន្យសូន្យសូន្យសូន្យប្រាំ និង Weight Decay សូន្យចុចមួយ ហើយ Train ពីរ Epoch។ រៀងរាល់ប្រាំជំហាន យើងវាស់ Loss ម្ដង។ |
| l05 | 50.97 | 13.47 | cost | ដោយសារ Model មានបីរយហាសិបប្រាំលាន Parameter ការ Train ថ្លៃជាងជំពូកមុន។ Notebook រាយការណ៍ថា ពីរ Epoch ប្រើប្រហែលដប់ប្រាំនាទីលើ CPU របស់ MacBook Air M3 ប៉ុន្តែតិចជាងមួយនាទីលើ GPU A100។ |
| l06 | 64.43 | 14.10 | log | សូមមើល Log។ នៅជំហានសូន្យ Loss ប្រហែលពីរចុចហុកសិបបួន។ ត្រឹមជំហានមួយរយដប់ប្រាំ Training Loss ធ្លាក់មកប្រហែលសូន្យចុចហាសិបពីរ ហើយ Validation Loss ប្រហែលសូន្យចុចហុកសិបប្រាំពីរ។ |
| l07 | 78.53 | 13.30 | response | ក្រោយ Train ពីរ Epoch Model ឆ្លើយឧទាហរណ៍ Validation ថា The meal is cooked every day by the chef។ ក្នុងមេរៀនមុន វាគ្រាន់តែចម្លងសំណួរ ឥឡូវវាធ្វើតាម Instruction បានហើយ។ |
| l08 | 91.83 | 10.27 | quiz | សាកទាយ។ ក្នុង Loss Curve, Training Loss បន្តធ្លាក់ចុះ។ តើ Notebook និយាយថាមានអ្វីកើតឡើង នៅប្រហែលមួយ Epoch? |
| l09 | 106.90 | 14.90 | answer | ចម្លើយ៖ Overfitting បន្តិចចាប់ផ្ដើមកើតឡើង។ Loss ធ្លាក់ខ្លាំងនៅដើម Epoch ទីមួយ មានន័យថា Model រៀនលឿន។ ប៉ុន្តែក្រោយមក Validation Loss លែងធ្លាក់ទាន់ Training Loss ដែលជាសញ្ញាធម្មតានៃ Overfitting។ |
| l10 | 121.80 | 18.57 | recap | សូមចាំ៖ ប្រើ Training Function ដដែល, AdamW ពីរ Epoch ហើយ Training Loss ធ្លាក់ពីប្រហែលបីចុចប៉ែតសិបបី មកប្រហែលសូន្យចុចសាមសិប ក្រោយ Epoch ទីពីរ។ មេរៀនបន្ទាប់ យើងនឹងទាញយក និងរក្សាទុក Response។ |
