# Lesson 3.2 — Capturing Data Dependencies with Attention Mechanisms (full-section lesson, NEEDS NARRATION draft; no original, no authorized clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 3.2៖ Capturing Data Dependencies with Attention Mechanisms។ តើ Attention ដោះស្រាយបញ្ហារបស់ RNN យ៉ាងដូចម្ដេច?','title',0,'#9 studio-reveal searchlight'),
 ('l02','line','RNN ដំណើរការល្អសម្រាប់ប្រយោគខ្លី តែមិនល្អសម្រាប់អត្ថបទវែង ព្រោះវាមិនអាចចូលមើលពាក្យមុនៗដោយផ្ទាល់។','recall',1,'short ok / long fades'),
 ('l03','line','នៅឆ្នាំ 2014 អ្នកស្រាវជ្រាវបានបង្កើត Bahdanau Attention Mechanism សម្រាប់ RNN។','bahdanau',2,'#6 headline-story 2014'),
 ('l04','line','វាកែ Encoder-Decoder RNN ឲ្យ Decoder អាចជ្រើសចូលមើលផ្នែកផ្សេងៗនៃ Input នៅជំហាន Decode នីមួយៗ។','bahdanau',2,'beams from decoder step'),
 ('l05','line','មានន័យថា Decoder អាចចូលដល់ Input Tokens ទាំងអស់ ដោយជ្រើសរើស។','bahdanau',3,'all beams on'),
 ('l06','line','ប៉ុន្តែ Token ខ្លះសំខាន់ជាង Token ខ្លះ សម្រាប់ការបង្កើត Output Token មួយ។','bahdanau',3,'beam widths differ'),
 ('l07','line','សាកជ្រើសមើល៖ ពេល Decoder បង្កើតពាក្យ help តើពាក្យ Input ណាគួរទទួល Attention ខ្លាំងជាងគេ?','choose',0,'question'),
 ('h01','hold',3.4,'choose',4,'think: which input word'),
 ('h02','hold',1.4,'choose',2,'simulated selection + #4 snap-zoom'),
 ('l08','line','ចម្លើយ៖ helfen ព្រោះវាមានន័យថា help។ Decoder ផ្ដោតលើវាខ្លាំងជាងពាក្យដទៃ។','choose',1,'answer reveal'),
 ('l09','line','កម្រិតសំខាន់នេះ ត្រូវបានកំណត់ដោយ Attention Weights ដែលយើងនឹងគណនានៅមេរៀនក្រោយៗ។','weights',2,'#8 growth-curve bars rise'),
 ('h03','hold',3.8,'weights',4,'reading: bars illustrative'),
 ('l10','line','បីឆ្នាំក្រោយមក ឆ្នាំ 2017 អ្នកស្រាវជ្រាវរកឃើញថា RNN មិនចាំបាច់ សម្រាប់ Deep Neural Networks ផ្នែក Natural Language Processing ទេ។','transformer',2,'#3 frame-escape RNN chain leaves'),
 ('l11','line','ពួកគេបានស្នើ Transformer Architecture ដើម ដែលមាន Self-Attention ដោយទាញគំនិតពី Bahdanau Attention។','transformer',3,'#13 magazine-cover Transformer'),
 ('l12','line','Self-Attention អនុញ្ញាតឲ្យទីតាំងនីមួយៗក្នុង Input Sequence ពិនិត្យភាពពាក់ព័ន្ធ ឬ Attend ទៅគ្រប់ទីតាំងផ្សេងទៀត ក្នុង Sequence តែមួយ។','self',2,'#1 orbit beams token to all'),
 ('l13','line','ដោយវិធីនេះ វាធ្វើឲ្យ Representation នៃ Input នីមួយៗ កាន់តែមានបរិបទ។','self',2,'tokens glow richer'),
 ('l14','line','Self-Attention ជាធាតុសំខាន់នៃ LLM សម័យថ្មី ដែលផ្អែកលើ Transformer ដូចជា GPT Series។','self',1,'GPT badge'),
 ('h04','hold',5.4,'self',4,'reading: Bahdanau vs Self-Attention contrast'),
 ('l15','line','Chapter នេះ ផ្ដោតលើការសរសេរកូដ និងយល់ Self-Attention ដែលប្រើក្នុង GPT-like Models។','self',1,'#15 zoom-through-cut to chapter focus'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l16','line','មេរៀនបន្ទាប់៖ 3.3 Attending to Different Parts of the Input with Self-Attention។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio reveal','l01',[0,25,90]),('headline 2014','l03',[0,30,90]),('beams','l05',[0,30,90]),('snap select','h02',[0,22,40]),
 ('bars rise','l09',[0,40,120]),('frame escape','l10',[0,50,140]),('magazine cover','l11',[0,30,100]),('orbit beams','l12',[0,60,160]),('zoom through','l15',[0,40,110]),('checklist','h05',[0,40,130])]
