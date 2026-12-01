# Lesson A.4 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 13.47 | title | មេរៀន A ចុចបួន៖ Automatic Differentiation Made Easy។ ដើម្បី Train Model យើងត្រូវដឹងថា Loss ប្ដូរយ៉ាងណា ពេលយើងប្ដូរ Weight។ PyTorch គណនាវាឱ្យយើង។ |
| l02 | 13.47 | 13.93 | gradient | Gradient គឺ Partial Derivative ដែលប្រាប់ថា Loss ប្ដូរទៅទិសណា និងប៉ុនណា ធៀបនឹង Parameter នីមួយៗ។ Chain Rule អនុញ្ញាតឱ្យយើងគណនាវា ពី Output ថយក្រោយទៅ Input។ |
| l03 | 27.40 | 11.37 | track | ក្នុង PyTorch យើងកំណត់ requires_grad ស្មើ True លើ w មួយ និង b។ ពេលនោះ PyTorch តាមដានប្រតិបត្តិការទាំងអស់ ហើយសាងសង់ Computation Graph ដោយស្វ័យប្រវត្តិ។ |
| l04 | 38.77 | 12.80 | backward | យើងអាចហៅ Function grad ពី torch.autograd ដោយផ្ទាល់ ប៉ុន្តែងាយជាងនេះ គឺហៅ loss ចុច backward។ PyTorch គណនា Gradient ទាំងអស់ ហើយរក្សាទុកក្នុង Attribute grad។ |
| l05 | 51.57 | 5.13 | quiz | សាកទាយ។ Gradient របស់ Loss ធៀបនឹង w មួយ ជាលេខវិជ្ជមាន ឬអវិជ្ជមាន? |
| l06 | 61.50 | 13.93 | answer | ចម្លើយ៖ អវិជ្ជមាន។ Notebook បង្ហាញ Gradient សម្រាប់ w មួយ ប្រហែលដកសូន្យចុចសូន្យកៅសិប ហើយសម្រាប់ b ប្រហែលដកសូន្យចុចសូន្យប៉ែតសិបពីរ។ មានន័យថា បង្កើន w បន្តិច នឹងបន្ថយ Loss។ |
| l07 | 75.43 | 13.13 | chain | ហេតុអ្វី? Chain Rule ផ្ដល់ Derivative ធៀបនឹង z ស្មើ a ដក y ដែលប្រហែលដកសូន្យចុចសូន្យប៉ែតសិបពីរ។ សម្រាប់ b វាគឺតម្លៃនេះតែម្ដង ហើយសម្រាប់ w មួយ យើងគុណវានឹង x មួយ ដែលស្មើមួយចុចមួយ។ |
| l08 | 88.57 | 15.20 | recap | សូមចាំ៖ requires_grad តាមដានប្រតិបត្តិការ, backward គណនា Gradient ហើយ grad រក្សាទុកលទ្ធផល។ យើងមិនចាំបាច់គណនា Derivative ដោយដៃទេ។ មេរៀនបន្ទាប់៖ Multilayer Neural Networks។ |
