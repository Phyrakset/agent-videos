# Lesson A.5 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 10.73 | title | មេរៀន A ចុចប្រាំ៖ Implementing Multilayer Neural Networks។ ឥឡូវយើងសង់ Neural Network ពិតប្រាកដ ដែលមាន Hidden Layer ពីរ ដោយប្រើ torch.nn.Module។ |
| l02 | 10.73 | 12.33 | module | យើងបង្កើត Class ដែល Inherit ពី torch.nn.Module។ ក្នុង init យើងកំណត់ Layer ហើយក្នុង forward យើងប្រាប់ថាទិន្នន័យហូរកាត់ Layer ទាំងនោះយ៉ាងដូចម្ដេច។ |
| l03 | 23.07 | 14.27 | layers | Network នេះទទួល Input ហាសិប Feature។ Hidden Layer ទីមួយមានសាមសិប Unit, ទីពីរមានម្ភៃ ហើយ Output Layer មានបី។ រវាង Layer យើងប្រើ ReLU ជា Activation។ |
| l04 | 37.33 | 8.50 | quiz | សាកទាយ។ Linear Layer នីមួយៗមាន Weight និង Bias។ តើ Network នេះមាន Parameter ដែល Train បានសរុបប៉ុន្មាន? |
| l05 | 50.63 | 8.80 | answer | ចម្លើយគឺ ពីរពាន់ពីររយដប់បី។ Layer ទីមួយ មួយពាន់ប្រាំរយសាមសិប, Layer ទីពីរ ប្រាំមួយរយម្ភៃ ហើយ Output Layer ហុកសិបបី។ |
| l06 | 59.43 | 10.27 | init | Weight ត្រូវបានចាប់ផ្ដើមដោយលេខចៃដន្យតូចៗ។ Weight របស់ Layer ទីមួយមាន Shape សាមសិបគុណហាសិប។ ប្រើ torch.manual_seed ដើម្បីឱ្យលទ្ធផលដដែលរាល់ពេល Run។ |
| l07 | 69.70 | 13.77 | forward | ពេលយើងផ្ដល់ Input មួយ Model ត្រឡប់ Logits បី។ សម្រាប់ Prediction យើងប្រើ torch.no_grad ដើម្បីកុំឱ្យសាងសង់ Graph ហើយ Softmax បំប្លែង Logits ជា Probability ដែលបូកគ្នាស្មើមួយ។ |
| l08 | 83.47 | 11.53 | why | ហេតុអ្វី Model ត្រឡប់ Logits មិនមែន Probability? ព្រោះ Loss Function របស់ PyTorch ដូចជា Cross Entropy រួមបញ្ចូល Softmax ក្នុងខ្លួន ដែលលឿន និងមានស្ថិរភាពជាងលេខ។ |
| l09 | 95.00 | 12.17 | recap | សូមចាំ៖ nn.Module មាន init និង forward, Network នេះមានពីរពាន់ពីររយដប់បី Parameter ហើយ Model ត្រឡប់ Logits។ មេរៀនបន្ទាប់៖ Data Loader។ |
