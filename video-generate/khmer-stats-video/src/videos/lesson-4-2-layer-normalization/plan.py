# Lesson 4.2 — Normalizing Activations with Layer Normalization. Full-section lesson, NEEDS NARRATION draft (no original, no clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 4.2៖ Normalizing Activations with Layer Normalization។ ធ្វើយ៉ាងណាឲ្យ Training មានស្ថេរភាព និងលឿនជាងមុន?','title',0,'#9 studio-reveal spirit level'),
 ('l02','line','Deep Neural Networks ច្រើនស្រទាប់ អាចជួបបញ្ហា Vanishing ឬ Exploding Gradients ដែលធ្វើឲ្យ Training មិនស្ថេរ។','why',2,'gradient bars wobble'),
 ('l03','line','Layer Normalization ឬ LayerNorm កែ Outputs នៃស្រទាប់មួយ ឲ្យមាន Mean ស្មើ 0 និង Variance ស្មើ 1។','why',2,'#13 magazine-cover LayerNorm'),
 ('l04','line','ក្នុង GPT វាត្រូវដាក់មុន និងក្រោយ Multi-Head Attention ក្នុង Transformer Block ហើយមុន Output Layer ចុងក្រោយ។','why',3,'placement map'),
 ('l05','line','ឧទាហរណ៍៖ Batch មាន 2 Inputs ដែលមាន 5 Features ឆ្លងកាត់ Linear Layer និង ReLU ទៅជា 6 Outputs។','demo',2,'#11 paper-cutout layer'),
 ('l06','line','ReLU ប្ដូរតម្លៃអវិជ្ជមានទៅជា 0។ ជួរដេកទីមួយមាន 0 ចំនួនបី។','demo',2,'zeros pop'),
 ('l07','line','Mean របស់ជួរដេកទីមួយគឺ 0.1324 និង Variance គឺ 0.0231។ ជួរដេកទីពីរមាន Mean 0.2170 និង Variance 0.0398។','demo',3,'#8 growth-curve mean line'),
 ('h01','hold',4.0,'demo',4,'reading: dim=-1 per row'),
 ('l08','line','សាកទាយ៖ ក្រោយដក Mean ហើយចែកនឹង Standard Deviation តើជួរដេកនីមួយៗមាន Mean និង Variance ប៉ុន្មាន?','predict',0,'question'),
 ('h02','hold',3.4,'predict',4,'think'),
 ('h03','hold',1.4,'predict',2,'simulated selection + #4 snap-zoom'),
 ('l09','line','ចម្លើយ៖ Mean 0 និង Variance 1។ ឧទាហរណ៍ 0.2260 ក្លាយជា 0.6159 ហើយ 0 ក្លាយជា −0.8719។','predict',1,'bars recenter'),
 ('l10','line','យើងដាក់គំនិតនេះក្នុង Class LayerNorm។ eps តូចមួយ 1e-5 ត្រូវបូកនឹង Variance ដើម្បីជៀសវាងការចែកនឹងសូន្យ។','cls',2,'#18 digital-zoom eps'),
 ('l11','line','LayerNorm មាន Trainable Parameters ពីរ៖ scale និង shift។ ដំបូង scale = 1 និង shift = 0 ដូច្នេះគ្មានឥទ្ធិពលទេ។','cls',2,'dials'),
 ('l12','line','ពេល Training Model អាចកែ scale និង shift បើវាជួយឲ្យ Model ធ្វើការល្អជាងលើ Data របស់វា។','cls',3,'dials turn'),
 ('l13','line','យើងប្រើ unbiased=False ពោលគឺចែកនឹង n មិនមែន n − 1 ដើម្បីត្រូវគ្នានឹង GPT-2 ដើម។ ពេល n = 768 ភាពខុសគ្នាតិចតួចណាស់។','cls',3,'n vs n-1'),
 ('h04','hold',4.0,'cls',4,'reading: variance 0.9995 due to eps'),
 ('l14','line','LayerNorm ខុសពី Batch Normalization៖ វា Normalize តាម Features នៃ Input នីមួយៗ ដូច្នេះមិនពឹងលើទំហំ Batch ឡើយ។','compare',1,'#7 zoom-portal row vs column'),
 ('h05','hold',5.4,'compare',4,'reading: LayerNorm vs BatchNorm contrast'),
 ('h06','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l15','line','មេរៀនបន្ទាប់៖ 4.3 Implementing a Feed Forward Network with GELU Activations។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio level','l01',[0,25,90]),('gradient wobble','l02',[0,40,120]),('magazine LayerNorm','l03',[0,20,70]),('paper layer','l05',[0,40,110]),
 ('mean line','l07',[0,50,130]),('snap select','h03',[0,22,40]),('recenter','l09',[0,40,110]),('digital zoom eps','l10',[0,30,90]),('dials turn','l12',[0,50,120]),('zoom portal','l14',[0,30,100]),('checklist','h06',[0,40,130])]
