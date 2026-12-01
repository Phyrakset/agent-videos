# Lesson 3.3 — Attending to Different Parts of the Input with Self-Attention (3.3.1 + 3.3.2). Full-section lesson, NEEDS NARRATION draft.
# video-05-attention-which-words-matter exists only as a prompt (no rendered original, no authorized clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 3.3៖ Attending to Different Parts of the Input with Self-Attention។ លើកនេះ យើងគណនា Attention ពិតៗជាលើកដំបូង។','title',0,'#9 studio-reveal mixing desk'),
 ('l02','line','ពាក្យ Self មានន័យថា Attention Weights ត្រូវគណនាដោយភ្ជាប់ទីតាំងផ្សេងៗ ក្នុង Input Sequence តែមួយ។','title',1,'#13 magazine-cover term Self'),
 ('l03','line','វាខុសពី Attention បែបចាស់ ដែលផ្ដោតលើទំនាក់ទំនងរវាង Sequence ពីរ ដូចជា Input និង Output។','title',2,'two sequences vs one'),
 ('l04','line','ផ្នែក 3.3.1៖ ចាប់ផ្ដើមពី Self-Attention សាមញ្ញ ដែលគ្មាន Trainable Weights។ វាសម្រាប់ពន្យល់គំនិតប៉ុណ្ណោះ មិនមែនកំណែដែល Transformer ប្រើទេ។','inputs',1,'section badge'),
 ('l05','line','Input គឺប្រយោគ Your journey starts with one step ដែលបម្លែងជា Embedding Vectors 3 Dimensions រួចហើយ។','inputs',2,'#11 paper-cutout rows'),
 ('l06','line','គោលដៅ៖ គណនា Context Vector z សម្រាប់ Input នីមួយៗ។ Context Vector គឺជា Weighted Sum នៃ Inputs ទាំងអស់។','inputs',2,'z placeholder'),
 ('l07','line','វាធ្វើឲ្យតំណាងនៃពាក្យនីមួយៗ មានព័ត៌មានពីពាក្យផ្សេងទៀតក្នុងប្រយោគ។','inputs',3,'info flows into z'),
 ('l08','line','ជំហានទី 1៖ យក journey ជា Query x2 ហើយគណនា Dot Product ជាមួយ Input នីមួយៗ ដើម្បីបាន Attention Scores ω។','step1',2,'query beam'),
 ('l09','line','Dot Product គឺគុណធាតុតាមទីតាំង រួចបូកបញ្ចូលគ្នា។ Your ជាមួយ journey ទទួលបាន 0.9544។','step1',2,'#18 digital-zoom on the products'),
 ('l10','line','Dot Product ធំ មានន័យថា Vectors ទាំងពីរស្រដៀងគ្នាខ្លាំង ដូច្នេះ Attend គ្នាខ្លាំង។','step1',3,'score bars'),
 ('h01','hold',4.4,'step1',4,'reading: six real scores'),
 ('l11','line','ជំហានទី 2៖ Normalize Scores ឲ្យបូកស្មើ 1 ដើម្បីបាន Attention Weights។','step2',2,'faders'),
 ('l12','line','វិធីសាមញ្ញគឺចែកនឹងផលបូក ប៉ុន្តែក្នុងការអនុវត្ត គេប្រើ Softmax ព្រោះវាដោះស្រាយតម្លៃខ្លាំងៗបានល្អ និងមាន Gradient ល្អពេល Training។','step2',2,'sum vs softmax'),
 ('l13','line','គួរប្រើ torch.softmax ជាជាង Softmax ដែលសរសេរខ្លួនឯង ព្រោះវាជៀសវាង Overflow និង Underflow។','step2',3,'code chip'),
 ('l14','line','សាកទាយ៖ សម្រាប់ Query journey តើពាក្យណាទទួល Attention Weight ខ្ពស់ជាងគេ?','predict',0,'question'),
 ('h02','hold',3.4,'predict',4,'think: highest weight'),
 ('h03','hold',1.4,'predict',2,'simulated selection + #4 snap-zoom'),
 ('l15','line','ចម្លើយ៖ journey ខ្លួនឯង 0.2379 ហើយជិតបំផុតគឺ starts 0.2333។ Weights ទាំងប្រាំមួយបូកស្មើ 1។','predict',1,'answer + faders'),
 ('l16','line','ជំហានទី 3៖ គុណ Input នីមួយៗនឹង Attention Weight របស់វា រួចបូកទាំងអស់ ដើម្បីបាន Context Vector z2។','step3',2,'#11 weighted rows slide into sum'),
 ('l17','line','លទ្ធផល z2 គឺ 0.4419, 0.6515, 0.5683។','step3',3,'#4 snap-zoom z2'),
 ('l18','line','ផ្នែក 3.3.2៖ ឥឡូវគណនាសម្រាប់ Input ទាំងអស់ក្នុងពេលតែមួយ។','all',1,'#7 zoom-portal to 6x6'),
 ('l19','line','Attention Scores ទាំងអស់ គឺ inputs @ inputs.T ដែលផ្ដល់ Matrix 6 × 6។','all',2,'#12 grid build heatmap'),
 ('l20','line','torch.softmax ដោយ dim=-1 Normalize ជួរដេកនីមួយៗ ឲ្យបូកស្មើ 1។','all',2,'rows sum to 1'),
 ('l21','line','បន្ទាប់មក attn_weights @ inputs ផ្ដល់ Context Vectors ទាំង 6។ ជួរដេកទី 2 ដូចគ្នានឹង z2 ដែលយើងគណនាមុននេះ។','all',3,'row 2 match'),
 ('h04','hold',4.4,'all',4,'reading: matmul replaces for-loops'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l22','line','មេរៀនបន្ទាប់៖ 3.4 Implementing Self-Attention with Trainable Weights។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio reveal','l01',[0,25,90]),('paper cutout rows','l05',[0,30,90]),('query beams','l08',[0,40,120]),('digital zoom','l09',[0,30,100]),
 ('faders','l12',[0,60,150]),('snap select','h03',[0,22,40]),('weighted sum','l16',[0,60,150]),('z2 snap','l17',[0,15,50]),('grid build','l19',[0,40,100]),('row match','l21',[0,60,150]),('checklist','h05',[0,40,130])]
