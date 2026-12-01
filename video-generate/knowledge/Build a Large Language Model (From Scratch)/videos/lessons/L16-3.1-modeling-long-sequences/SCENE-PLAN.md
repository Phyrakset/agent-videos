# Scene and effects plan: Lesson 3.1 (The Problem with Modeling Long Sequences)

**Visual identity:** “Telegraph Relay”: teal-black background with a wave motif. Brass relay cells (h1…h5) pass one glowing state orb along the chain, and signal red marks lost context.

**Hands-on moment:** Predict: does word-by-word translation of “Kannst du mir helfen diesen Satz zu übersetzen” give correct English? (3.4 s think ring, cursor press with snap zoom, then the answer: No.) The word-by-word line is shown struck through, then the correct English words escape the frame and drop into the right order.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (title), #13 Magazine Cover (Chapter 3 and RNN terms), #11 Paper Cutout (German word tiles), #4 Snap Zoom (selection), #3 Frame Escape (word reorder), #1 Orbit (state orb relayed through h1…h5), #7 Zoom Portal (locked encoder states), #8 Growth Curve (illustrative context-loss curve), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 2.8 used a plum ticket look with a grid motif, a two-door contrast and a shape quiz. This lesson uses a teal telegraph-relay look with a wave motif. Its interaction is a translation prediction followed by a frame-escape reorder, and it shows the bottleneck as locked states feeding one wire.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 8.33 | មេរៀន 3.1៖ The Problem with Modeling Long Sequences។ មុនពេលមាន Attention តើ Model ដោះស្រាយប្រយោគវែងៗយ៉ាងដូចម្ដេច? | #9 studio-reveal relay |
| l02 | title | 8.33 | 6.57 | Chapter 3 ផ្ដោតលើ Attention Mechanism ដែលជាបេះដូងរបស់ LLM។ ប៉ុន្តែដំបូង យើងមើលបញ្ហាដែលវាដោះស្រាយ។ | #13 magazine-cover term |
| l03 | translate | 14.90 | 3.87 | ឧបមាថា យើងចង់បកប្រែប្រយោគភាសាអាល្លឺម៉ង់មួយ ទៅជាភាសាអង់គ្លេស។ | #11 paper-cutout German words |
| l04 | translate | 18.77 | 4.93 | សាកទាយមើល៖ បើបកប្រែពាក្យម្ដងមួយៗ តាមលំដាប់ដើម តើបានប្រយោគអង់គ្លេសត្រឹមត្រូវទេ? | question |
| h01 | translate | 23.70 | 3.40 | *(hold)* | think: word by word? |
| h02 | translate | 27.10 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l05 | translate | 28.50 | 7.40 | ចម្លើយ៖ ទេ។ ពាក្យម្ដងមួយៗផ្ដល់ “Can you me help this sentence to translate” ដែលខុសវេយ្យាករណ៍អង់គ្លេស។ | answer: word-by-word line |
| l06 | translate | 35.90 | 6.10 | ភាសានីមួយៗមានរចនាសម្ព័ន្ធវេយ្យាករណ៍ខុសគ្នា។ ដូច្នេះ Model ត្រូវយល់បរិបទទាំងមូល ហើយតម្រៀបពាក្យឡើងវិញ។ | #3 frame-escape reorder |
| l07 | encdec | 42.00 | 5.10 | ដើម្បីដោះស្រាយ គេប្រើ Neural Network ពីរផ្នែក៖ Encoder និង Decoder។ | two modules slide in |
| l08 | encdec | 47.10 | 5.80 | Encoder អាន និងដំណើរការអត្ថបទទាំងមូលជាមុនសិន បន្ទាប់មក Decoder បង្កើតអត្ថបទបកប្រែ។ | flow arrow |
| l09 | rnn | 52.90 | 7.63 | មុនពេលមាន Transformer ការរៀបចំ Encoder-Decoder ដែលពេញនិយមបំផុត គឺ Recurrent Neural Networks ឬ RNN។ | #13 term badge RNN |
| l10 | rnn | 60.53 | 6.70 | ក្នុង RNN លទ្ធផលពីជំហានមុន ត្រូវបញ្ចូលជា Input នៃជំហានបច្ចុប្បន្ន ដូច្នេះវាសមនឹងទិន្នន័យជាលំដាប់ ដូចជាអត្ថបទ។ | loop arrow |
| l11 | rnn | 67.23 | 5.93 | Encoder អាន Token ម្ដងមួយៗ ហើយធ្វើបច្ចុប្បន្នភាព Hidden State របស់វានៅជំហាននីមួយៗ។ | #1 orbit relay: state passes along |
| l12 | rnn | 73.17 | 6.57 | Hidden State គឺជាស្រទាប់កណ្ដាលមួយក្នុង Neural Network ដែលព្យាយាមចាប់យកអត្ថន័យនៃ Input ទាំងមូល។ | state jar fills |
| l13 | rnn | 79.73 | 6.10 | បន្ទាប់មក Decoder យក Hidden State ចុងក្រោយ ដើម្បីចាប់ផ្ដើមបង្កើតពាក្យបកប្រែ ម្ដងមួយពាក្យ។ | final state hands to decoder |
| h03 | rnn | 85.83 | 4.20 | *(hold)* | reading: no need to know RNN internals |
| l14 | limit | 90.03 | 6.17 | បញ្ហាធំ៖ ពេល Decode RNN មិនអាចចូលមើល Hidden States មុនៗរបស់ Encoder ដោយផ្ទាល់បានទេ។ | #7 zoom-portal locked doors |
| l15 | limit | 96.20 | 4.87 | វាពឹងតែលើ Hidden State បច្ចុប្បន្នមួយ ដែលត្រូវផ្ទុកព័ត៌មានសំខាន់ៗទាំងអស់។ | single bottleneck |
| l16 | limit | 101.07 | 5.40 | សម្រាប់ប្រយោគវែង និងស្មុគស្មាញ ដែល Dependencies លាតសន្ធឹងឆ្ងាយ បរិបទអាចបាត់បង់។ | #8 growth-curve: info lost vs length |
| h04 | limit | 106.47 | 4.40 | *(hold)* | reading: illustrative curve |
| l17 | limit | 110.87 | 4.23 | ដែនកំណត់នេះហើយ ដែលជំរុញឲ្យគេបង្កើត Attention Mechanism។ | spotlight into attention |
| h05 | recap | 115.10 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l18 | recap | 119.70 | 6.17 | មេរៀនបន្ទាប់៖ 3.2 Capturing Data Dependencies with Attention Mechanisms។ | next chip |
