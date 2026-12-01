# Narration table: Lesson 3.5 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 3.5៖ Hiding Future Words with Causal Attention។ ពេលទាយពាក្យបន្ទាប់ Model មិនត្រូវមើលពាក្យអនាគតឡើយ។ | not synthesized |
| l02 | title | Causal Attention ឬ Masked Attention ជា Self-Attention ពិសេស ដែលអនុញ្ញាតឲ្យមើលតែ Tokens មុន និង Token បច្ចុប្បន្ន។ | not synthesized |
| l03 | mask | ព្រោះ GPT បង្កើតអត្ថបទម្ដងមួយពាក្យ ការទាយនៅទីតាំងនីមួយៗ ត្រូវពឹងតែលើពាក្យមុនៗប៉ុណ្ណោះ។ | not synthesized |
| l04 | mask | ផ្នែក 3.5.1៖ យក Attention Weights ពី SelfAttention_v2 ហើយលុប Weights ខាងលើ Diagonal។ | not synthesized |
| l05 | mask | torch.tril បង្កើត Mask ដែលមានលេខ 1 នៅលើ និងក្រោម Diagonal ហើយ 0 នៅខាងលើ។ | not synthesized |
| l06 | trace | សាកតាមដាន៖ សម្រាប់ជួរដេក starts តើ Attention Weights របស់ពាក្យណាខ្លះត្រូវរក្សាទុក? | not synthesized |
| l07 | trace | ចម្លើយ៖ Your, journey និង starts។ ពាក្យ with, one, step នៅអនាគត ដូច្នេះត្រូវ Mask។ | not synthesized |
| l08 | renorm | គុណ Weights នឹង Mask ធ្វើឲ្យខាងលើ Diagonal ក្លាយជា 0 ប៉ុន្តែជួរដេកលែងបូកស្មើ 1 ទៀតហើយ។ | not synthesized |
| l09 | renorm | យើងចែកជួរដេកនីមួយៗនឹងផលបូករបស់វា។ ជួរដេក journey ក្លាយជា 0.5517 និង 0.4483។ | not synthesized |
| l10 | inf | វិធីល្អជាង៖ ដាក់ −∞ លើ Scores ខាងលើ Diagonal មុន Softmax ដោយប្រើ torch.triu និង masked_fill។ | not synthesized |
| l11 | inf | Softmax ប្រែ −∞ ទៅជា 0 ព្រោះ e^−∞ = 0។ ជួរដេកនីមួយៗបូកស្មើ 1 ដោយស្វ័យប្រវត្តិ ហើយលទ្ធផលដូចមុនទាំងស្រុង។ | not synthesized |
| l12 | dropout | ផ្នែក 3.5.2៖ Dropout កាត់បន្ថយ Overfitting ដោយលុប Units ចៃដន្យ ហើយប្រើតែពេល Training ប៉ុណ្ណោះ។ | not synthesized |
| l13 | dropout | នៅទីនេះ យើងដាក់ Dropout លើ Attention Weights ក្រោយគណនារួច ដែលជាវិធីទូទៅជាងគេ។ | not synthesized |
| l14 | dropout | ជាមួយ Dropout Rate 50% ពាក់កណ្ដាលត្រូវលុប ហើយតម្លៃដែលនៅសល់ត្រូវគុណនឹង 1 ÷ (1 − 0.5) = 2។ | not synthesized |
| l15 | code | ផ្នែក 3.5.3៖ Class CausalAttention បន្ថែម Dropout និង Mask ដែលចុះឈ្មោះជា Buffer។ | not synthesized |
| l16 | code | វាគាំទ្រ Batch៖ Input 2 × 6 × 3 ផ្ដល់ Context Vectors 2 × 6 × 2។ | not synthesized |
| l17 | code | register_buffer ធ្វើឲ្យ Mask ផ្លាស់ទៅ CPU ឬ GPU ជាមួយ Model ដោយស្វ័យប្រវត្តិ។ | not synthesized |
| l18 | recap | មេរៀនបន្ទាប់៖ 3.6 Extending Single-Head Attention to Multi-Head Attention។ | not synthesized |
