# Lesson D.4 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 12.33 | title | មេរៀន D ចុចបួន៖ The Modified Training Function។ ឥឡូវយើងបញ្ចូល Warmup, Cosine Decay និង Gradient Clipping ទៅក្នុង Function train_model តែមួយ។ |
| l02 | 21.33 | 16.80 | schedule | train_model ផ្អែកលើ train_model_simple ពីជំពូកប្រាំ។ ក្នុងជំហាននីមួយៗ វាគណនា Learning Rate៖ Warmup ជាបន្ទាត់ត្រង់ មុនជំហាន warmup_steps ហើយ Cosine បន្ទាប់ពីនោះ។ វាកត់ត្រា Learning Rate ទុកផងដែរ។ |
| l03 | 54.13 | 10.27 | clip | ក្រោយ backward វាហៅ clip_grad_norm_ ជាមួយ max_norm មួយ ប៉ុន្តែតែចាប់ពីចប់ Warmup ប៉ុណ្ណោះ។ បន្ទាប់មក optimizer step ដូចធម្មតា។ |
| l04 | 87.40 | 15.53 | run | ក្នុង Notebook peak_lr ស្មើសូន្យចុចសូន្យសូន្យមួយ ហើយ initial_lr និង min_lr ស្មើសូន្យចុចសូន្យសូន្យសូន្យសូន្យមួយ។ Train ដប់ប្រាំ Epoch។ Training Loss ចាប់ផ្ដើមប្រហែលដប់មួយ ហើយធ្លាក់ចុះលឿន។ |
| l05 | 120.93 | 10.40 | quiz | សាកទាយ។ Model នេះ Train ដប់ប្រាំ Epoch លើរឿងខ្លី The Verdict តែមួយ។ នៅចុងបញ្ចប់ អត្ថបទដែលវាបង្កើត ជាអត្ថបទថ្មីទាំងស្រុង ឬចម្លងពី Training Set? |
| l06 | 136.13 | 12.80 | answer | ចម្លើយ៖ ភាគច្រើនចម្លងពី Training Set។ Dataset តូចពេក ហើយ Train ច្រើនដង ដូច្នេះ Model Overfit និងទន្ទេញ។ គោលបំណងនៅទីនេះ គឺអប់រំ ដើម្បីមើលថា Model អាចរៀនបង្កើតអត្ថបទដែលមានន័យ។ |
| l07 | 159.93 | 14.57 | recap | សូមចាំ៖ train_model ស្មើ Warmup បូក Cosine Decay បូក Gradient Clipping ដែលជួយឱ្យ Training LLM ស្ថិរ។ មេរៀនបន្ទាប់ យើងចូល Appendix E ស្តីពី LoRA។ |
