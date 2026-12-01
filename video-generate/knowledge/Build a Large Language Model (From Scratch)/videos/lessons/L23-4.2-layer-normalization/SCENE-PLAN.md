# Scene and effects plan: Lesson 4.2 (Normalizing Activations with Layer Normalization)

**Visual identity:** “Spirit Level Workshop”: sage-green bench with a rings motif. A spirit-level bubble settles in the title. Copper bars sit around a sky-blue zero line, with a gold mean line.

**Hands-on moment:** Predict: after (x − mean)/std, what are each row's mean and variance? Options are 0.1324/0.0231, 0/1 and 1/0. (3.4 s think ring, cursor press with snap zoom, then the answer: 0 and 1.) The real bars then re-center around zero (0.2260 → 0.6159, 0 → −0.8719).

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (spirit level settles), #8 Growth Curve (wild bars calm down; mean line), #13 Magazine Cover (LayerNorm badge), #11 Paper Cutout (Linear + ReLU cards), #4 Snap Zoom (selection), #18 Digital Zoom (eps line), #7 Zoom Portal (LayerNorm vs BatchNorm), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 4.1 used a blueprint skeleton. This lesson uses a workshop spirit level that turns the goal (centered, unit variance) into something you can see. The interaction predicts a statistic rather than a shape, and the bars morph from raw to normalized.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 8.17 | មេរៀន 4.2៖ Normalizing Activations with Layer Normalization។ ធ្វើយ៉ាងណាឲ្យ Training មានស្ថេរភាព និងលឿនជាងមុន? | #9 studio-reveal spirit level |
| l02 | why | 8.17 | 8.00 | Deep Neural Networks ច្រើនស្រទាប់ អាចជួបបញ្ហា Vanishing ឬ Exploding Gradients ដែលធ្វើឲ្យ Training មិនស្ថេរ។ | gradient bars wobble |
| l03 | why | 16.17 | 7.33 | Layer Normalization ឬ LayerNorm កែ Outputs នៃស្រទាប់មួយ ឲ្យមាន Mean ស្មើ 0 និង Variance ស្មើ 1។ | #13 magazine-cover LayerNorm |
| l04 | why | 23.50 | 7.93 | ក្នុង GPT វាត្រូវដាក់មុន និងក្រោយ Multi-Head Attention ក្នុង Transformer Block ហើយមុន Output Layer ចុងក្រោយ។ | placement map |
| l05 | demo | 31.43 | 7.23 | ឧទាហរណ៍៖ Batch មាន 2 Inputs ដែលមាន 5 Features ឆ្លងកាត់ Linear Layer និង ReLU ទៅជា 6 Outputs។ | #11 paper-cutout layer |
| l06 | demo | 38.67 | 4.10 | ReLU ប្ដូរតម្លៃអវិជ្ជមានទៅជា 0។ ជួរដេកទីមួយមាន 0 ចំនួនបី។ | zeros pop |
| l07 | demo | 42.77 | 7.70 | Mean របស់ជួរដេកទីមួយគឺ 0.1324 និង Variance គឺ 0.0231។ ជួរដេកទីពីរមាន Mean 0.2170 និង Variance 0.0398។ | #8 growth-curve mean line |
| h01 | demo | 50.47 | 4.00 | *(hold)* | reading: dim=-1 per row |
| l08 | predict | 54.47 | 6.93 | សាកទាយ៖ ក្រោយដក Mean ហើយចែកនឹង Standard Deviation តើជួរដេកនីមួយៗមាន Mean និង Variance ប៉ុន្មាន? | question |
| h02 | predict | 61.40 | 3.40 | *(hold)* | think |
| h03 | predict | 64.80 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l09 | predict | 66.20 | 6.47 | ចម្លើយ៖ Mean 0 និង Variance 1។ ឧទាហរណ៍ 0.2260 ក្លាយជា 0.6159 ហើយ 0 ក្លាយជា −0.8719។ | bars recenter |
| l10 | cls | 72.67 | 6.93 | យើងដាក់គំនិតនេះក្នុង Class LayerNorm។ eps តូចមួយ 1e-5 ត្រូវបូកនឹង Variance ដើម្បីជៀសវាងការចែកនឹងសូន្យ។ | #18 digital-zoom eps |
| l11 | cls | 79.60 | 8.23 | LayerNorm មាន Trainable Parameters ពីរ៖ scale និង shift។ ដំបូង scale = 1 និង shift = 0 ដូច្នេះគ្មានឥទ្ធិពលទេ។ | dials |
| l12 | cls | 87.83 | 6.40 | ពេល Training Model អាចកែ scale និង shift បើវាជួយឲ្យ Model ធ្វើការល្អជាងលើ Data របស់វា។ | dials turn |
| l13 | cls | 94.23 | 7.63 | យើងប្រើ unbiased=False ពោលគឺចែកនឹង n មិនមែន n − 1 ដើម្បីត្រូវគ្នានឹង GPT-2 ដើម។ ពេល n = 768 ភាពខុសគ្នាតិចតួចណាស់។ | n vs n-1 |
| h04 | cls | 101.87 | 4.00 | *(hold)* | reading: variance 0.9995 due to eps |
| l14 | compare | 105.87 | 8.10 | LayerNorm ខុសពី Batch Normalization៖ វា Normalize តាម Features នៃ Input នីមួយៗ ដូច្នេះមិនពឹងលើទំហំ Batch ឡើយ។ | #7 zoom-portal row vs column |
| h05 | compare | 113.97 | 5.40 | *(hold)* | reading: LayerNorm vs BatchNorm contrast |
| h06 | recap | 119.37 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l15 | recap | 123.97 | 6.47 | មេរៀនបន្ទាប់៖ 4.3 Implementing a Feed Forward Network with GELU Activations។ | next chip |
