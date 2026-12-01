# Scene and effects plan: Lesson 2.8 (Encoding Word Positions)

**Visual identity:** “Concert Seat Tickets”: plum-night background with a grid motif. Tokens are amber tickets and positions are teal dashed seat stubs. Relative distance is shown as pink arcs.

**Hands-on moment:** Predict: does “man” at pos 0 and at pos 2 get the same Token Embedding? (3.4 s think ring, cursor press with snap zoom, then the answer: same, because the lookup uses only the Token ID.) Then an illustrative 3-D sum shows the two Input Embeddings now differ. Quick Check: (8, 4, 256) + (4, 256) → ? (3.6 s think, select, then the answer (8, 4, 256), with the positional plate dropping into all 8 samples).

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (title), #13 Magazine Cover (term line), #11 Paper Cutout (ticket tokens), #3 Frame Escape (word-order swap), #4 Snap Zoom (selections and differing sums), #7 Zoom Portal (Absolute / Relative doors), #14 Liquid Glass (learned vs fixed cards), #18 Digital Zoom (code card), #12 Dolly Zoom (8 × 4 × 256 depth stack), #15 Zoom Through Cut (Chapter 2 pipeline), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 2.7 used a walnut card-catalog look with a ring motif and a pick-the-row lookup. This lesson uses a plum ticket and seat look with a grid motif and a two-door contrast. The predict-then-sum interaction resolves the problem the lesson opens with, and the second interaction is a shape quiz that shows broadcasting.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 6.10 | មេរៀន 2.8៖ Encoding Word Positions។ ហេតុអ្វី LLM ត្រូវដឹងថា Token នីមួយៗនៅទីតាំងណា? | #9 studio-reveal + seat tickets |
| l02 | title | 6.10 | 6.70 | មេរៀនមុន Embedding Layer បម្លែង Token ID ទៅជា Vector ដោយរកជួរដេកមួយក្នុង Weight Matrix។ | #13 magazine-cover term |
| l03 | problem | 12.80 | 5.33 | បញ្ហាគឺ៖ Token ID ដដែល តែងតែបាន Vector ដដែល ទោះវានៅទីតាំងណាក៏ដោយក្នុង Input។ | #11 paper-cutout tokens |
| l04 | problem | 18.13 | 5.87 | ចំណែក Self-Attention ដែលយើងនឹងរៀននៅ Chapter 3 ខ្លួនវាមិនដឹងពីលំដាប់របស់ Token ទេ។ | shuffle tokens |
| l05 | problem | 24.00 | 6.17 | ឧទាហរណ៍ dog bites man និង man bites dog ប្រើ Token ដូចគ្នា តែអត្ថន័យខុសគ្នាទាំងស្រុង។ | #3 frame-escape swap |
| l06 | predict | 30.17 | 5.63 | សាកទាយមើល៖ man នៅទីតាំង 0 និង man នៅទីតាំង 2 តើបាន Token Embedding ដូចគ្នាឬទេ? | question |
| h01 | predict | 35.80 | 3.40 | *(hold)* | think: same or different |
| h02 | predict | 39.20 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l07 | predict | 40.60 | 6.93 | ចម្លើយ៖ ដូចគ្នា។ Embedding Layer មើលតែ Token ID មិនមើលទីតាំងទេ។ ដូច្នេះយើងត្រូវបញ្ចូលព័ត៌មាន Position។ | answer reveal |
| l08 | types | 47.53 | 6.87 | មានវិធីសំខាន់ពីរ៖ Absolute Positional Embeddings និង Relative Positional Embeddings។ | #7 zoom-portal two doors |
| l09 | types | 54.40 | 5.57 | Absolute ផ្ដល់ Embedding ជាក់លាក់មួយ សម្រាប់ទីតាំងនីមួយៗ៖ ទីតាំង 0, 1, 2, 3 … | seat numbers light |
| l10 | types | 59.97 | 6.17 | Embedding នៃទីតាំង ត្រូវបូកជាមួយ Token Embedding ដើម្បីប្រាប់ថា Token នោះនៅទីតាំងពិតប្រាកដណា។ | plus sign merge |
| l11 | types | 66.13 | 5.57 | Relative វិញ ផ្ដោតលើចម្ងាយរវាង Token៖ នៅឆ្ងាយពីគ្នាប៉ុន្មាន មិនមែននៅទីតាំងលេខប៉ុន្មានទេ។ | distance arcs |
| l12 | types | 71.70 | 6.57 | វាអាចជួយ Model ឲ្យដំណើរការល្អជាមួយ Sequence ប្រវែងខុសៗគ្នា សូម្បីប្រវែងដែលមិនធ្លាប់ឃើញពេល Training។ | arcs stretch |
| h03 | types | 78.27 | 6.00 | *(hold)* | reading: Absolute vs Relative contrast board |
| l13 | types | 84.27 | 6.93 | វិធីទាំងពីរមានគោលដៅដូចគ្នា៖ ជួយ LLM ឲ្យយល់លំដាប់ និងទំនាក់ទំនងរវាង Token។ ការជ្រើសរើសអាស្រ័យលើកម្មវិធី និងទិន្នន័យ។ | both doors glow |
| l14 | gpt | 91.20 | 7.57 | GPT Models របស់ OpenAI ប្រើ Absolute Positional Embeddings ដែលត្រូវបាន Optimize ពេល Training។ | #14 liquid-glass badge |
| l15 | gpt | 98.77 | 6.23 | នេះខុសពី Positional Encodings ក្នុង Transformer ដើម ដែលថេរ និងកំណត់ទុកជាមុនដោយរូបមន្ត។ | fixed vs learned |
| l16 | add | 105.00 | 6.70 | ឥឡូវបូកវាពិតៗ។ ឧទាហរណ៍បង្ហាញ៖ Token Embedding នៃ man បូក Position 0 និងបូក Position 2។ | vector columns slide in |
| l17 | add | 111.70 | 5.00 | លទ្ធផល Input Embeddings ទាំងពីរលែងដូចគ្នាហើយ ទោះ Token ID ដូចគ្នា។ | #4 snap-zoom on different sums |
| l18 | code | 116.70 | 8.10 | កូដក្នុងសៀវភៅ៖ BPE Tokenizer មាន Vocabulary 50,257 Tokens ហើយ Token នីមួយៗក្លាយជា Vector 256 Dimensions។ | #18 digital-zoom code card |
| l19 | code | 124.80 | 7.70 | Data Loader ផ្ដល់ Batch 8 Samples ហើយ Sample នីមួយៗមាន 4 Tokens ដូច្នេះ Token IDs មាន Shape 8 × 4។ | 8x4 ID grid builds |
| h04 | code | 132.50 | 4.40 | *(hold)* | reading: real first batch IDs |
| l20 | code | 136.90 | 6.63 | Token Embedding Layer បម្លែង Token IDs ទាំងនោះទៅជា Tensor ដែលមាន Shape 8 × 4 × 256។ | #12 dolly-zoom depth stack |
| l21 | pos | 143.53 | 6.40 | សម្រាប់ទីតាំង យើងបង្កើត Embedding Layer មួយទៀត ដែលមានជួរដេកស្មើ context_length គឺ 4 នៅទីនេះ។ | pos table builds |
| l22 | pos | 149.93 | 6.63 | torch.arange(4) ផ្ដល់ 0, 1, 2, 3 ហើយ Positional Embeddings មាន Shape 4 × 256។ | arange chips |
| h05 | pos | 156.57 | 4.00 | *(hold)* | reading: context_length = max input length |
| l23 | quiz | 160.57 | 5.33 | សាកទាយ៖ បូក Tensor 8 × 4 × 256 ជាមួយ 4 × 256 តើទទួលបាន Shape អ្វី? | shape quiz |
| h06 | quiz | 165.90 | 3.60 | *(hold)* | think pause |
| h07 | quiz | 169.50 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| l24 | quiz | 170.90 | 7.47 | ចម្លើយ៖ 8 × 4 × 256។ PyTorch Broadcast Positional Embeddings 4 × 256 ទៅគ្រប់ Sample ទាំង 8។ | answer + broadcast copies |
| l25 | pipeline | 178.37 | 9.47 | សង្ខេប Chapter 2៖ Input Text → Tokens → Token IDs → Token Embeddings + Positional Embeddings → Input Embeddings។ | #15 zoom-through-cut pipeline |
| l26 | pipeline | 187.83 | 6.70 | Input Embeddings ទាំងនេះហើយ ដែលចូលទៅក្នុង GPT Model ហើយត្រៀមសម្រាប់ Attention នៅ Chapter 3។ | arrow into decoder |
| h08 | recap | 194.53 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l27 | recap | 199.13 | 5.17 | មេរៀនបន្ទាប់៖ 3.1 The Problem with Modeling Long Sequences។ | next chip |
