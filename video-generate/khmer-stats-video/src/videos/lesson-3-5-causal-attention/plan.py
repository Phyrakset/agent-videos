# Lesson 3.5 — Hiding Future Words with Causal Attention (3.5.1–3.5.3). Full-section lesson, NEEDS NARRATION draft.
# video-08-no-peeking-causal-attention exists only as a prompt (no rendered original, no authorized clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 3.5៖ Hiding Future Words with Causal Attention។ ពេលទាយពាក្យបន្ទាប់ Model មិនត្រូវមើលពាក្យអនាគតឡើយ។','title',0,'#9 studio-reveal curtain'),
 ('l02','line','Causal Attention ឬ Masked Attention ជា Self-Attention ពិសេស ដែលអនុញ្ញាតឲ្យមើលតែ Tokens មុន និង Token បច្ចុប្បន្ន។','title',1,'#13 magazine-cover term'),
 ('l03','line','ព្រោះ GPT បង្កើតអត្ថបទម្ដងមួយពាក្យ ការទាយនៅទីតាំងនីមួយៗ ត្រូវពឹងតែលើពាក្យមុនៗប៉ុណ្ណោះ។','mask',2,'tokens reveal left to right'),
 ('l04','line','ផ្នែក 3.5.1៖ យក Attention Weights ពី SelfAttention_v2 ហើយលុប Weights ខាងលើ Diagonal។','mask',2,'#12 6x6 grid build'),
 ('l05','line','torch.tril បង្កើត Mask ដែលមានលេខ 1 នៅលើ និងក្រោម Diagonal ហើយ 0 នៅខាងលើ។','mask',3,'curtain drops on upper triangle'),
 ('l06','line','សាកតាមដាន៖ សម្រាប់ជួរដេក starts តើ Attention Weights របស់ពាក្យណាខ្លះត្រូវរក្សាទុក?','trace',0,'question'),
 ('h01','hold',3.4,'trace',4,'think: which columns stay'),
 ('h02','hold',1.4,'trace',2,'simulated selection + #4 snap-zoom'),
 ('l07','line','ចម្លើយ៖ Your, journey និង starts។ ពាក្យ with, one, step នៅអនាគត ដូច្នេះត្រូវ Mask។','trace',1,'row 3 traced'),
 ('l08','line','គុណ Weights នឹង Mask ធ្វើឲ្យខាងលើ Diagonal ក្លាយជា 0 ប៉ុន្តែជួរដេកលែងបូកស្មើ 1 ទៀតហើយ។','renorm',2,'row sums drop'),
 ('l09','line','យើងចែកជួរដេកនីមួយៗនឹងផលបូករបស់វា។ ជួរដេក journey ក្លាយជា 0.5517 និង 0.4483។','renorm',2,'#4 snap-zoom renormalized row'),
 ('h03','hold',4.8,'renorm',4,'reading: no information leakage'),
 ('l10','line','វិធីល្អជាង៖ ដាក់ −∞ លើ Scores ខាងលើ Diagonal មុន Softmax ដោយប្រើ torch.triu និង masked_fill។','inf',2,'-inf stamps'),
 ('l11','line','Softmax ប្រែ −∞ ទៅជា 0 ព្រោះ e^−∞ = 0។ ជួរដេកនីមួយៗបូកស្មើ 1 ដោយស្វ័យប្រវត្តិ ហើយលទ្ធផលដូចមុនទាំងស្រុង។','inf',3,'#8 growth-curve exp to zero'),
 ('l12','line','ផ្នែក 3.5.2៖ Dropout កាត់បន្ថយ Overfitting ដោយលុប Units ចៃដន្យ ហើយប្រើតែពេល Training ប៉ុណ្ណោះ។','dropout',2,'random holes'),
 ('l13','line','នៅទីនេះ យើងដាក់ Dropout លើ Attention Weights ក្រោយគណនារួច ដែលជាវិធីទូទៅជាងគេ។','dropout',2,'dropout on weights'),
 ('l14','line','ជាមួយ Dropout Rate 50% ពាក់កណ្ដាលត្រូវលុប ហើយតម្លៃដែលនៅសល់ត្រូវគុណនឹង 1 ÷ (1 − 0.5) = 2។','dropout',3,'#3 frame-escape dropped cells'),
 ('h04','hold',4.4,'dropout',4,'reading: GPT uses 0.1 or 0.2'),
 ('l15','line','ផ្នែក 3.5.3៖ Class CausalAttention បន្ថែម Dropout និង Mask ដែលចុះឈ្មោះជា Buffer។','code',2,'#15 zoom-through-cut into class'),
 ('l16','line','វាគាំទ្រ Batch៖ Input 2 × 6 × 3 ផ្ដល់ Context Vectors 2 × 6 × 2។','code',3,'batch stack'),
 ('l17','line','register_buffer ធ្វើឲ្យ Mask ផ្លាស់ទៅ CPU ឬ GPU ជាមួយ Model ដោយស្វ័យប្រវត្តិ។','code',3,'mask rides along'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l18','line','មេរៀនបន្ទាប់៖ 3.6 Extending Single-Head Attention to Multi-Head Attention។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio curtain','l01',[0,25,90]),('grid build','l04',[0,40,100]),('curtain drop','l05',[0,30,90]),('snap select','h02',[0,22,40]),
 ('renorm snap','l09',[0,40,110]),('-inf stamps','l10',[0,40,110]),('exp to zero','l11',[0,50,130]),('frame escape dropout','l14',[0,40,110]),('zoom through class','l15',[0,30,100]),('checklist','h05',[0,40,130])]
