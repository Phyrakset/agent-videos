# Lesson 3.1 — The Problem with Modeling Long Sequences (full-section lesson, NEEDS NARRATION draft; no original, no authorized clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 3.1៖ The Problem with Modeling Long Sequences។ មុនពេលមាន Attention តើ Model ដោះស្រាយប្រយោគវែងៗយ៉ាងដូចម្ដេច?','title',0,'#9 studio-reveal relay'),
 ('l02','line','Chapter 3 ផ្ដោតលើ Attention Mechanism ដែលជាបេះដូងរបស់ LLM។ ប៉ុន្តែដំបូង យើងមើលបញ្ហាដែលវាដោះស្រាយ។','title',1,'#13 magazine-cover term'),
 ('l03','line','ឧបមាថា យើងចង់បកប្រែប្រយោគភាសាអាល្លឺម៉ង់មួយ ទៅជាភាសាអង់គ្លេស។','translate',2,'#11 paper-cutout German words'),
 ('l04','line','សាកទាយមើល៖ បើបកប្រែពាក្យម្ដងមួយៗ តាមលំដាប់ដើម តើបានប្រយោគអង់គ្លេសត្រឹមត្រូវទេ?','translate',0,'question'),
 ('h01','hold',3.4,'translate',4,'think: word by word?'),
 ('h02','hold',1.4,'translate',2,'simulated selection + #4 snap-zoom'),
 ('l05','line','ចម្លើយ៖ ទេ។ ពាក្យម្ដងមួយៗផ្ដល់ “Can you me help this sentence to translate” ដែលខុសវេយ្យាករណ៍អង់គ្លេស។','translate',1,'answer: word-by-word line'),
 ('l06','line','ភាសានីមួយៗមានរចនាសម្ព័ន្ធវេយ្យាករណ៍ខុសគ្នា។ ដូច្នេះ Model ត្រូវយល់បរិបទទាំងមូល ហើយតម្រៀបពាក្យឡើងវិញ។','translate',2,'#3 frame-escape reorder'),
 ('l07','line','ដើម្បីដោះស្រាយ គេប្រើ Neural Network ពីរផ្នែក៖ Encoder និង Decoder។','encdec',1,'two modules slide in'),
 ('l08','line','Encoder អាន និងដំណើរការអត្ថបទទាំងមូលជាមុនសិន បន្ទាប់មក Decoder បង្កើតអត្ថបទបកប្រែ។','encdec',2,'flow arrow'),
 ('l09','line','មុនពេលមាន Transformer ការរៀបចំ Encoder-Decoder ដែលពេញនិយមបំផុត គឺ Recurrent Neural Networks ឬ RNN។','rnn',2,'#13 term badge RNN'),
 ('l10','line','ក្នុង RNN លទ្ធផលពីជំហានមុន ត្រូវបញ្ចូលជា Input នៃជំហានបច្ចុប្បន្ន ដូច្នេះវាសមនឹងទិន្នន័យជាលំដាប់ ដូចជាអត្ថបទ។','rnn',2,'loop arrow'),
 ('l11','line','Encoder អាន Token ម្ដងមួយៗ ហើយធ្វើបច្ចុប្បន្នភាព Hidden State របស់វានៅជំហាននីមួយៗ។','rnn',3,'#1 orbit relay: state passes along'),
 ('l12','line','Hidden State គឺជាស្រទាប់កណ្ដាលមួយក្នុង Neural Network ដែលព្យាយាមចាប់យកអត្ថន័យនៃ Input ទាំងមូល។','rnn',3,'state jar fills'),
 ('l13','line','បន្ទាប់មក Decoder យក Hidden State ចុងក្រោយ ដើម្បីចាប់ផ្ដើមបង្កើតពាក្យបកប្រែ ម្ដងមួយពាក្យ។','rnn',2,'final state hands to decoder'),
 ('h03','hold',4.2,'rnn',4,'reading: no need to know RNN internals'),
 ('l14','line','បញ្ហាធំ៖ ពេល Decode RNN មិនអាចចូលមើល Hidden States មុនៗរបស់ Encoder ដោយផ្ទាល់បានទេ។','limit',2,'#7 zoom-portal locked doors'),
 ('l15','line','វាពឹងតែលើ Hidden State បច្ចុប្បន្នមួយ ដែលត្រូវផ្ទុកព័ត៌មានសំខាន់ៗទាំងអស់។','limit',2,'single bottleneck'),
 ('l16','line','សម្រាប់ប្រយោគវែង និងស្មុគស្មាញ ដែល Dependencies លាតសន្ធឹងឆ្ងាយ បរិបទអាចបាត់បង់។','limit',3,'#8 growth-curve: info lost vs length'),
 ('h04','hold',4.4,'limit',4,'reading: illustrative curve'),
 ('l17','line','ដែនកំណត់នេះហើយ ដែលជំរុញឲ្យគេបង្កើត Attention Mechanism។','limit',1,'spotlight into attention'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l18','line','មេរៀនបន្ទាប់៖ 3.2 Capturing Data Dependencies with Attention Mechanisms។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio reveal','l01',[0,25,90]),('paper cutout','l03',[0,30,90]),('snap select','h02',[0,22,40]),('frame escape reorder','l06',[0,40,120]),
 ('orbit relay','l11',[0,60,140]),('state handoff','l13',[0,40,120]),('zoom portal','l14',[0,30,100]),('growth curve','l16',[0,50,120]),('checklist','h05',[0,40,130])]
