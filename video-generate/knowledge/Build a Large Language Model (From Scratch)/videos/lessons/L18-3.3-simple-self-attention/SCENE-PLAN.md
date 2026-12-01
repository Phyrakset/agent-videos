# Scene and effects plan: Lesson 3.3 (Attending to Different Parts of the Input with Self-Attention)

**Visual identity:** “Mixing Desk”: graphite console with a hex motif. The query is coral, attention weights are mint faders that sum to 1, and context vectors are violet.

**Hands-on moment:** Predict: for the query “journey”, which word gets the highest attention weight: starts, journey or step? (3.4 s think ring, cursor press with snap zoom, then the answer: journey 0.2379, just above starts 0.2333.) The mixing desk then shows all six faders summing to 1.0000.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (title), #13 Magazine Cover (“self” = one sequence), #11 Paper Cutout (input rows, weighted rows), #18 Digital Zoom (dot-product terms), #8 Growth Curve (score bars and faders morphing from sum-normalization to softmax), #4 Snap Zoom (selection, z2), #7 Zoom Portal (into the 6 × 6 view), #12 Grid build (attention heat map), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 3.2 used a navy searchlight look with illustrative beams. This lesson uses a graphite mixing desk with every number taken from the author's notebook and recomputed. The faders turn “sum to 1” into something you can see.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 8.87 | មេរៀន 3.3៖ Attending to Different Parts of the Input with Self-Attention។ លើកនេះ យើងគណនា Attention ពិតៗជាលើកដំបូង។ | #9 studio-reveal mixing desk |
| l02 | title | 8.87 | 6.80 | ពាក្យ Self មានន័យថា Attention Weights ត្រូវគណនាដោយភ្ជាប់ទីតាំងផ្សេងៗ ក្នុង Input Sequence តែមួយ។ | #13 magazine-cover term Self |
| l03 | title | 15.67 | 6.23 | វាខុសពី Attention បែបចាស់ ដែលផ្ដោតលើទំនាក់ទំនងរវាង Sequence ពីរ ដូចជា Input និង Output។ | two sequences vs one |
| l04 | inputs | 21.90 | 9.00 | ផ្នែក 3.3.1៖ ចាប់ផ្ដើមពី Self-Attention សាមញ្ញ ដែលគ្មាន Trainable Weights។ វាសម្រាប់ពន្យល់គំនិតប៉ុណ្ណោះ មិនមែនកំណែដែល Transformer ប្រើទេ។ | section badge |
| l05 | inputs | 30.90 | 7.93 | Input គឺប្រយោគ Your journey starts with one step ដែលបម្លែងជា Embedding Vectors 3 Dimensions រួចហើយ។ | #11 paper-cutout rows |
| l06 | inputs | 38.83 | 7.80 | គោលដៅ៖ គណនា Context Vector z សម្រាប់ Input នីមួយៗ។ Context Vector គឺជា Weighted Sum នៃ Inputs ទាំងអស់។ | z placeholder |
| l07 | inputs | 46.63 | 4.10 | វាធ្វើឲ្យតំណាងនៃពាក្យនីមួយៗ មានព័ត៌មានពីពាក្យផ្សេងទៀតក្នុងប្រយោគ។ | info flows into z |
| l08 | step1 | 50.73 | 7.80 | ជំហានទី 1៖ យក journey ជា Query x2 ហើយគណនា Dot Product ជាមួយ Input នីមួយៗ ដើម្បីបាន Attention Scores ω។ | query beam |
| l09 | step1 | 58.53 | 6.00 | Dot Product គឺគុណធាតុតាមទីតាំង រួចបូកបញ្ចូលគ្នា។ Your ជាមួយ journey ទទួលបាន 0.9544។ | #18 digital-zoom on the products |
| l10 | step1 | 64.53 | 5.57 | Dot Product ធំ មានន័យថា Vectors ទាំងពីរស្រដៀងគ្នាខ្លាំង ដូច្នេះ Attend គ្នាខ្លាំង។ | score bars |
| h01 | step1 | 70.10 | 4.40 | *(hold)* | reading: six real scores |
| l11 | step2 | 74.50 | 5.47 | ជំហានទី 2៖ Normalize Scores ឲ្យបូកស្មើ 1 ដើម្បីបាន Attention Weights។ | faders |
| l12 | step2 | 79.97 | 7.87 | វិធីសាមញ្ញគឺចែកនឹងផលបូក ប៉ុន្តែក្នុងការអនុវត្ត គេប្រើ Softmax ព្រោះវាដោះស្រាយតម្លៃខ្លាំងៗបានល្អ និងមាន Gradient ល្អពេល Training។ | sum vs softmax |
| l13 | step2 | 87.83 | 6.63 | គួរប្រើ torch.softmax ជាជាង Softmax ដែលសរសេរខ្លួនឯង ព្រោះវាជៀសវាង Overflow និង Underflow។ | code chip |
| l14 | predict | 94.47 | 5.47 | សាកទាយ៖ សម្រាប់ Query journey តើពាក្យណាទទួល Attention Weight ខ្ពស់ជាងគេ? | question |
| h02 | predict | 99.93 | 3.40 | *(hold)* | think: highest weight |
| h03 | predict | 103.33 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l15 | predict | 104.73 | 6.57 | ចម្លើយ៖ journey ខ្លួនឯង 0.2379 ហើយជិតបំផុតគឺ starts 0.2333។ Weights ទាំងប្រាំមួយបូកស្មើ 1។ | answer + faders |
| l16 | step3 | 111.30 | 7.10 | ជំហានទី 3៖ គុណ Input នីមួយៗនឹង Attention Weight របស់វា រួចបូកទាំងអស់ ដើម្បីបាន Context Vector z2។ | #11 weighted rows slide into sum |
| l17 | step3 | 118.40 | 3.63 | លទ្ធផល z2 គឺ 0.4419, 0.6515, 0.5683។ | #4 snap-zoom z2 |
| l18 | all | 122.03 | 4.17 | ផ្នែក 3.3.2៖ ឥឡូវគណនាសម្រាប់ Input ទាំងអស់ក្នុងពេលតែមួយ។ | #7 zoom-portal to 6x6 |
| l19 | all | 126.20 | 5.70 | Attention Scores ទាំងអស់ គឺ inputs @ inputs.T ដែលផ្ដល់ Matrix 6 × 6។ | #12 grid build heatmap |
| l20 | all | 131.90 | 5.00 | torch.softmax ដោយ dim=-1 Normalize ជួរដេកនីមួយៗ ឲ្យបូកស្មើ 1។ | rows sum to 1 |
| l21 | all | 136.90 | 7.47 | បន្ទាប់មក attn_weights @ inputs ផ្ដល់ Context Vectors ទាំង 6។ ជួរដេកទី 2 ដូចគ្នានឹង z2 ដែលយើងគណនាមុននេះ។ | row 2 match |
| h04 | all | 144.37 | 4.40 | *(hold)* | reading: matmul replaces for-loops |
| h05 | recap | 148.77 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l22 | recap | 153.37 | 5.93 | មេរៀនបន្ទាប់៖ 3.4 Implementing Self-Attention with Trainable Weights។ | next chip |
