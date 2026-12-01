# Narration table: Lesson 4.2 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 4.2៖ Normalizing Activations with Layer Normalization។ ធ្វើយ៉ាងណាឲ្យ Training មានស្ថេរភាព និងលឿនជាងមុន? | not synthesized |
| l02 | why | Deep Neural Networks ច្រើនស្រទាប់ អាចជួបបញ្ហា Vanishing ឬ Exploding Gradients ដែលធ្វើឲ្យ Training មិនស្ថេរ។ | not synthesized |
| l03 | why | Layer Normalization ឬ LayerNorm កែ Outputs នៃស្រទាប់មួយ ឲ្យមាន Mean ស្មើ 0 និង Variance ស្មើ 1។ | not synthesized |
| l04 | why | ក្នុង GPT វាត្រូវដាក់មុន និងក្រោយ Multi-Head Attention ក្នុង Transformer Block ហើយមុន Output Layer ចុងក្រោយ។ | not synthesized |
| l05 | demo | ឧទាហរណ៍៖ Batch មាន 2 Inputs ដែលមាន 5 Features ឆ្លងកាត់ Linear Layer និង ReLU ទៅជា 6 Outputs។ | not synthesized |
| l06 | demo | ReLU ប្ដូរតម្លៃអវិជ្ជមានទៅជា 0។ ជួរដេកទីមួយមាន 0 ចំនួនបី។ | not synthesized |
| l07 | demo | Mean របស់ជួរដេកទីមួយគឺ 0.1324 និង Variance គឺ 0.0231។ ជួរដេកទីពីរមាន Mean 0.2170 និង Variance 0.0398។ | not synthesized |
| l08 | predict | សាកទាយ៖ ក្រោយដក Mean ហើយចែកនឹង Standard Deviation តើជួរដេកនីមួយៗមាន Mean និង Variance ប៉ុន្មាន? | not synthesized |
| l09 | predict | ចម្លើយ៖ Mean 0 និង Variance 1។ ឧទាហរណ៍ 0.2260 ក្លាយជា 0.6159 ហើយ 0 ក្លាយជា −0.8719។ | not synthesized |
| l10 | cls | យើងដាក់គំនិតនេះក្នុង Class LayerNorm។ eps តូចមួយ 1e-5 ត្រូវបូកនឹង Variance ដើម្បីជៀសវាងការចែកនឹងសូន្យ។ | not synthesized |
| l11 | cls | LayerNorm មាន Trainable Parameters ពីរ៖ scale និង shift។ ដំបូង scale = 1 និង shift = 0 ដូច្នេះគ្មានឥទ្ធិពលទេ។ | not synthesized |
| l12 | cls | ពេល Training Model អាចកែ scale និង shift បើវាជួយឲ្យ Model ធ្វើការល្អជាងលើ Data របស់វា។ | not synthesized |
| l13 | cls | យើងប្រើ unbiased=False ពោលគឺចែកនឹង n មិនមែន n − 1 ដើម្បីត្រូវគ្នានឹង GPT-2 ដើម។ ពេល n = 768 ភាពខុសគ្នាតិចតួចណាស់។ | not synthesized |
| l14 | compare | LayerNorm ខុសពី Batch Normalization៖ វា Normalize តាម Features នៃ Input នីមួយៗ ដូច្នេះមិនពឹងលើទំហំ Batch ឡើយ។ | not synthesized |
| l15 | recap | មេរៀនបន្ទាប់៖ 4.3 Implementing a Feed Forward Network with GELU Activations។ | not synthesized |
