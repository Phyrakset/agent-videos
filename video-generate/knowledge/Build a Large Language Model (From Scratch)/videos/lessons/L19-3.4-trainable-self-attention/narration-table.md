# Narration table: Lesson 3.4 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 3.4៖ Implementing Self-Attention with Trainable Weights។ ឥឡូវ Self-Attention អាចរៀនពី Data បាន។ | not synthesized |
| l02 | title | នេះជា Self-Attention ដែលប្រើក្នុង Transformer ដើម GPT Models និង LLM ពេញនិយមភាគច្រើន។ គេហៅវាថា Scaled Dot-Product Attention។ | not synthesized |
| l03 | title | គំនិតនៅដដែល៖ Context Vector ជា Weighted Sum។ ភាពខុសគ្នាធំ គឺមាន Weight Matrices ដែលត្រូវកែប្រែពេល Training។ | not synthesized |
| l04 | qkv | ផ្នែក 3.4.1៖ យើងមាន Trainable Weight Matrices បី៖ W_q, W_k និង W_v។ | not synthesized |
| l05 | qkv | គុណ Input x នីមួយៗជាមួយពួកវា ដើម្បីបាន Query q, Key k និង Value v។ | not synthesized |
| l06 | qkv | ឧទាហរណ៍នេះ d_in = 3 និង d_out = 2។ ក្នុង GPT ជាធម្មតាវាស្មើគ្នា តែទីនេះដាក់ខុសគ្នា ដើម្បីងាយតាមដាន។ | not synthesized |
| l07 | qkv | ជាមួយ torch.manual_seed(123) Query របស់ journey គឺ q2 = [0.4306, 1.4551]។ Keys និង Values ទាំងអស់មាន Shape 6 × 2។ | not synthesized |
| l08 | names | ឈ្មោះ Query, Key, Value មកពី Information Retrieval និង Database។ | not synthesized |
| l09 | names | Query ដូចពាក្យស្វែងរក។ Key ដូចស្លាកសម្រាប់ផ្គូផ្គង និងរក។ Value គឺខ្លឹមសារពិត ដែលយើងយកមកប្រើ។ | not synthesized |
| l10 | scores | Attention Score គឺ Dot Product រវាង Query និង Key នីមួយៗ។ ω22 = q2 · k2 = 1.8524។ | not synthesized |
| l11 | scores | សម្រាប់ Query journey Scores ទាំងប្រាំមួយគឺ 1.2705, 1.8524, 1.8111, 1.0795, 0.5577 និង 1.5440។ | not synthesized |
| l12 | scale | មុន Softmax យើងចែក Scores នឹងឫសការេនៃ Dimension របស់ Keys៖ √d_k = √2 ≈ 1.4142។ | not synthesized |
| l13 | predict | សាកទាយ៖ ក្រោយចែកនឹង √2 តើ Weight ខ្ពស់ជាងគេរបស់ journey កើនឡើង ថយចុះ ឬនៅដដែល? | not synthesized |
| l14 | predict | ចម្លើយ៖ ថយចុះ ពី 0.2507 មក 0.2264។ Scaling ធ្វើឲ្យ Weights រាបស្មើជាងមុន។ | not synthesized |
| l15 | predict | ហេតុអ្វី? ពេល Dimension ធំ Dot Products ធំខ្លាំង ហើយ Softmax ប្រែដូច Step Function ដែលធ្វើឲ្យ Gradients តូចពេក និងរៀនយឺត។ | not synthesized |
| l16 | context | ជំហានចុងក្រោយ៖ z2 ជា Weighted Sum នៃ Values ដែលស្មើ [0.3061, 0.8210]។ | not synthesized |
| l17 | code | ផ្នែក 3.4.2៖ យើងដាក់ជំហានទាំងអស់ក្នុង Class SelfAttention_v1 ដែលជា nn.Module។ | not synthesized |
| l18 | code | forward គណនា Keys, Queries, Values រួច Scores, Softmax ដែលបាន Scale និង Context Vectors។ Output មាន Shape 6 × 2 ហើយជួរដេកទី 2 គឺ z2។ | not synthesized |
| l19 | code | SelfAttention_v2 ប្រើ nn.Linear ដោយបិទ Bias។ វាស្មើ Matrix Multiplication តែមាន Weight Initialization ល្អជាង ធ្វើឲ្យ Training មានស្ថេរភាព។ | not synthesized |
| l20 | code | v1 និង v2 ផ្ដល់លទ្ធផលខុសគ្នា ព្រោះ Weights ដំបូងខុសគ្នា មិនមែនព្រោះការគណនាខុសទេ។ | not synthesized |
| l21 | recap | មេរៀនបន្ទាប់៖ 3.5 Hiding Future Words with Causal Attention។ | not synthesized |
