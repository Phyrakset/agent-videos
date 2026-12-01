# Lesson 4.6 — Coding the GPT Model. Full-section lesson, NEEDS NARRATION draft (no original, no clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 4.6៖ Coding the GPT Model។ ឥឡូវយើងដាក់ Transformer Blocks ចូលទៅក្នុង GPT Model ពេញលេញមួយ។','title',0,'#9 studio-reveal tower'),
 ('l02','line','GPTModel ចាប់ផ្ដើមដោយ Token Embedding និង Positional Embedding ដែលបូកបញ្ចូលគ្នា រួចឆ្លងកាត់ Dropout។','arch',2,'#8 growth-curve tower build'),
 ('l03','line','បន្ទាប់មក Transformer Blocks ចំនួន 12 តម្រៀបតាមលំដាប់ ហើយបន្ទាប់ពីនោះមាន Final LayerNorm។','arch',3,'12 blocks stack'),
 ('l04','line','ចុងក្រោយ Linear Output Head បំប្លែង Vector 768 នីមួយៗ ទៅជា Logits 50,257 គឺមួយសម្រាប់ Token នីមួយៗក្នុង Vocabulary។','arch',2,'#13 magazine-cover out_head'),
 ('l05','line','យើងសាកជាមួយ Batch ដែលមានអត្ថបទពីរ៖ Every effort moves you និង Every day holds a ដែលនីមួយៗមាន 4 Tokens។','demo',2,'#11 paper-cutout token chips'),
 ('l06','line','Input មាន shape (2, 4) ហើយ Output Logits មាន shape (2, 4, 50257)។','demo',3,'logits shape'),
 ('h01','hold',3.6,'demo',4,'reading: token IDs'),
 ('l07','line','សាកទាយ៖ តើ GPTModel នេះមាន Parameters សរុបប៉ុន្មាន?','predict',0,'question'),
 ('h02','hold',3.4,'predict',4,'think'),
 ('h03','hold',1.4,'predict',2,'simulated selection + #4 snap-zoom'),
 ('l08','line','ចម្លើយ៖ 163,009,536 គឺប្រហែល 163 លាន មិនមែន 124 លានទេ!','tying',1,'#18 digital-zoom count'),
 ('l09','line','មូលហេតុគឺ Weight Tying។ GPT-2 ដើមប្រើ Weights របស់ Token Embedding ម្ដងទៀតសម្រាប់ Output Layer។','tying',2,'tie link'),
 ('l10','line','Layers ទាំងពីរមាន shape (50257, 768) ពោលគឺ 38,597,376 Parameters។ បើដកមួយចេញ នៅសល់ 124,412,160។','tying',3,'subtract'),
 ('l11','line','ប៉ុន្តែក្នុងសៀវភៅនេះ យើងរក្សា Layers ទាំងពីរដាច់ដោយឡែក ព្រោះវាជួយឲ្យ Training និង Model Performance ល្អជាង។','tying',2,'separate layers'),
 ('l12','line','Model នេះត្រូវការ Memory ប្រហែល 621.83 MB បើ Parameter នីមួយៗជា float32 ទំហំ 4 bytes។','memory',3,'#7 zoom-portal memory'),
 ('h04','hold',4.0,'memory',4,'reading: memory arithmetic'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l13','line','មេរៀនបន្ទាប់៖ 4.7 Generating Text។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio tower','l01',[0,25,90]),('tower build','l02',[0,50,130]),('blocks stack','l03',[0,40,110]),('magazine out_head','l04',[0,20,80]),
 ('paper tokens','l05',[0,40,110]),('logits shape','l06',[0,40,100]),('snap select','h03',[0,22,40]),('digital zoom count','l08',[0,30,90]),('subtract','l10',[0,50,130]),
 ('zoom portal memory','l12',[0,30,100]),('checklist','h05',[0,40,130])]
