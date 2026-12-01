# Scene and effects plan: Lesson 3.4 (Implementing Self-Attention with Trainable Weights)

**Visual identity:** “Card Index Desk”: forest-green desk with a ruled-paper motif. Query is an orange search slip, Keys are blue drawer labels and Values are green drawer contents. Weight matrices appear as cream paper cards.

**Hands-on moment:** Predict: after dividing the scores by √2, does journey's top weight go up, go down or stay the same? (3.4 s think ring, cursor press with snap zoom, then the answer: down, 0.2507 → 0.2264.) The bars morph from softmax(ω) to softmax(ω/√2), followed by why: large dot products make softmax step-like, which gives small gradients.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (title), #13 Magazine Cover (Scaled Dot-Product Attention), #11 Paper Cutout (W_q, W_k, W_v cards), #18 Digital Zoom (q2 value), #7 Zoom Portal (card catalog), #8 Growth Curve (score bars, flattening bars), #4 Snap Zoom (selection, matched value), #15 Zoom Through Cut (into the class code), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 3.3 used a graphite mixing desk with faders and no weights. This lesson uses a green card-index desk that visualizes Q/K/V as a search slip, labels and contents. The interaction moves from finding the top weight to predicting what scaling does.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 8.23 | មេរៀន 3.4៖ Implementing Self-Attention with Trainable Weights។ ឥឡូវ Self-Attention អាចរៀនពី Data បាន។ | #9 studio-reveal card index |
| l02 | title | 8.23 | 9.10 | នេះជា Self-Attention ដែលប្រើក្នុង Transformer ដើម GPT Models និង LLM ពេញនិយមភាគច្រើន។ គេហៅវាថា Scaled Dot-Product Attention។ | #13 magazine-cover term |
| l03 | title | 17.33 | 7.80 | គំនិតនៅដដែល៖ Context Vector ជា Weighted Sum។ ភាពខុសគ្នាធំ គឺមាន Weight Matrices ដែលត្រូវកែប្រែពេល Training។ | before/after chip |
| l04 | qkv | 25.13 | 5.70 | ផ្នែក 3.4.1៖ យើងមាន Trainable Weight Matrices បី៖ W_q, W_k និង W_v។ | #11 paper-cutout three matrices |
| l05 | qkv | 30.83 | 5.17 | គុណ Input x នីមួយៗជាមួយពួកវា ដើម្បីបាន Query q, Key k និង Value v។ | x splits into q k v |
| l06 | qkv | 36.00 | 6.33 | ឧទាហរណ៍នេះ d_in = 3 និង d_out = 2។ ក្នុង GPT ជាធម្មតាវាស្មើគ្នា តែទីនេះដាក់ខុសគ្នា ដើម្បីងាយតាមដាន។ | 3D to 2D |
| l07 | qkv | 42.33 | 9.00 | ជាមួយ torch.manual_seed(123) Query របស់ journey គឺ q2 = [0.4306, 1.4551]។ Keys និង Values ទាំងអស់មាន Shape 6 × 2។ | #18 digital-zoom q2 |
| h01 | qkv | 51.33 | 4.20 | *(hold)* | reading: requires_grad |
| l08 | names | 55.53 | 5.57 | ឈ្មោះ Query, Key, Value មកពី Information Retrieval និង Database។ | #7 zoom-portal card catalog |
| l09 | names | 61.10 | 6.33 | Query ដូចពាក្យស្វែងរក។ Key ដូចស្លាកសម្រាប់ផ្គូផ្គង និងរក។ Value គឺខ្លឹមសារពិត ដែលយើងយកមកប្រើ។ | search slip matches drawer |
| l10 | scores | 67.43 | 6.87 | Attention Score គឺ Dot Product រវាង Query និង Key នីមួយៗ។ ω22 = q2 · k2 = 1.8524។ | q meets keys |
| l11 | scores | 74.30 | 7.40 | សម្រាប់ Query journey Scores ទាំងប្រាំមួយគឺ 1.2705, 1.8524, 1.8111, 1.0795, 0.5577 និង 1.5440។ | #8 growth-curve score bars |
| l12 | scale | 81.70 | 6.40 | មុន Softmax យើងចែក Scores នឹងឫសការេនៃ Dimension របស់ Keys៖ √d_k = √2 ≈ 1.4142។ | divide by sqrt |
| l13 | predict | 88.10 | 5.57 | សាកទាយ៖ ក្រោយចែកនឹង √2 តើ Weight ខ្ពស់ជាងគេរបស់ journey កើនឡើង ថយចុះ ឬនៅដដែល? | question |
| h02 | predict | 93.67 | 3.40 | *(hold)* | think: up, down, same |
| h03 | predict | 97.07 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l14 | predict | 98.47 | 5.63 | ចម្លើយ៖ ថយចុះ ពី 0.2507 មក 0.2264។ Scaling ធ្វើឲ្យ Weights រាបស្មើជាងមុន។ | bars flatten |
| l15 | predict | 104.10 | 8.57 | ហេតុអ្វី? ពេល Dimension ធំ Dot Products ធំខ្លាំង ហើយ Softmax ប្រែដូច Step Function ដែលធ្វើឲ្យ Gradients តូចពេក និងរៀនយឺត។ | step function warning |
| l16 | context | 112.67 | 5.57 | ជំហានចុងក្រោយ៖ z2 ជា Weighted Sum នៃ Values ដែលស្មើ [0.3061, 0.8210]។ | values pour into z2 |
| h04 | context | 118.23 | 5.00 | *(hold)* | reading: weight parameters vs attention weights |
| l17 | code | 123.23 | 5.87 | ផ្នែក 3.4.2៖ យើងដាក់ជំហានទាំងអស់ក្នុង Class SelfAttention_v1 ដែលជា nn.Module។ | #15 zoom-through-cut into class |
| l18 | code | 129.10 | 10.33 | forward គណនា Keys, Queries, Values រួច Scores, Softmax ដែលបាន Scale និង Context Vectors។ Output មាន Shape 6 × 2 ហើយជួរដេកទី 2 គឺ z2។ | lines highlight |
| l19 | code | 139.43 | 10.23 | SelfAttention_v2 ប្រើ nn.Linear ដោយបិទ Bias។ វាស្មើ Matrix Multiplication តែមាន Weight Initialization ល្អជាង ធ្វើឲ្យ Training មានស្ថេរភាព។ | swap Parameter to Linear |
| l20 | code | 149.67 | 5.33 | v1 និង v2 ផ្ដល់លទ្ធផលខុសគ្នា ព្រោះ Weights ដំបូងខុសគ្នា មិនមែនព្រោះការគណនាខុសទេ។ | two outputs side by side |
| h05 | recap | 155.00 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l21 | recap | 159.60 | 5.23 | មេរៀនបន្ទាប់៖ 3.5 Hiding Future Words with Causal Attention។ | next chip |
