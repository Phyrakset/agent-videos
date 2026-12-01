# Narration table: Lesson 2.8 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 2.8៖ Encoding Word Positions។ ហេតុអ្វី LLM ត្រូវដឹងថា Token នីមួយៗនៅទីតាំងណា? | not synthesized |
| l02 | title | មេរៀនមុន Embedding Layer បម្លែង Token ID ទៅជា Vector ដោយរកជួរដេកមួយក្នុង Weight Matrix។ | not synthesized |
| l03 | problem | បញ្ហាគឺ៖ Token ID ដដែល តែងតែបាន Vector ដដែល ទោះវានៅទីតាំងណាក៏ដោយក្នុង Input។ | not synthesized |
| l04 | problem | ចំណែក Self-Attention ដែលយើងនឹងរៀននៅ Chapter 3 ខ្លួនវាមិនដឹងពីលំដាប់របស់ Token ទេ។ | not synthesized |
| l05 | problem | ឧទាហរណ៍ dog bites man និង man bites dog ប្រើ Token ដូចគ្នា តែអត្ថន័យខុសគ្នាទាំងស្រុង។ | not synthesized |
| l06 | predict | សាកទាយមើល៖ man នៅទីតាំង 0 និង man នៅទីតាំង 2 តើបាន Token Embedding ដូចគ្នាឬទេ? | not synthesized |
| l07 | predict | ចម្លើយ៖ ដូចគ្នា។ Embedding Layer មើលតែ Token ID មិនមើលទីតាំងទេ។ ដូច្នេះយើងត្រូវបញ្ចូលព័ត៌មាន Position។ | not synthesized |
| l08 | types | មានវិធីសំខាន់ពីរ៖ Absolute Positional Embeddings និង Relative Positional Embeddings។ | not synthesized |
| l09 | types | Absolute ផ្ដល់ Embedding ជាក់លាក់មួយ សម្រាប់ទីតាំងនីមួយៗ៖ ទីតាំង 0, 1, 2, 3 … | not synthesized |
| l10 | types | Embedding នៃទីតាំង ត្រូវបូកជាមួយ Token Embedding ដើម្បីប្រាប់ថា Token នោះនៅទីតាំងពិតប្រាកដណា។ | not synthesized |
| l11 | types | Relative វិញ ផ្ដោតលើចម្ងាយរវាង Token៖ នៅឆ្ងាយពីគ្នាប៉ុន្មាន មិនមែននៅទីតាំងលេខប៉ុន្មានទេ។ | not synthesized |
| l12 | types | វាអាចជួយ Model ឲ្យដំណើរការល្អជាមួយ Sequence ប្រវែងខុសៗគ្នា សូម្បីប្រវែងដែលមិនធ្លាប់ឃើញពេល Training។ | not synthesized |
| l13 | types | វិធីទាំងពីរមានគោលដៅដូចគ្នា៖ ជួយ LLM ឲ្យយល់លំដាប់ និងទំនាក់ទំនងរវាង Token។ ការជ្រើសរើសអាស្រ័យលើកម្មវិធី និងទិន្នន័យ។ | not synthesized |
| l14 | gpt | GPT Models របស់ OpenAI ប្រើ Absolute Positional Embeddings ដែលត្រូវបាន Optimize ពេល Training។ | not synthesized |
| l15 | gpt | នេះខុសពី Positional Encodings ក្នុង Transformer ដើម ដែលថេរ និងកំណត់ទុកជាមុនដោយរូបមន្ត។ | not synthesized |
| l16 | add | ឥឡូវបូកវាពិតៗ។ ឧទាហរណ៍បង្ហាញ៖ Token Embedding នៃ man បូក Position 0 និងបូក Position 2។ | not synthesized |
| l17 | add | លទ្ធផល Input Embeddings ទាំងពីរលែងដូចគ្នាហើយ ទោះ Token ID ដូចគ្នា។ | not synthesized |
| l18 | code | កូដក្នុងសៀវភៅ៖ BPE Tokenizer មាន Vocabulary 50,257 Tokens ហើយ Token នីមួយៗក្លាយជា Vector 256 Dimensions។ | not synthesized |
| l19 | code | Data Loader ផ្ដល់ Batch 8 Samples ហើយ Sample នីមួយៗមាន 4 Tokens ដូច្នេះ Token IDs មាន Shape 8 × 4។ | not synthesized |
| l20 | code | Token Embedding Layer បម្លែង Token IDs ទាំងនោះទៅជា Tensor ដែលមាន Shape 8 × 4 × 256។ | not synthesized |
| l21 | pos | សម្រាប់ទីតាំង យើងបង្កើត Embedding Layer មួយទៀត ដែលមានជួរដេកស្មើ context_length គឺ 4 នៅទីនេះ។ | not synthesized |
| l22 | pos | torch.arange(4) ផ្ដល់ 0, 1, 2, 3 ហើយ Positional Embeddings មាន Shape 4 × 256។ | not synthesized |
| l23 | quiz | សាកទាយ៖ បូក Tensor 8 × 4 × 256 ជាមួយ 4 × 256 តើទទួលបាន Shape អ្វី? | not synthesized |
| l24 | quiz | ចម្លើយ៖ 8 × 4 × 256។ PyTorch Broadcast Positional Embeddings 4 × 256 ទៅគ្រប់ Sample ទាំង 8។ | not synthesized |
| l25 | pipeline | សង្ខេប Chapter 2៖ Input Text → Tokens → Token IDs → Token Embeddings + Positional Embeddings → Input Embeddings។ | not synthesized |
| l26 | pipeline | Input Embeddings ទាំងនេះហើយ ដែលចូលទៅក្នុង GPT Model ហើយត្រៀមសម្រាប់ Attention នៅ Chapter 3។ | not synthesized |
| l27 | recap | មេរៀនបន្ទាប់៖ 3.1 The Problem with Modeling Long Sequences។ | not synthesized |
