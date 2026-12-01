# Lesson 4.5 — Connecting Attention and Linear Layers in a Transformer Block. Full-section lesson, NEEDS NARRATION draft (no original, no clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 4.5៖ Connecting Attention and Linear Layers in a Transformer Block។ ឥឡូវយើងផ្គុំគ្រឿងទាំងអស់ចូលគ្នា។','title',0,'#9 studio-reveal block assembly'),
 ('l02','line','Transformer Block គឺជាគ្រឿងផ្សំស្នូលរបស់ GPT។ ក្នុង GPT-2 ទំហំ 124 Million វាត្រូវបានធ្វើម្ដងហើយម្ដងទៀតចំនួន 12 ដង។','why',2,'#11 paper-cutout 12 blocks'),
 ('l03','line','វាផ្គុំ Multi-Head Attention, LayerNorm, Dropout, Feed Forward Network ជាមួយ GELU និង Shortcut Connections ចូលគ្នា។','why',3,'parts fly in'),
 ('l04','line','ផ្នែកទីមួយ៖ LayerNorm បន្ទាប់មក Multi-Head Attention និង Dropout រួចបូក Input ដើមតាម Shortcut។','flow',2,'#8 growth-curve path one'),
 ('l05','line','ផ្នែកទីពីរ៖ LayerNorm បន្ទាប់មក Feed Forward និង Dropout ហើយបូក Shortcut ម្ដងទៀត។','flow',3,'path two'),
 ('l06','line','ការដាក់ LayerNorm មុន Attention និង Feed Forward ហៅថា Pre-LayerNorm។ Transformer ដើមប្រើ Post-LayerNorm ដែលច្រើនតែធ្វើឲ្យ Training មិនសូវល្អ។','flow',2,'#13 magazine-cover Pre-LN'),
 ('l07','line','Attention វិភាគទំនាក់ទំនងរវាង Tokens ក្នុង Sequence។ Feed Forward កែប្រែទិន្នន័យនៅ Position នីមួយៗដាច់ដោយឡែក។','roles',2,'#7 zoom-portal roles'),
 ('h01','hold',4.0,'roles',4,'reading: across tokens vs per token'),
 ('l08','line','សាកទាយ៖ Input មាន shape (2, 4, 768)។ តើ Output នៃ Transformer Block មាន shape អ្វី?','predict',0,'question'),
 ('h02','hold',3.4,'predict',4,'think'),
 ('h03','hold',1.4,'predict',2,'simulated selection + #4 snap-zoom'),
 ('l09','line','ចម្លើយ៖ (2, 4, 768) ដូច Input។ Transformer Block រក្សា Shape ដើម ដូច្នេះយើងអាច Stack វាបន្តគ្នាបាន។','shape',1,'shape match'),
 ('l10','line','ទោះ Shape ដូចគ្នាក៏ដោយ Output Vector នីមួយៗឥឡូវជា Context Vector ដែលផ្ទុកព័ត៌មានពី Input Sequence ទាំងមូល។','shape',3,'context glow'),
 ('l11','line','Transformer Block មួយមាន Parameters ចំនួន 7,085,568។ ប្រហែលពីរភាគបីស្ថិតនៅក្នុង Feed Forward។','params',2,'#18 digital-zoom count'),
 ('h04','hold',4.6,'params',4,'reading: breakdown and x12'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l12','line','មេរៀនបន្ទាប់៖ 4.6 Coding the GPT Model។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio assembly','l01',[0,25,90]),('paper 12 blocks','l02',[0,40,110]),('parts fly','l03',[0,40,120]),('path one','l04',[0,50,130]),
 ('path two','l05',[0,50,130]),('magazine preLN','l06',[0,20,90]),('zoom portal roles','l07',[0,30,100]),('snap select','h03',[0,22,40]),('shape match','l09',[0,40,110]),
 ('digital zoom count','l11',[0,30,90]),('checklist','h05',[0,40,130])]
