# Lesson 4.4 — Adding Shortcut Connections. Full-section lesson, NEEDS NARRATION draft (no original, no clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 4.4៖ Adding Shortcut Connections។ ផ្លូវកាត់តូចមួយ ដែលជួយឲ្យ Deep Networks អាចរៀនបាន។','title',0,'#9 studio-reveal bypass pipe'),
 ('l02','line','ពេល Network កាន់តែជ្រៅ Gradients ដែលហូរថយក្រោយកំឡុង Training អាចកាន់តែតូច រហូតស្ទើរតែបាត់។ នេះហៅថា Vanishing Gradient Problem។','why',2,'#8 growth-curve fading flow'),
 ('l03','line','Shortcut Connection ឬ Skip Connection ឬ Residual Connection បូក Input នៃស្រទាប់មួយ ទៅនឹង Output របស់វា។','short',2,'#13 magazine-cover plus node'),
 ('l04','line','វាបង្កើតផ្លូវជំនួសមួយ ឲ្យ Gradient ហូរកាត់ស្រទាប់បាន។ គំនិតនេះមកពី Residual Networks ក្នុង Computer Vision។','short',3,'bypass flow'),
 ('l05','line','ឧទាហរណ៍៖ Network មួយមាន 5 Layers។ Layer នីមួយៗមាន Linear Layer និង GELU ដោយមាន Sizes 3, 3, 3, 3, 3 និង 1។','demo',2,'#11 paper-cutout layers'),
 ('l06','line','Input គឺ [1, 0, −1] ហើយ Target គឺ 0។ យើងគណនា Loss រួចហៅ backward ដើម្បីរក Gradients។','demo',3,'backward arrow'),
 ('l07','line','បន្ទាប់មក យើងមើល Mean នៃតម្លៃដាច់ខាតរបស់ Gradients នៃ Weights ក្នុង Layer នីមួយៗ។','demo',2,'abs-mean chip'),
 ('h01','hold',3.6,'demo',4,'reading: MSELoss target 0'),
 ('l08','line','គ្មាន Shortcut៖ Layer ចុងក្រោយមាន 0.0050 ប៉ុន្តែ Layer ទីមួយមានតែ 0.0002 ប៉ុណ្ណោះ។ Gradient កាន់តែតូច ពេលហូរទៅ Layer ដំបូងៗ។','nosc',3,'#18 digital-zoom tiny bars'),
 ('l09','line','សាកទាយ៖ បើបន្ថែម Shortcut Connections តើ Gradient នៃ Layer ទីមួយនឹងទៅជាយ៉ាងណា?','predict',0,'question'),
 ('h02','hold',3.4,'predict',4,'think'),
 ('h03','hold',1.4,'predict',2,'simulated selection + #4 snap-zoom'),
 ('l10','line','ចម្លើយ៖ ធំជាងមុនច្រើន គឺប្រហែល 0.2217។ Gradients មិនបាត់ទៀតទេ ហើយ Layer ចុងក្រោយមាន 1.3259។','sc',1,'#7 zoom-portal bars rise'),
 ('h04','hold',4.0,'sc',4,'reading: about 1,100 times larger'),
 ('l11','line','ក្នុងកូដ យើងគ្រាន់តែសរសេរ x = x + layer_output ពេល Shapes ត្រូវគ្នា។ Layer ចុងក្រោយ 3 ទៅ 1 មាន Shape ខុសគ្នា ដូច្នេះគ្មាន Shortcut ទេ។','code',2,'#18 digital-zoom code line'),
 ('l12','line','Shortcut Connections នឹងត្រូវដាក់ក្នុង Transformer Block នៃ GPT ដើម្បីឲ្យការ Training Model ធំៗមានស្ថេរភាព។','code',3,'block preview'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l13','line','មេរៀនបន្ទាប់៖ 4.5 Connecting Attention and Linear Layers in a Transformer Block។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio bypass','l01',[0,25,90]),('fading flow','l02',[0,50,130]),('magazine plus','l03',[0,20,70]),('bypass flow','l04',[0,40,110]),
 ('paper layers','l05',[0,40,110]),('backward','l06',[0,40,100]),('tiny bars','l08',[0,40,120]),('snap select','h03',[0,22,40]),('bars rise','l10',[0,40,120]),
 ('code zoom','l11',[0,30,90]),('checklist','h05',[0,40,130])]
