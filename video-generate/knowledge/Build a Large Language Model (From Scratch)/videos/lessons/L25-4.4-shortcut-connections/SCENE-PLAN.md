# Scene and effects plan: Lesson 4.4 (Adding Shortcut Connections)

**Visual identity:** “Bypass Plumbing”: slate pipework with a rails motif. Amber dashes show the gradient flowing through a layer box, and a lime bypass pipe arcs over the layer into a “+” junction. Gradient bars use a log scale with dashed ghosts of the no-shortcut values.

**Hands-on moment:** Predict layer 1 mean |grad| with shortcuts. Options are 0.00002 (smaller), 0.0002 (same) and 0.22 (much larger). (3.4 s think ring, cursor press with snap zoom, then the answer: about 0.2217.) The real bars then rise over the dashed no-shortcut ghosts.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (bypass pipe draws in the title), #8 Growth Curve (gradient flow fades layer by layer), #13 Magazine Cover (+ junction), #11 Paper Cutout (five layer cards), #18 Digital Zoom (tiny gradient bars; code line), #4 Snap Zoom (selection), #7 Zoom Portal (bars with shortcuts), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 4.3 plotted function curves. This lesson turns gradient flow into plumbing, with a bypass pipe, and compares real gradient magnitudes on a log scale.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 6.87 | មេរៀន 4.4៖ Adding Shortcut Connections។ ផ្លូវកាត់តូចមួយ ដែលជួយឲ្យ Deep Networks អាចរៀនបាន។ | #9 studio-reveal bypass pipe |
| l02 | why | 6.87 | 8.63 | ពេល Network កាន់តែជ្រៅ Gradients ដែលហូរថយក្រោយកំឡុង Training អាចកាន់តែតូច រហូតស្ទើរតែបាត់។ នេះហៅថា Vanishing Gradient Problem។ | #8 growth-curve fading flow |
| l03 | short | 15.50 | 8.17 | Shortcut Connection ឬ Skip Connection ឬ Residual Connection បូក Input នៃស្រទាប់មួយ ទៅនឹង Output របស់វា។ | #13 magazine-cover plus node |
| l04 | short | 23.67 | 7.47 | វាបង្កើតផ្លូវជំនួសមួយ ឲ្យ Gradient ហូរកាត់ស្រទាប់បាន។ គំនិតនេះមកពី Residual Networks ក្នុង Computer Vision។ | bypass flow |
| l05 | demo | 31.13 | 8.23 | ឧទាហរណ៍៖ Network មួយមាន 5 Layers។ Layer នីមួយៗមាន Linear Layer និង GELU ដោយមាន Sizes 3, 3, 3, 3, 3 និង 1។ | #11 paper-cutout layers |
| l06 | demo | 39.37 | 6.70 | Input គឺ [1, 0, −1] ហើយ Target គឺ 0។ យើងគណនា Loss រួចហៅ backward ដើម្បីរក Gradients។ | backward arrow |
| l07 | demo | 46.07 | 5.93 | បន្ទាប់មក យើងមើល Mean នៃតម្លៃដាច់ខាតរបស់ Gradients នៃ Weights ក្នុង Layer នីមួយៗ។ | abs-mean chip |
| h01 | demo | 52.00 | 3.60 | *(hold)* | reading: MSELoss target 0 |
| l08 | nosc | 55.60 | 8.40 | គ្មាន Shortcut៖ Layer ចុងក្រោយមាន 0.0050 ប៉ុន្តែ Layer ទីមួយមានតែ 0.0002 ប៉ុណ្ណោះ។ Gradient កាន់តែតូច ពេលហូរទៅ Layer ដំបូងៗ។ | #18 digital-zoom tiny bars |
| l09 | predict | 64.00 | 5.87 | សាកទាយ៖ បើបន្ថែម Shortcut Connections តើ Gradient នៃ Layer ទីមួយនឹងទៅជាយ៉ាងណា? | question |
| h02 | predict | 69.87 | 3.40 | *(hold)* | think |
| h03 | predict | 73.27 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l10 | sc | 74.67 | 6.47 | ចម្លើយ៖ ធំជាងមុនច្រើន គឺប្រហែល 0.2217។ Gradients មិនបាត់ទៀតទេ ហើយ Layer ចុងក្រោយមាន 1.3259។ | #7 zoom-portal bars rise |
| h04 | sc | 81.13 | 4.00 | *(hold)* | reading: about 1,100 times larger |
| l11 | code | 85.13 | 9.10 | ក្នុងកូដ យើងគ្រាន់តែសរសេរ x = x + layer_output ពេល Shapes ត្រូវគ្នា។ Layer ចុងក្រោយ 3 ទៅ 1 មាន Shape ខុសគ្នា ដូច្នេះគ្មាន Shortcut ទេ។ | #18 digital-zoom code line |
| l12 | code | 94.23 | 7.87 | Shortcut Connections នឹងត្រូវដាក់ក្នុង Transformer Block នៃ GPT ដើម្បីឲ្យការ Training Model ធំៗមានស្ថេរភាព។ | block preview |
| h05 | recap | 102.10 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l13 | recap | 106.70 | 6.80 | មេរៀនបន្ទាប់៖ 4.5 Connecting Attention and Linear Layers in a Transformer Block។ | next chip |
