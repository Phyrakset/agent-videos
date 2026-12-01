# Scene and effects plan: Lesson 4.1 (Coding an LLM Architecture)

**Visual identity:** “Architect's Blueprint”: blueprint blue with a grid motif. Components are white line drawings, placeholders are cyan dashed outlines, and dimension tags are amber.

**Hands-on moment:** Predict: what shape do the logits have for a (2, 4) batch? Options are (2, 4, 768), (2, 4, 50257) and (2, 50257). (3.6 s think ring, cursor press with snap zoom, then the answer: (2, 4, 50257).) The token vectors then dolly-zoom out to vocabulary length.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (blueprint lines draw in), #13 Magazine Cover (decoder-like), #11 Paper Cutout (12 repeated blocks), #18 Digital Zoom (124M), #7 Zoom Portal (skeleton), #15 Zoom Through Cut (data-flow highlight), #4 Snap Zoom (ID 6109, selection), #12 Dolly Zoom (logit vectors stretch), #20 Checklist (roadmap), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 3.6 used an indigo prism for heads. This chapter opener uses a blueprint drawing that shows the model as a skeleton with dashed placeholders to be filled in §4.2–4.6. The interaction is a logits-shape prediction using the notebook's real token IDs.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 6.40 | មេរៀន 4.1៖ Coding an LLM Architecture។ ពេលនេះ យើងចាប់ផ្ដើមសាងសង់ GPT Model ពិតប្រាកដ។ | #9 studio-reveal blueprint |
| l02 | title | 6.40 | 6.40 | LLM ដូចជា GPT និង Llama បង្កើតពាក្យម្ដងមួយៗ ហើយផ្អែកលើផ្នែក Decoder នៃ Transformer ដើម។ | #13 magazine-cover Decoder-like |
| l03 | big | 12.80 | 8.17 | ដូច្នេះគេហៅវាថា Decoder-like LLMs។ LLM ធំដោយសារ Parameters ច្រើន មិនមែនដោយសារកូដច្រើនទេ ហើយធាតុជាច្រើនត្រូវបានធ្វើម្ដងហើយម្ដងទៀត។ | #11 paper-cutout repeated blocks |
| l04 | config | 20.97 | 7.33 | យើងនឹងសរសេរ GPT-2 តូចបំផុត ដែលមាន 124 Million Parameters។ របាយការណ៍ដំបូងសរសេរ 117M តែក្រោយមកត្រូវបានកែ។ | #18 digital-zoom 124M |
| l05 | config | 28.30 | 8.87 | vocab_size 50,257 មកពី BPE Tokenizer។ context_length 1,024 ជាចំនួន Token អតិបរមា។ emb_dim 768 ជាទំហំ Embedding។ | config rows light |
| l06 | config | 37.17 | 10.17 | n_heads 12 ជាចំនួន Attention Heads។ n_layers 12 ជាចំនួន Transformer Blocks។ drop_rate 0.1 គឺលុប 10% នៃ Hidden Units ពេល Training។ | config rows light |
| l07 | config | 47.33 | 6.70 | qkv_bias = False មានន័យថា Linear Layers សម្រាប់ Query, Key និង Value មិនមាន Bias ទេ។ | last row |
| h01 | config | 54.03 | 4.20 | *(hold)* | reading: larger GPT-2 sizes later |
| l08 | dummy | 58.23 | 7.57 | ដំបូង យើងសង់ DummyGPTModel ជាគ្រោងឆ្អឹង ដោយប្រើ Placeholders សម្រាប់ Transformer Block និង LayerNorm។ | #7 zoom-portal blueprint stack |
| l09 | dummy | 65.80 | 9.47 | លំហូរ៖ Token Embeddings បូក Positional Embeddings → Dropout → Transformer Blocks 12 → Final LayerNorm → out_head។ | #15 zoom-through-cut data flow |
| l10 | batch | 75.27 | 8.23 | ឧទាហរណ៍ អត្ថបទពីរ “Every effort moves you” និង “Every day holds a” ក្លាយជា Token IDs ដែលមាន Shape 2 × 4។ | tokens to IDs |
| l11 | batch | 83.50 | 3.93 | Token ID 6109 គឺ “Every” ដែលនៅដើមប្រយោគទាំងពីរ។ | #4 snap-zoom 6109 |
| l12 | predict | 87.43 | 6.00 | សាកទាយ៖ ពេលបញ្ចូល Batch 2 × 4 ទៅក្នុង DummyGPTModel តើ Logits មាន Shape អ្វី? | question |
| h02 | predict | 93.43 | 3.60 | *(hold)* | think: logits shape |
| h03 | predict | 97.03 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| l13 | predict | 98.43 | 6.23 | ចម្លើយ៖ 2 × 4 × 50,257។ Token នីមួយៗទទួលបាន Vector មួយ ដែលមានទំហំស្មើ Vocabulary។ | #12 dolly-zoom long vector |
| l14 | predict | 104.67 | 6.23 | Logits ពេលនេះគ្រាន់តែជាលេខចៃដន្យ ព្រោះ Model មិនទាន់បាន Train។ យើងនឹងបម្លែងវាទៅជាអត្ថបទនៅពេលក្រោយ។ | noise flicker |
| h04 | predict | 110.90 | 4.00 | *(hold)* | reading: values differ by OS |
| l15 | roadmap | 114.90 | 10.40 | បន្ទាប់ យើងជំនួស Placeholders ម្ដងមួយៗ៖ LayerNorm, Feed Forward ជាមួយ GELU, Shortcut Connections, Transformer Block រួចផ្គុំជា GPT Model។ | #20 checklist roadmap |
| h05 | recap | 125.30 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l16 | recap | 129.90 | 5.80 | មេរៀនបន្ទាប់៖ 4.2 Normalizing Activations with Layer Normalization។ | next chip |
