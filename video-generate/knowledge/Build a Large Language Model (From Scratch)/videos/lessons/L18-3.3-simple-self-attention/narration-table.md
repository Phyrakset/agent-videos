# Narration table: Lesson 3.3 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 3.3៖ Attending to Different Parts of the Input with Self-Attention។ លើកនេះ យើងគណនា Attention ពិតៗជាលើកដំបូង។ | not synthesized |
| l02 | title | ពាក្យ Self មានន័យថា Attention Weights ត្រូវគណនាដោយភ្ជាប់ទីតាំងផ្សេងៗ ក្នុង Input Sequence តែមួយ។ | not synthesized |
| l03 | title | វាខុសពី Attention បែបចាស់ ដែលផ្ដោតលើទំនាក់ទំនងរវាង Sequence ពីរ ដូចជា Input និង Output។ | not synthesized |
| l04 | inputs | ផ្នែក 3.3.1៖ ចាប់ផ្ដើមពី Self-Attention សាមញ្ញ ដែលគ្មាន Trainable Weights។ វាសម្រាប់ពន្យល់គំនិតប៉ុណ្ណោះ មិនមែនកំណែដែល Transformer ប្រើទេ។ | not synthesized |
| l05 | inputs | Input គឺប្រយោគ Your journey starts with one step ដែលបម្លែងជា Embedding Vectors 3 Dimensions រួចហើយ។ | not synthesized |
| l06 | inputs | គោលដៅ៖ គណនា Context Vector z សម្រាប់ Input នីមួយៗ។ Context Vector គឺជា Weighted Sum នៃ Inputs ទាំងអស់។ | not synthesized |
| l07 | inputs | វាធ្វើឲ្យតំណាងនៃពាក្យនីមួយៗ មានព័ត៌មានពីពាក្យផ្សេងទៀតក្នុងប្រយោគ។ | not synthesized |
| l08 | step1 | ជំហានទី 1៖ យក journey ជា Query x2 ហើយគណនា Dot Product ជាមួយ Input នីមួយៗ ដើម្បីបាន Attention Scores ω។ | not synthesized |
| l09 | step1 | Dot Product គឺគុណធាតុតាមទីតាំង រួចបូកបញ្ចូលគ្នា។ Your ជាមួយ journey ទទួលបាន 0.9544។ | not synthesized |
| l10 | step1 | Dot Product ធំ មានន័យថា Vectors ទាំងពីរស្រដៀងគ្នាខ្លាំង ដូច្នេះ Attend គ្នាខ្លាំង។ | not synthesized |
| l11 | step2 | ជំហានទី 2៖ Normalize Scores ឲ្យបូកស្មើ 1 ដើម្បីបាន Attention Weights។ | not synthesized |
| l12 | step2 | វិធីសាមញ្ញគឺចែកនឹងផលបូក ប៉ុន្តែក្នុងការអនុវត្ត គេប្រើ Softmax ព្រោះវាដោះស្រាយតម្លៃខ្លាំងៗបានល្អ និងមាន Gradient ល្អពេល Training។ | not synthesized |
| l13 | step2 | គួរប្រើ torch.softmax ជាជាង Softmax ដែលសរសេរខ្លួនឯង ព្រោះវាជៀសវាង Overflow និង Underflow។ | not synthesized |
| l14 | predict | សាកទាយ៖ សម្រាប់ Query journey តើពាក្យណាទទួល Attention Weight ខ្ពស់ជាងគេ? | not synthesized |
| l15 | predict | ចម្លើយ៖ journey ខ្លួនឯង 0.2379 ហើយជិតបំផុតគឺ starts 0.2333។ Weights ទាំងប្រាំមួយបូកស្មើ 1។ | not synthesized |
| l16 | step3 | ជំហានទី 3៖ គុណ Input នីមួយៗនឹង Attention Weight របស់វា រួចបូកទាំងអស់ ដើម្បីបាន Context Vector z2។ | not synthesized |
| l17 | step3 | លទ្ធផល z2 គឺ 0.4419, 0.6515, 0.5683។ | not synthesized |
| l18 | all | ផ្នែក 3.3.2៖ ឥឡូវគណនាសម្រាប់ Input ទាំងអស់ក្នុងពេលតែមួយ។ | not synthesized |
| l19 | all | Attention Scores ទាំងអស់ គឺ inputs @ inputs.T ដែលផ្ដល់ Matrix 6 × 6។ | not synthesized |
| l20 | all | torch.softmax ដោយ dim=-1 Normalize ជួរដេកនីមួយៗ ឲ្យបូកស្មើ 1។ | not synthesized |
| l21 | all | បន្ទាប់មក attn_weights @ inputs ផ្ដល់ Context Vectors ទាំង 6។ ជួរដេកទី 2 ដូចគ្នានឹង z2 ដែលយើងគណនាមុននេះ។ | not synthesized |
| l22 | recap | មេរៀនបន្ទាប់៖ 3.4 Implementing Self-Attention with Trainable Weights។ | not synthesized |
