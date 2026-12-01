# Scene and effects plan: Lesson 4.6 (Coding the GPT Model)

**Visual identity:** “Observatory Tower”: a deep-teal night with a dots motif. A layered tower rises from lavender embeddings through 12 mint transformer floors that fill one by one, up to a gold final norm and a coral output head. Parameter and memory counters roll on large mono numerals.

**Hands-on moment:** Predict the total parameter count. Options are 85 million, 124 million and 163 million. (3.4 s think ring, cursor press with snap zoom, then the answer: 163,009,536.) Weight tying then explains the “124M” name as the counter rolls down by 38,597,376 to 124,412,160.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (tower floors), #8 Growth Curve (tower builds, 12 blocks fill), #13 Magazine Cover (50,257 logits badge), #11 Paper Cutout (token chips), #4 Snap Zoom (selection), #18 Digital Zoom (parameter counter), #7 Zoom Portal (memory), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 4.5 assembled a single block. This lesson stacks twelve of them into a full tower and turns the parameter puzzle (163M vs 124M) into the interaction.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 7.33 | មេរៀន 4.6៖ Coding the GPT Model។ ឥឡូវយើងដាក់ Transformer Blocks ចូលទៅក្នុង GPT Model ពេញលេញមួយ។ | #9 studio-reveal tower |
| l02 | arch | 7.33 | 7.47 | GPTModel ចាប់ផ្ដើមដោយ Token Embedding និង Positional Embedding ដែលបូកបញ្ចូលគ្នា រួចឆ្លងកាត់ Dropout។ | #8 growth-curve tower build |
| l03 | arch | 14.80 | 6.40 | បន្ទាប់មក Transformer Blocks ចំនួន 12 តម្រៀបតាមលំដាប់ ហើយបន្ទាប់ពីនោះមាន Final LayerNorm។ | 12 blocks stack |
| l04 | arch | 21.20 | 8.40 | ចុងក្រោយ Linear Output Head បំប្លែង Vector 768 នីមួយៗ ទៅជា Logits 50,257 គឺមួយសម្រាប់ Token នីមួយៗក្នុង Vocabulary។ | #13 magazine-cover out_head |
| l05 | demo | 29.60 | 7.87 | យើងសាកជាមួយ Batch ដែលមានអត្ថបទពីរ៖ Every effort moves you និង Every day holds a ដែលនីមួយៗមាន 4 Tokens។ | #11 paper-cutout token chips |
| l06 | demo | 37.47 | 5.80 | Input មាន shape (2, 4) ហើយ Output Logits មាន shape (2, 4, 50257)។ | logits shape |
| h01 | demo | 43.27 | 3.60 | *(hold)* | reading: token IDs |
| l07 | predict | 46.87 | 4.10 | សាកទាយ៖ តើ GPTModel នេះមាន Parameters សរុបប៉ុន្មាន? | question |
| h02 | predict | 50.97 | 3.40 | *(hold)* | think |
| h03 | predict | 54.37 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l08 | tying | 55.77 | 4.40 | ចម្លើយ៖ 163,009,536 គឺប្រហែល 163 លាន មិនមែន 124 លានទេ! | #18 digital-zoom count |
| l09 | tying | 60.17 | 7.33 | មូលហេតុគឺ Weight Tying។ GPT-2 ដើមប្រើ Weights របស់ Token Embedding ម្ដងទៀតសម្រាប់ Output Layer។ | tie link |
| l10 | tying | 67.50 | 7.47 | Layers ទាំងពីរមាន shape (50257, 768) ពោលគឺ 38,597,376 Parameters។ បើដកមួយចេញ នៅសល់ 124,412,160។ | subtract |
| l11 | tying | 74.97 | 7.00 | ប៉ុន្តែក្នុងសៀវភៅនេះ យើងរក្សា Layers ទាំងពីរដាច់ដោយឡែក ព្រោះវាជួយឲ្យ Training និង Model Performance ល្អជាង។ | separate layers |
| l12 | memory | 81.97 | 6.57 | Model នេះត្រូវការ Memory ប្រហែល 621.83 MB បើ Parameter នីមួយៗជា float32 ទំហំ 4 bytes។ | #7 zoom-portal memory |
| h04 | memory | 88.53 | 4.00 | *(hold)* | reading: memory arithmetic |
| h05 | recap | 92.53 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l13 | recap | 97.13 | 3.23 | មេរៀនបន្ទាប់៖ 4.7 Generating Text។ | next chip |
