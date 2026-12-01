# Scene and effects plan: Lesson 3.5 (Hiding Future Words with Causal Attention)

**Visual identity:** “Theater Curtain”: wine-red stage with a dashes motif. A striped crimson curtain drops over the future (upper triangle) while visible weights glow mint. The title opens with curtains parting.

**Hands-on moment:** Trace: for the row “starts”, which words' weights survive the mask? (3.4 s think ring, cursor press with snap zoom, then the answer: Your, journey, starts.) The 6 × 6 mask then highlights row 3 with the diagonal as “self” and everything to its right as the future.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (curtains part), #13 Magazine Cover (Causal/Masked term), #12 Grid build (6 × 6 weights), #4 Snap Zoom (selection, renormalized row), #8 Growth Curve (e^x → 0 for −∞), #3 Frame Escape (dropped cells), #15 Zoom Through Cut (into the class), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 3.4 used a green card-index desk for Q/K/V. This lesson uses a wine-red theater whose curtain physically covers the future. The interaction is a row trace instead of a value prediction, and every matrix is the notebook's real seed-789 output.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 7.70 | មេរៀន 3.5៖ Hiding Future Words with Causal Attention។ ពេលទាយពាក្យបន្ទាប់ Model មិនត្រូវមើលពាក្យអនាគតឡើយ។ | #9 studio-reveal curtain |
| l02 | title | 7.70 | 8.47 | Causal Attention ឬ Masked Attention ជា Self-Attention ពិសេស ដែលអនុញ្ញាតឲ្យមើលតែ Tokens មុន និង Token បច្ចុប្បន្ន។ | #13 magazine-cover term |
| l03 | mask | 16.17 | 5.23 | ព្រោះ GPT បង្កើតអត្ថបទម្ដងមួយពាក្យ ការទាយនៅទីតាំងនីមួយៗ ត្រូវពឹងតែលើពាក្យមុនៗប៉ុណ្ណោះ។ | tokens reveal left to right |
| l04 | mask | 21.40 | 6.93 | ផ្នែក 3.5.1៖ យក Attention Weights ពី SelfAttention_v2 ហើយលុប Weights ខាងលើ Diagonal។ | #12 6x6 grid build |
| l05 | mask | 28.33 | 5.47 | torch.tril បង្កើត Mask ដែលមានលេខ 1 នៅលើ និងក្រោម Diagonal ហើយ 0 នៅខាងលើ។ | curtain drops on upper triangle |
| l06 | trace | 33.80 | 5.80 | សាកតាមដាន៖ សម្រាប់ជួរដេក starts តើ Attention Weights របស់ពាក្យណាខ្លះត្រូវរក្សាទុក? | question |
| h01 | trace | 39.60 | 3.40 | *(hold)* | think: which columns stay |
| h02 | trace | 43.00 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l07 | trace | 44.40 | 6.33 | ចម្លើយ៖ Your, journey និង starts។ ពាក្យ with, one, step នៅអនាគត ដូច្នេះត្រូវ Mask។ | row 3 traced |
| l08 | renorm | 50.73 | 5.93 | គុណ Weights នឹង Mask ធ្វើឲ្យខាងលើ Diagonal ក្លាយជា 0 ប៉ុន្តែជួរដេកលែងបូកស្មើ 1 ទៀតហើយ។ | row sums drop |
| l09 | renorm | 56.67 | 5.57 | យើងចែកជួរដេកនីមួយៗនឹងផលបូករបស់វា។ ជួរដេក journey ក្លាយជា 0.5517 និង 0.4483។ | #4 snap-zoom renormalized row |
| h03 | renorm | 62.23 | 4.80 | *(hold)* | reading: no information leakage |
| l10 | inf | 67.03 | 7.00 | វិធីល្អជាង៖ ដាក់ −∞ លើ Scores ខាងលើ Diagonal មុន Softmax ដោយប្រើ torch.triu និង masked_fill។ | -inf stamps |
| l11 | inf | 74.03 | 6.80 | Softmax ប្រែ −∞ ទៅជា 0 ព្រោះ e^−∞ = 0។ ជួរដេកនីមួយៗបូកស្មើ 1 ដោយស្វ័យប្រវត្តិ ហើយលទ្ធផលដូចមុនទាំងស្រុង។ | #8 growth-curve exp to zero |
| l12 | dropout | 80.83 | 6.80 | ផ្នែក 3.5.2៖ Dropout កាត់បន្ថយ Overfitting ដោយលុប Units ចៃដន្យ ហើយប្រើតែពេល Training ប៉ុណ្ណោះ។ | random holes |
| l13 | dropout | 87.63 | 5.40 | នៅទីនេះ យើងដាក់ Dropout លើ Attention Weights ក្រោយគណនារួច ដែលជាវិធីទូទៅជាងគេ។ | dropout on weights |
| l14 | dropout | 93.03 | 6.33 | ជាមួយ Dropout Rate 50% ពាក់កណ្ដាលត្រូវលុប ហើយតម្លៃដែលនៅសល់ត្រូវគុណនឹង 1 ÷ (1 − 0.5) = 2។ | #3 frame-escape dropped cells |
| h04 | dropout | 99.37 | 4.40 | *(hold)* | reading: GPT uses 0.1 or 0.2 |
| l15 | code | 103.77 | 6.23 | ផ្នែក 3.5.3៖ Class CausalAttention បន្ថែម Dropout និង Mask ដែលចុះឈ្មោះជា Buffer។ | #15 zoom-through-cut into class |
| l16 | code | 110.00 | 5.47 | វាគាំទ្រ Batch៖ Input 2 × 6 × 3 ផ្ដល់ Context Vectors 2 × 6 × 2។ | batch stack |
| l17 | code | 115.47 | 5.80 | register_buffer ធ្វើឲ្យ Mask ផ្លាស់ទៅ CPU ឬ GPU ជាមួយ Model ដោយស្វ័យប្រវត្តិ។ | mask rides along |
| h05 | recap | 121.27 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l18 | recap | 125.87 | 6.33 | មេរៀនបន្ទាប់៖ 3.6 Extending Single-Head Attention to Multi-Head Attention។ | next chip |
