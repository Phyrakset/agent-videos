# Lesson 4.3 — Implementing a Feed Forward Network with GELU Activations. Full-section lesson, NEEDS NARRATION draft (no original, no clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 4.3៖ Implementing a Feed Forward Network with GELU Activations។ ស្រទាប់តូចមួយក្នុង Transformer Block ដែលធ្វើការងារធំ។','title',0,'#9 studio-reveal curve lab'),
 ('l02','line','Activation Functions ជួយឲ្យ Neural Network រៀនទំនាក់ទំនងដែលមិនមែនជាបន្ទាត់ត្រង់។ ReLU គឺជាជម្រើសសាមញ្ញ និងពេញនិយម។','why',2,'#11 paper-cutout relu card'),
 ('l03','line','ប៉ុន្តែក្នុង LLMs ដូចជា GPT-2 គេប្រើ GELU ឬ Gaussian Error Linear Unit វិញ។','why',2,'#13 magazine-cover GELU'),
 ('l04','line','GELU ពិតប្រាកដគឺ x គុណនឹង Φ(x) ដែល Φ ជា Cumulative Distribution Function នៃ Standard Gaussian។ GPT-2 ប្រើរូបមន្ត tanh ប្រហាក់ប្រហែល ដែលគណនាលឿនជាង។','formula',3,'#18 digital-zoom formula'),
 ('l05','line','មើលក្រាហ្វ៖ ReLU ស្មើ 0 ពេល x អវិជ្ជមាន ហើយបត់កែងនៅ 0។ GELU រលូនគ្រប់ទីកន្លែង ហើយមានតម្លៃអវិជ្ជមានតូចៗ។','curve',2,'#8 growth-curve draw'),
 ('l06','line','ដោយសារ GELU មិនស្មើ 0 សម្រាប់ x អវិជ្ជមាន Neurons ដែលទទួល Input អវិជ្ជមាន នៅតែអាចចូលរួមក្នុង Training បាន។','curve',3,'negative dip glow'),
 ('h01','hold',4.0,'curve',4,'reading: GELU minimum'),
 ('l07','line','សាកទាយ៖ បើ x ស្មើ −1 តើ GELU ផ្ដល់តម្លៃប៉ុន្មាន?','predict',0,'question'),
 ('h02','hold',3.4,'predict',4,'think'),
 ('h03','hold',1.4,'predict',2,'simulated selection + #4 snap-zoom'),
 ('l08','line','ចម្លើយ៖ ប្រហែល −0.159។ ReLU នៃ −1 ស្មើ 0 ប៉ុន្តែ GELU រក្សាតម្លៃអវិជ្ជមានតូចមួយ។','predict',1,'point on curve'),
 ('l09','line','ឥឡូវយើងដាក់ GELU ក្នុង FeedForward Module។ វាមាន Linear Layers ពីរ ហើយ GELU នៅចន្លោះកណ្ដាល។','ffn',2,'#11 paper-cutout module'),
 ('l10','line','Linear ទីមួយពង្រីក emb_dim ពី 768 ទៅ 3,072 គឺបួនដង។ Linear ទីពីរបង្រួមវាត្រឡប់មក 768 វិញ។','ffn',3,'expand-contract funnel'),
 ('l11','line','ឧទាហរណ៍៖ Input មាន shape (2, 3, 768) គឺ Batch 2 និង 3 Tokens។ Output ក៏មាន shape (2, 3, 768) ដូចគ្នា។','shape',2,'#7 zoom-portal shapes'),
 ('l12','line','ការពង្រីកទៅ Space ធំជាងមុន ជួយឲ្យ Model ស្វែងរក Representations ដែលសម្បូរបែបជាង។','shape',3,'hidden 3072 glow'),
 ('l13','line','ហើយដោយសារ Input និង Output មានទំហំដូចគ្នា យើងអាច Stack Layers ជាច្រើនបន្តគ្នាបានយ៉ាងងាយ។','shape',3,'stacked blocks'),
 ('l14','line','FeedForward មួយនេះមាន Parameters ចំនួន 4,722,432 ឬប្រហែល 4.7 លាន។','params',2,'#18 digital-zoom count'),
 ('h04','hold',4.4,'params',4,'reading: parameter breakdown'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l15','line','មេរៀនបន្ទាប់៖ 4.4 Adding Shortcut Connections។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio curve','l01',[0,25,90]),('paper relu','l02',[0,30,90]),('magazine GELU','l03',[0,20,70]),('digital zoom formula','l04',[0,30,90]),
 ('curve draw','l05',[0,50,130]),('snap select','h03',[0,22,40]),('point on curve','l08',[0,40,110]),('paper module','l09',[0,40,110]),('funnel','l10',[0,50,130]),
 ('zoom portal','l11',[0,30,100]),('digital zoom count','l14',[0,30,90]),('checklist','h05',[0,40,130])]
