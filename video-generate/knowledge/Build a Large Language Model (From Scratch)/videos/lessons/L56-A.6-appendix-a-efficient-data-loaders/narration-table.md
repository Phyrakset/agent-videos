# Lesson A.6 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 11.70 | title | មេរៀន A ចុចប្រាំមួយ៖ Setting Up Efficient Data Loaders។ មុន Train យើងត្រូវផ្គត់ផ្គង់ទិន្នន័យជា Batch។ PyTorch មាន Dataset និង DataLoader សម្រាប់ការងារនេះ។ |
| l02 | 11.70 | 9.60 | toy | យើងប្រើ Toy Dataset តូចមួយ៖ ឧទាហរណ៍ប្រាំសម្រាប់ Training និងពីរសម្រាប់ Test។ ឧទាហរណ៍នីមួយៗមាន Feature ពីរ ហើយ Label គឺ Class សូន្យ ឬ Class មួយ។ |
| l03 | 21.30 | 12.00 | dataset | Class ToyDataset Inherit ពី Dataset ហើយមាន Method សំខាន់ពីរ៖ getitem ត្រឡប់ឧទាហរណ៍មួយ និង Label របស់វាតាម Index ហើយ len ត្រឡប់ចំនួនឧទាហរណ៍។ |
| l04 | 33.30 | 10.90 | loader | DataLoader យកឧទាហរណ៍មកជា Batch។ យើងកំណត់ Batch Size ពីរ, shuffle ស្មើ True សម្រាប់ Training និង num_workers ស្មើសូន្យ។ |
| l05 | 44.20 | 8.33 | quiz | សាកទាយ។ Training Set មានប្រាំឧទាហរណ៍ ហើយ Batch Size ពីរ។ បើគ្មាន drop_last តើមាន Batch ប៉ុន្មាន? |
| l06 | 57.33 | 14.57 | answer | ចម្លើយគឺបី។ Batch ពីរដំបូងមានពីរឧទាហរណ៍ ប៉ុន្តែ Batch ទីបីមានតែមួយ។ Batch តូចពេកអាចធ្វើឱ្យ Training រំខាន ដូច្នេះយើងកំណត់ drop_last ស្មើ True ដើម្បីបោះចោលវា ហើយនៅសល់ពីរ Batch។ |
| l07 | 71.90 | 16.50 | workers | num_workers កំណត់ចំនួន Process ដែលរៀបចំទិន្នន័យស្របគ្នា។ ពេល Dataset ធំ Worker ច្រើនជួយកុំឱ្យ GPU ចាំទិន្នន័យ។ ប៉ុន្តែសម្រាប់ Dataset តូច ឬក្នុង Notebook ការប្រើសូន្យ គឺសាមញ្ញ និងសុវត្ថិភាពជាង។ |
| l08 | 88.40 | 11.87 | recap | សូមចាំ៖ Dataset មាន getitem និង len, DataLoader បង្កើត Batch ហើយ drop_last បោះចោល Batch ចុងក្រោយដែលមិនពេញ។ មេរៀនបន្ទាប់៖ Training Loop។ |
