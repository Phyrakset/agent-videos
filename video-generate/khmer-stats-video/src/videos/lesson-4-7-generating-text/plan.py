# Lesson 4.7 — Generating Text. Full-section lesson, NEEDS NARRATION draft (no original clip reused).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 4.7៖ Generating Text។ GPT Model របស់យើងសាកបង្កើតអត្ថបទជាលើកដំបូង។','title',0,'#9 studio-reveal typewriter'),
 ('l02','line','GPT បង្កើតអត្ថបទម្ដងមួយ Token។ រាល់ជំហាន វាទាយ Token បន្ទាប់ រួចបន្ថែមវាទៅក្នុង Input សម្រាប់ជំហានបន្ទាប់។','loop',2,'#8 growth-curve loop arrow'),
 ('l03','line','ក្នុងមួយជំហាន Model បញ្ចេញ Logits ដែលមាន shape (batch, n_tokens, 50257)។ យើងយកតែ Logits របស់ Token ចុងក្រោយប៉ុណ្ណោះ។','step',2,'last row highlight'),
 ('l04','line','Softmax បំប្លែង Logits ទៅជា Probabilities ហើយ argmax ជ្រើសរើស Token ID ដែលមាន Probability ខ្ពស់បំផុត។ នេះហៅថា Greedy Decoding។','step',3,'#13 magazine-cover argmax'),
 ('l05','line','តាមពិត Softmax មិនប្ដូរលំដាប់តម្លៃទេ ដូច្នេះ argmax លើ Logits ផ្ទាល់ក៏ផ្ដល់ Token ដូចគ្នាដែរ។','step',2,'same winner'),
 ('l06','line','Function generate_text_simple ធ្វើជំហាននេះម្ដងហើយម្ដងទៀត ហើយកាត់ Context ឲ្យនៅត្រឹម context_size Tokens ចុងក្រោយ។','code',2,'#18 digital-zoom loop code'),
 ('l07','line','យើងចាប់ផ្ដើមពីអត្ថបទ Hello, I am ដែលបំប្លែងទៅជា Token IDs 15496, 11, 314 និង 716។','demo',2,'#11 paper-cutout tokens'),
 ('l08','line','យើងហៅ model.eval() ដើម្បីបិទ Dropout រួចបង្កើត Tokens ថ្មីចំនួន 6។ Output មាន Token IDs សរុប 10។','demo',3,'tokens append'),
 ('h01','hold',3.6,'demo',4,'reading: output IDs'),
 ('l09','line','សាកទាយ៖ Model នេះមិនទាន់បាន Training ទេ។ តើអត្ថបទដែលចេញមកនឹងមើលទៅយ៉ាងណា?','predict',0,'question'),
 ('h02','hold',3.4,'predict',4,'think'),
 ('h03','hold',1.4,'predict',2,'simulated selection + #4 snap-zoom'),
 ('l10','line','ចម្លើយ៖ Hello, I am Featureiman Byeswickattribute argue។ ពាក្យគ្មានន័យ ព្រោះ Weights របស់ Model នៅតែជាតម្លៃ Random។','result',1,'#7 zoom-portal typed output'),
 ('l11','line','Probability ខ្ពស់បំផុតក្នុងជំហាននីមួយៗមានត្រឹមប្រហែល 0.0002 ប៉ុណ្ណោះ ជិតនឹង 1 ចែក 50,257 ដែលស្ទើរតែជាការទាយដោយចៃដន្យ។','result',3,'tiny probability bars'),
 ('l12','line','នៅជំពូកទី 5 យើងនឹង Train Model នេះ ដើម្បីឲ្យវាបង្កើតអត្ថបទដែលមានន័យ។','result',2,'chapter 5 chip'),
 ('h04','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l13','line','មេរៀនបន្ទាប់៖ 5.1 Evaluating Generative Text Models។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio typewriter','l01',[0,25,90]),('loop arrow','l02',[0,50,130]),('last row','l03',[0,40,110]),('magazine argmax','l04',[0,30,100]),
 ('code zoom','l06',[0,30,100]),('paper tokens','l07',[0,40,110]),('tokens append','l08',[0,60,150]),('snap select','h03',[0,22,40]),('typed output','l10',[0,40,120]),
 ('tiny probs','l11',[0,40,120]),('checklist','h04',[0,40,130])]
