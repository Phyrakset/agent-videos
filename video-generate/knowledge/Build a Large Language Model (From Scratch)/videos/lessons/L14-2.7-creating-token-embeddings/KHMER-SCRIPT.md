# Lesson 2.7 · How an Embedding Layer Looks Up Token Vectors

| Scene | Visual | Khmer narration |
| --- | --- | --- |
| 1 | ID ticket enters drawer cabinet | Token ID លេខបី ចូលទៅក្នុង Embedding Layer។ តើលេខបីនេះក្លាយជា Vector ដោយរបៀបណា? គន្លឹះគឺប្រើ Token ID ដើម្បីរកជួរដេកក្នុង Weight Matrix។ |
| 2 | Reveal six drawers and three values per drawer | ក្នុងឧទាហរណ៍នេះ Vocabulary មានប្រាំមួយ Token។ យើងកំណត់ Embedding Dimension ស្មើបី។ ដូច្នេះ Weight Matrix មានប្រាំមួយជួរដេក និងបីជួរឈរ។ ជួរដេកនីមួយៗផ្ទុក Vector របស់ Token មួយ។ |
| 3 | Highlight index 3 and slide its contents out | Row Index ចាប់ពីសូន្យ។ ពេល Token ID ស្មើបី យើងបើកជួរដេក Index បី ដែលជាជួរដេកទីបួន។ ក្នុងតារាងគំរូនេះ វាផ្តល់ Vector ដែលមានលេខ ដកមួយ ពីរ និងសូន្យ។ |
| 4 | Process four tickets into an ordered output tray | ឥឡូវបញ្ចូល Token IDs ពីរ បី ប្រាំ និងមួយ។ Embedding Layer រក Vector មួយសម្រាប់ ID នីមួយៗ ហើយរក្សាលំដាប់ដដែល។ ដូច្នេះ Output Shape គឺបួន គុណនឹងបី។ |
| 5 | Training updates a drawer; compare repeated IDs at fixed weights | នៅពេលបង្កើត Model ថ្មី ជាធម្មតា Weight ចាប់ផ្ដើមពីតម្លៃចៃដន្យ ហើយត្រូវបានកែពេល Training។ សម្រាប់ Weight ដដែល បើ Token ID បីលេចឡើងពីរដង វាយក Vector ដូចគ្នាទាំងពីរដង។ |
| 6 | Pause on ID 5, then reveal row and vector | សាកល្បងមើល។ បើ Token ID ស្មើប្រាំ តើត្រូវបើកជួរដេកទីប៉ុន្មាន? មេរៀនបន្ទាប់យើងនឹងឃើញពីរបៀបបញ្ចូល Position ទៅក្នុង Input Embeddings។ |
