# Narration table: Lesson 4.1 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 4.1៖ Coding an LLM Architecture។ ពេលនេះ យើងចាប់ផ្ដើមសាងសង់ GPT Model ពិតប្រាកដ។ | not synthesized |
| l02 | title | LLM ដូចជា GPT និង Llama បង្កើតពាក្យម្ដងមួយៗ ហើយផ្អែកលើផ្នែក Decoder នៃ Transformer ដើម។ | not synthesized |
| l03 | big | ដូច្នេះគេហៅវាថា Decoder-like LLMs។ LLM ធំដោយសារ Parameters ច្រើន មិនមែនដោយសារកូដច្រើនទេ ហើយធាតុជាច្រើនត្រូវបានធ្វើម្ដងហើយម្ដងទៀត។ | not synthesized |
| l04 | config | យើងនឹងសរសេរ GPT-2 តូចបំផុត ដែលមាន 124 Million Parameters។ របាយការណ៍ដំបូងសរសេរ 117M តែក្រោយមកត្រូវបានកែ។ | not synthesized |
| l05 | config | vocab_size 50,257 មកពី BPE Tokenizer។ context_length 1,024 ជាចំនួន Token អតិបរមា។ emb_dim 768 ជាទំហំ Embedding។ | not synthesized |
| l06 | config | n_heads 12 ជាចំនួន Attention Heads។ n_layers 12 ជាចំនួន Transformer Blocks។ drop_rate 0.1 គឺលុប 10% នៃ Hidden Units ពេល Training។ | not synthesized |
| l07 | config | qkv_bias = False មានន័យថា Linear Layers សម្រាប់ Query, Key និង Value មិនមាន Bias ទេ។ | not synthesized |
| l08 | dummy | ដំបូង យើងសង់ DummyGPTModel ជាគ្រោងឆ្អឹង ដោយប្រើ Placeholders សម្រាប់ Transformer Block និង LayerNorm។ | not synthesized |
| l09 | dummy | លំហូរ៖ Token Embeddings បូក Positional Embeddings → Dropout → Transformer Blocks 12 → Final LayerNorm → out_head។ | not synthesized |
| l10 | batch | ឧទាហរណ៍ អត្ថបទពីរ “Every effort moves you” និង “Every day holds a” ក្លាយជា Token IDs ដែលមាន Shape 2 × 4។ | not synthesized |
| l11 | batch | Token ID 6109 គឺ “Every” ដែលនៅដើមប្រយោគទាំងពីរ។ | not synthesized |
| l12 | predict | សាកទាយ៖ ពេលបញ្ចូល Batch 2 × 4 ទៅក្នុង DummyGPTModel តើ Logits មាន Shape អ្វី? | not synthesized |
| l13 | predict | ចម្លើយ៖ 2 × 4 × 50,257។ Token នីមួយៗទទួលបាន Vector មួយ ដែលមានទំហំស្មើ Vocabulary។ | not synthesized |
| l14 | predict | Logits ពេលនេះគ្រាន់តែជាលេខចៃដន្យ ព្រោះ Model មិនទាន់បាន Train។ យើងនឹងបម្លែងវាទៅជាអត្ថបទនៅពេលក្រោយ។ | not synthesized |
| l15 | roadmap | បន្ទាប់ យើងជំនួស Placeholders ម្ដងមួយៗ៖ LayerNorm, Feed Forward ជាមួយ GELU, Shortcut Connections, Transformer Block រួចផ្គុំជា GPT Model។ | not synthesized |
| l16 | recap | មេរៀនបន្ទាប់៖ 4.2 Normalizing Activations with Layer Normalization។ | not synthesized |
