# Narration table: Lesson 4.4 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 4.4៖ Adding Shortcut Connections។ ផ្លូវកាត់តូចមួយ ដែលជួយឲ្យ Deep Networks អាចរៀនបាន។ | not synthesized |
| l02 | why | ពេល Network កាន់តែជ្រៅ Gradients ដែលហូរថយក្រោយកំឡុង Training អាចកាន់តែតូច រហូតស្ទើរតែបាត់។ នេះហៅថា Vanishing Gradient Problem។ | not synthesized |
| l03 | short | Shortcut Connection ឬ Skip Connection ឬ Residual Connection បូក Input នៃស្រទាប់មួយ ទៅនឹង Output របស់វា។ | not synthesized |
| l04 | short | វាបង្កើតផ្លូវជំនួសមួយ ឲ្យ Gradient ហូរកាត់ស្រទាប់បាន។ គំនិតនេះមកពី Residual Networks ក្នុង Computer Vision។ | not synthesized |
| l05 | demo | ឧទាហរណ៍៖ Network មួយមាន 5 Layers។ Layer នីមួយៗមាន Linear Layer និង GELU ដោយមាន Sizes 3, 3, 3, 3, 3 និង 1។ | not synthesized |
| l06 | demo | Input គឺ [1, 0, −1] ហើយ Target គឺ 0។ យើងគណនា Loss រួចហៅ backward ដើម្បីរក Gradients។ | not synthesized |
| l07 | demo | បន្ទាប់មក យើងមើល Mean នៃតម្លៃដាច់ខាតរបស់ Gradients នៃ Weights ក្នុង Layer នីមួយៗ។ | not synthesized |
| l08 | nosc | គ្មាន Shortcut៖ Layer ចុងក្រោយមាន 0.0050 ប៉ុន្តែ Layer ទីមួយមានតែ 0.0002 ប៉ុណ្ណោះ។ Gradient កាន់តែតូច ពេលហូរទៅ Layer ដំបូងៗ។ | not synthesized |
| l09 | predict | សាកទាយ៖ បើបន្ថែម Shortcut Connections តើ Gradient នៃ Layer ទីមួយនឹងទៅជាយ៉ាងណា? | not synthesized |
| l10 | sc | ចម្លើយ៖ ធំជាងមុនច្រើន គឺប្រហែល 0.2217។ Gradients មិនបាត់ទៀតទេ ហើយ Layer ចុងក្រោយមាន 1.3259។ | not synthesized |
| l11 | code | ក្នុងកូដ យើងគ្រាន់តែសរសេរ x = x + layer_output ពេល Shapes ត្រូវគ្នា។ Layer ចុងក្រោយ 3 ទៅ 1 មាន Shape ខុសគ្នា ដូច្នេះគ្មាន Shortcut ទេ។ | not synthesized |
| l12 | code | Shortcut Connections នឹងត្រូវដាក់ក្នុង Transformer Block នៃ GPT ដើម្បីឲ្យការ Training Model ធំៗមានស្ថេរភាព។ | not synthesized |
| l13 | recap | មេរៀនបន្ទាប់៖ 4.5 Connecting Attention and Linear Layers in a Transformer Block។ | not synthesized |
