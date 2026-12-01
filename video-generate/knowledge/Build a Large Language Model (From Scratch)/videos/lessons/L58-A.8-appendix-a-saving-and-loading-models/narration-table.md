# Lesson A.8 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 11.53 | title | មេរៀន A ចុចប្រាំបី៖ Saving and Loading Models។ ក្រោយ Train រួច យើងចង់រក្សាទុក Model ដើម្បីប្រើម្ដងទៀត ដោយមិនចាំបាច់ Train ឡើងវិញ។ |
| l02 | 11.53 | 16.00 | save | យើងប្រើ torch.save ជាមួយ model ចុច state_dict។ State Dict ជា Dictionary ដែលភ្ជាប់ Layer នីមួយៗទៅនឹង Parameter របស់វា ហើយយើងរក្សាទុកវាជាឯកសារ model.pth។ |
| l03 | 27.53 | 8.67 | quiz | សាកទាយ។ ពេល Load យើងត្រូវបង្កើត Model ថ្មីជាមុនសិន។ តើ Model ថ្មីនោះត្រូវមាន Architecture ដូចដើមបេះបិទ ឬខុសបន្តិចក៏បាន? |
| l04 | 41.00 | 11.53 | answer | ចម្លើយ៖ ត្រូវដូចដើមបេះបិទ។ ឧទាហរណ៍ NeuralNetwork Input ពីរ Output ពីរ។ បន្ទាប់មក load_state_dict ចម្លង Weight ចូល ហើយ PyTorch ប្រាប់ថា Key ទាំងអស់ត្រូវគ្នា។ |
| l05 | 52.53 | 11.87 | safe | ពេល Load យើងប្រើ torch.load ជាមួយ weights_only ស្មើ True ដែលកំណត់ឱ្យ Load តែ Tensor និងទិន្នន័យសាមញ្ញ ដើម្បីសុវត្ថិភាព។ នេះជាវិធីដដែល ដែលយើងប្រើក្នុងជំពូកប្រាំ ប្រាំមួយ និងប្រាំពីរ។ |
| l06 | 64.40 | 12.33 | recap | សូមចាំ៖ Save State Dict, បង្កើត Model ដែលមាន Architecture ដូចគ្នា ហើយ load_state_dict។ មេរៀនបន្ទាប់៖ ការ Train ឱ្យលឿនជាងមុនដោយប្រើ GPU។ |
