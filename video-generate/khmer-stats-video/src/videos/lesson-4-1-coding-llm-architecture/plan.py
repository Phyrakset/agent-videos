# Lesson 4.1 — Coding an LLM Architecture. Full-section lesson, NEEDS NARRATION draft (no original, no clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 4.1៖ Coding an LLM Architecture។ ពេលនេះ យើងចាប់ផ្ដើមសាងសង់ GPT Model ពិតប្រាកដ។','title',0,'#9 studio-reveal blueprint'),
 ('l02','line','LLM ដូចជា GPT និង Llama បង្កើតពាក្យម្ដងមួយៗ ហើយផ្អែកលើផ្នែក Decoder នៃ Transformer ដើម។','title',1,'#13 magazine-cover Decoder-like'),
 ('l03','line','ដូច្នេះគេហៅវាថា Decoder-like LLMs។ LLM ធំដោយសារ Parameters ច្រើន មិនមែនដោយសារកូដច្រើនទេ ហើយធាតុជាច្រើនត្រូវបានធ្វើម្ដងហើយម្ដងទៀត។','big',2,'#11 paper-cutout repeated blocks'),
 ('l04','line','យើងនឹងសរសេរ GPT-2 តូចបំផុត ដែលមាន 124 Million Parameters។ របាយការណ៍ដំបូងសរសេរ 117M តែក្រោយមកត្រូវបានកែ។','config',2,'#18 digital-zoom 124M'),
 ('l05','line','vocab_size 50,257 មកពី BPE Tokenizer។ context_length 1,024 ជាចំនួន Token អតិបរមា។ emb_dim 768 ជាទំហំ Embedding។','config',3,'config rows light'),
 ('l06','line','n_heads 12 ជាចំនួន Attention Heads។ n_layers 12 ជាចំនួន Transformer Blocks។ drop_rate 0.1 គឺលុប 10% នៃ Hidden Units ពេល Training។','config',3,'config rows light'),
 ('l07','line','qkv_bias = False មានន័យថា Linear Layers សម្រាប់ Query, Key និង Value មិនមាន Bias ទេ។','config',2,'last row'),
 ('h01','hold',4.2,'config',4,'reading: larger GPT-2 sizes later'),
 ('l08','line','ដំបូង យើងសង់ DummyGPTModel ជាគ្រោងឆ្អឹង ដោយប្រើ Placeholders សម្រាប់ Transformer Block និង LayerNorm។','dummy',2,'#7 zoom-portal blueprint stack'),
 ('l09','line','លំហូរ៖ Token Embeddings បូក Positional Embeddings → Dropout → Transformer Blocks 12 → Final LayerNorm → out_head។','dummy',3,'#15 zoom-through-cut data flow'),
 ('l10','line','ឧទាហរណ៍ អត្ថបទពីរ “Every effort moves you” និង “Every day holds a” ក្លាយជា Token IDs ដែលមាន Shape 2 × 4។','batch',2,'tokens to IDs'),
 ('l11','line','Token ID 6109 គឺ “Every” ដែលនៅដើមប្រយោគទាំងពីរ។','batch',2,'#4 snap-zoom 6109'),
 ('l12','line','សាកទាយ៖ ពេលបញ្ចូល Batch 2 × 4 ទៅក្នុង DummyGPTModel តើ Logits មាន Shape អ្វី?','predict',0,'question'),
 ('h02','hold',3.6,'predict',4,'think: logits shape'),
 ('h03','hold',1.4,'predict',2,'simulated selection + snap-zoom'),
 ('l13','line','ចម្លើយ៖ 2 × 4 × 50,257។ Token នីមួយៗទទួលបាន Vector មួយ ដែលមានទំហំស្មើ Vocabulary។','predict',1,'#12 dolly-zoom long vector'),
 ('l14','line','Logits ពេលនេះគ្រាន់តែជាលេខចៃដន្យ ព្រោះ Model មិនទាន់បាន Train។ យើងនឹងបម្លែងវាទៅជាអត្ថបទនៅពេលក្រោយ។','predict',3,'noise flicker'),
 ('h04','hold',4.0,'predict',4,'reading: values differ by OS'),
 ('l15','line','បន្ទាប់ យើងជំនួស Placeholders ម្ដងមួយៗ៖ LayerNorm, Feed Forward ជាមួយ GELU, Shortcut Connections, Transformer Block រួចផ្គុំជា GPT Model។','roadmap',1,'#20 checklist roadmap'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l16','line','មេរៀនបន្ទាប់៖ 4.2 Normalizing Activations with Layer Normalization។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio blueprint','l01',[0,25,90]),('repeated blocks','l03',[0,50,140]),('digital zoom 124M','l04',[0,20,80]),('config rows','l05',[0,40,110]),
 ('zoom portal','l08',[0,30,100]),('data flow','l09',[0,80,200]),('snap 6109','l11',[0,15,50]),('snap select','h03',[0,22,40]),('dolly vector','l13',[0,40,120]),('roadmap','l15',[0,60,180]),('checklist','h05',[0,40,130])]
