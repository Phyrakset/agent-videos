# Scene and effects plan — Lesson 2.7 comparison edition

**Visual identity:** “Card Catalog Drawers” — walnut brown with brass row labels, mint vectors and ring motif.

**Central demonstration / interaction:** Token ID 3 drops in; a 6 × 3 Weight Matrix builds row by row and column by column; the viewer picks which row ID 3 opens (think ring, cursor, reveal row index 3 = fourth row); IDs [2, 3, 5, 1] pull their rows in order into a (4, 3) output; a random heat-map settles to trained values; ID 3 twice gives the same vector; quiz on ID 5.

**Catalog effects used:** #9 studio-reveal, #1 chip drop, #12 grid build, #4 snap-zoom (pick the row), #2 row highlight, #11 rows fly out in order, #5 shape badge pop, #19 noise-to-settled heat map, #20 checklist

**Versus the original:** The original used illustrative weights; this edition uses the author's real seed-123 nn.Embedding(6, 3) weights from the official notebook, adds a pick-the-row prediction, the real (4, 3) output, the one-hot × matrix equivalence and an answered quiz.

## Measured items

| id | scene | start s | dur s | narration | effect cue |
|---|---|---|---|---|---|
| p01 | title | 0.00 | 4.33 | Token ID លេខបី ចូលទៅក្នុង Embedding Layer។ | studio-reveal + ID 3 chip |
| p02 | title | 4.33 | 4.00 | តើលេខបីនេះក្លាយជា Vector ដោយរបៀបណា? | question |
| p03 | title | 8.33 | 4.50 | គន្លឹះគឺប្រើ Token ID ដើម្បីរកជួរដេកក្នុង Weight Matrix។ | key: row lookup |
| p04 | matrix | 12.83 | 3.37 | ក្នុងឧទាហរណ៍នេះ Vocabulary មានប្រាំមួយ Token។ | vocab 6 rows |
| p05 | matrix | 16.20 | 4.17 | យើងកំណត់ Embedding Dimension ស្មើបី។ | dim 3 columns |
| p06 | matrix | 20.37 | 3.70 | ដូច្នេះ Weight Matrix មានប្រាំមួយជួរដេក និងបីជួរឈរ។ | 6x3 grid builds |
| p07 | matrix | 24.07 | 4.17 | ជួរដេកនីមួយៗផ្ទុក Vector របស់ Token មួយ។ | row = token vector |
| h01 | matrix | 28.23 | 4.60 | *(hold)* | reading: real seed-123 weights |
| p08 | lookup | 32.83 | 1.77 | Row Index ចាប់ពីសូន្យ។ | row index from 0 |
| h02 | lookup | 34.60 | 3.40 | *(hold)* | think: which row for ID 3 |
| h03 | lookup | 38.00 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| p09 | lookup | 39.40 | 4.67 | ពេល Token ID ស្មើបី យើងបើកជួរដេក Index បី ដែលជាជួរដេកទីបួន។ | answer: index 3 = 4th row |
| h04 | lookup | 44.07 | 4.40 | *(hold)* | reading: output vector |
| p10 | batch | 48.47 | 3.07 | ឥឡូវបញ្ចូល Token IDs ពីរ បី ប្រាំ និងមួយ។ | IDs 2 3 5 1 |
| p11 | batch | 51.53 | 4.50 | Embedding Layer រក Vector មួយសម្រាប់ ID នីមួយៗ ហើយរក្សាលំដាប់ដដែល។ | rows pulled in order |
| p12 | batch | 56.03 | 2.73 | ដូច្នេះ Output Shape គឺបួន គុណនឹងបី។ | shape 4x3 |
| h05 | batch | 58.77 | 4.60 | *(hold)* | reading: 4x3 real output |
| p13 | train | 63.37 | 6.40 | នៅពេលបង្កើត Model ថ្មី ជាធម្មតា Weight ចាប់ផ្ដើមពីតម្លៃចៃដន្យ ហើយត្រូវបានកែពេល Training។ | random init -> training |
| p14 | train | 69.77 | 6.27 | សម្រាប់ Weight ដដែល បើ Token ID បីលេចឡើងពីរដង វាយក Vector ដូចគ្នាទាំងពីរដង។ | same ID same vector |
| h06 | train | 76.03 | 4.40 | *(hold)* | reading: one-hot x matrix |
| p15 | quiz | 80.43 | 1.30 | សាកល្បងមើល។ | quiz intro |
| p16 | quiz | 81.73 | 4.00 | បើ Token ID ស្មើប្រាំ តើត្រូវបើកជួរដេកទីប៉ុន្មាន? | quiz |
| h07 | quiz | 85.73 | 3.60 | *(hold)* | think pause |
| h08 | quiz | 89.33 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| h09 | quiz | 90.73 | 3.40 | *(hold)* | answer reveal |
| h10 | recap | 94.13 | 5.00 | *(hold)* | checklist recap |
| p17 | recap | 99.13 | 4.17 | មេរៀនបន្ទាប់យើងនឹងឃើញពីរបៀបបញ្ចូល Position ទៅក្នុង Input Embeddings។ | next lesson positions |
