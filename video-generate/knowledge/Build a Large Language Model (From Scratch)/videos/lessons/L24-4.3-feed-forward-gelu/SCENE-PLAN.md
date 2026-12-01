# Scene and effects plan: Lesson 4.3 (Implementing a Feed Forward Network with GELU Activations)

**Visual identity:** “Smooth Curve Lab”: deep-indigo plotting desk with a waves motif. A teal GELU curve draws itself in the title. A magenta ReLU hinge sits beside it, gold highlights the negative dip, and an expand-and-contract funnel shows 768 → 3,072 → 768.

**Hands-on moment:** Predict GELU(−1). Options are 0, −0.159 and −1. (3.4 s think ring, cursor press with snap zoom, then the answer: about −0.159.) Both points are then plotted on the real curves, with ReLU(−1) = 0 next to GELU(−1) ≈ −0.159.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (GELU curve draws in the title), #11 Paper Cutout (ReLU and GELU cards; module bars), #13 Magazine Cover (GELU card), #18 Digital Zoom (tanh formula; parameter count), #8 Growth Curve (ReLU and GELU curves draw), #4 Snap Zoom (selection), #7 Zoom Portal (shapes in and out), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 4.2 used a spirit-level workshop with bars. This lesson is a plotting desk where real function curves are drawn, and the interaction predicts a function value rather than a statistic.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 9.33 | មេរៀន 4.3៖ Implementing a Feed Forward Network with GELU Activations។ ស្រទាប់តូចមួយក្នុង Transformer Block ដែលធ្វើការងារធំ។ | #9 studio-reveal curve lab |
| l02 | why | 9.33 | 7.87 | Activation Functions ជួយឲ្យ Neural Network រៀនទំនាក់ទំនងដែលមិនមែនជាបន្ទាត់ត្រង់។ ReLU គឺជាជម្រើសសាមញ្ញ និងពេញនិយម។ | #11 paper-cutout relu card |
| l03 | why | 17.20 | 5.87 | ប៉ុន្តែក្នុង LLMs ដូចជា GPT-2 គេប្រើ GELU ឬ Gaussian Error Linear Unit វិញ។ | #13 magazine-cover GELU |
| l04 | formula | 23.07 | 10.57 | GELU ពិតប្រាកដគឺ x គុណនឹង Φ(x) ដែល Φ ជា Cumulative Distribution Function នៃ Standard Gaussian។ GPT-2 ប្រើរូបមន្ត tanh ប្រហាក់ប្រហែល ដែលគណនាលឿនជាង។ | #18 digital-zoom formula |
| l05 | curve | 33.63 | 6.80 | មើលក្រាហ្វ៖ ReLU ស្មើ 0 ពេល x អវិជ្ជមាន ហើយបត់កែងនៅ 0។ GELU រលូនគ្រប់ទីកន្លែង ហើយមានតម្លៃអវិជ្ជមានតូចៗ។ | #8 growth-curve draw |
| l06 | curve | 40.43 | 7.33 | ដោយសារ GELU មិនស្មើ 0 សម្រាប់ x អវិជ្ជមាន Neurons ដែលទទួល Input អវិជ្ជមាន នៅតែអាចចូលរួមក្នុង Training បាន។ | negative dip glow |
| h01 | curve | 47.77 | 4.00 | *(hold)* | reading: GELU minimum |
| l07 | predict | 51.77 | 3.63 | សាកទាយ៖ បើ x ស្មើ −1 តើ GELU ផ្ដល់តម្លៃប៉ុន្មាន? | question |
| h02 | predict | 55.40 | 3.40 | *(hold)* | think |
| h03 | predict | 58.80 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l08 | predict | 60.20 | 5.63 | ចម្លើយ៖ ប្រហែល −0.159។ ReLU នៃ −1 ស្មើ 0 ប៉ុន្តែ GELU រក្សាតម្លៃអវិជ្ជមានតូចមួយ។ | point on curve |
| l09 | ffn | 65.83 | 6.80 | ឥឡូវយើងដាក់ GELU ក្នុង FeedForward Module។ វាមាន Linear Layers ពីរ ហើយ GELU នៅចន្លោះកណ្ដាល។ | #11 paper-cutout module |
| l10 | ffn | 72.63 | 6.63 | Linear ទីមួយពង្រីក emb_dim ពី 768 ទៅ 3,072 គឺបួនដង។ Linear ទីពីរបង្រួមវាត្រឡប់មក 768 វិញ។ | expand-contract funnel |
| l11 | shape | 79.27 | 8.00 | ឧទាហរណ៍៖ Input មាន shape (2, 3, 768) គឺ Batch 2 និង 3 Tokens។ Output ក៏មាន shape (2, 3, 768) ដូចគ្នា។ | #7 zoom-portal shapes |
| l12 | shape | 87.27 | 5.93 | ការពង្រីកទៅ Space ធំជាងមុន ជួយឲ្យ Model ស្វែងរក Representations ដែលសម្បូរបែបជាង។ | hidden 3072 glow |
| l13 | shape | 93.20 | 6.10 | ហើយដោយសារ Input និង Output មានទំហំដូចគ្នា យើងអាច Stack Layers ជាច្រើនបន្តគ្នាបានយ៉ាងងាយ។ | stacked blocks |
| l14 | params | 99.30 | 5.33 | FeedForward មួយនេះមាន Parameters ចំនួន 4,722,432 ឬប្រហែល 4.7 លាន។ | #18 digital-zoom count |
| h04 | params | 104.63 | 4.40 | *(hold)* | reading: parameter breakdown |
| h05 | recap | 109.03 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l15 | recap | 113.63 | 4.17 | មេរៀនបន្ទាប់៖ 4.4 Adding Shortcut Connections។ | next chip |
