# Scene and effects plan: Lesson 4.5 (Connecting Attention and Linear Layers in a Transformer Block)

**Visual identity:** “Assembly Line”: a warm graphite factory floor with a hex motif. Module cards (LN, MHA, FF, +) slide together in the title. The block diagram lights up stage by stage, with orange shortcut rails drawing around each half.

**Hands-on moment:** Predict the block output shape for x of shape (2, 4, 768). Options are (2, 4, 768), (2, 4, 3072) and (2, 768). (3.4 s think ring, cursor press with snap zoom, then the answer: (2, 4, 768).) The tokens then glow as context vectors.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (modules assemble), #11 Paper Cutout (12 block cards), #8 Growth Curve (block path lights up; rails draw), #13 Magazine Cover (Pre-LN badge), #7 Zoom Portal (two roles), #4 Snap Zoom (selection), #18 Digital Zoom (parameter count), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lessons 4.2–4.4 each built one component. This lesson is an assembly line that joins them all and shows the full data path, the two shortcut rails and the parameter budget.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 8.00 | មេរៀន 4.5៖ Connecting Attention and Linear Layers in a Transformer Block។ ឥឡូវយើងផ្គុំគ្រឿងទាំងអស់ចូលគ្នា។ | #9 studio-reveal block assembly |
| l02 | why | 8.00 | 7.93 | Transformer Block គឺជាគ្រឿងផ្សំស្នូលរបស់ GPT។ ក្នុង GPT-2 ទំហំ 124 Million វាត្រូវបានធ្វើម្ដងហើយម្ដងទៀតចំនួន 12 ដង។ | #11 paper-cutout 12 blocks |
| l03 | why | 15.93 | 9.10 | វាផ្គុំ Multi-Head Attention, LayerNorm, Dropout, Feed Forward Network ជាមួយ GELU និង Shortcut Connections ចូលគ្នា។ | parts fly in |
| l04 | flow | 25.03 | 7.33 | ផ្នែកទីមួយ៖ LayerNorm បន្ទាប់មក Multi-Head Attention និង Dropout រួចបូក Input ដើមតាម Shortcut។ | #8 growth-curve path one |
| l05 | flow | 32.37 | 6.33 | ផ្នែកទីពីរ៖ LayerNorm បន្ទាប់មក Feed Forward និង Dropout ហើយបូក Shortcut ម្ដងទៀត។ | path two |
| l06 | flow | 38.70 | 10.33 | ការដាក់ LayerNorm មុន Attention និង Feed Forward ហៅថា Pre-LayerNorm។ Transformer ដើមប្រើ Post-LayerNorm ដែលច្រើនតែធ្វើឲ្យ Training មិនសូវល្អ។ | #13 magazine-cover Pre-LN |
| l07 | roles | 49.03 | 7.70 | Attention វិភាគទំនាក់ទំនងរវាង Tokens ក្នុង Sequence។ Feed Forward កែប្រែទិន្នន័យនៅ Position នីមួយៗដាច់ដោយឡែក។ | #7 zoom-portal roles |
| h01 | roles | 56.73 | 4.00 | *(hold)* | reading: across tokens vs per token |
| l08 | predict | 60.73 | 6.80 | សាកទាយ៖ Input មាន shape (2, 4, 768)។ តើ Output នៃ Transformer Block មាន shape អ្វី? | question |
| h02 | predict | 67.53 | 3.40 | *(hold)* | think |
| h03 | predict | 70.93 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l09 | shape | 72.33 | 7.33 | ចម្លើយ៖ (2, 4, 768) ដូច Input។ Transformer Block រក្សា Shape ដើម ដូច្នេះយើងអាច Stack វាបន្តគ្នាបាន។ | shape match |
| l10 | shape | 79.67 | 7.57 | ទោះ Shape ដូចគ្នាក៏ដោយ Output Vector នីមួយៗឥឡូវជា Context Vector ដែលផ្ទុកព័ត៌មានពី Input Sequence ទាំងមូល។ | context glow |
| l11 | params | 87.23 | 7.10 | Transformer Block មួយមាន Parameters ចំនួន 7,085,568។ ប្រហែលពីរភាគបីស្ថិតនៅក្នុង Feed Forward។ | #18 digital-zoom count |
| h04 | params | 94.33 | 4.60 | *(hold)* | reading: breakdown and x12 |
| h05 | recap | 98.93 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l12 | recap | 103.53 | 3.63 | មេរៀនបន្ទាប់៖ 4.6 Coding the GPT Model។ | next chip |
