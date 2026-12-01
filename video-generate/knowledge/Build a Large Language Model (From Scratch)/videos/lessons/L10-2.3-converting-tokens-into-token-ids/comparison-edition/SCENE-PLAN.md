# Scene and effects plan — Lesson 2.3 comparison edition

**Visual identity:** “Locker Room” — steel blue with orange numbered lockers and expanding rings.

**Central demonstration / interaction:** Unique Tokens are sorted into numbered lockers; viewer predicts the Token IDs for “Hello , Dara .” (think ring, cursor, reveal [3, 0, 2, 1]); decode runs the lookup in reverse; “Mira” shakes as missing; quiz asks what ID 2 decodes to.

**Catalog effects used:** #9 studio-reveal, #11 locker sort, #5 headline pop, #4 snap-zoom (predict), #12 ID counter reveal, #15 zoom-through reverse (decode), #18 error shake, #20 checklist

**Versus the original:** The original (65.07 s, partial coverage) explained vocabulary, encode, decode and the unknown-word failure on a classroom sentence; this edition adds a predict-then-reveal encode step, the book's real 1,130-Token Verdict vocabulary, the book's SimpleTokenizerV1 sentence with all 21 recomputed IDs, the KeyError example and an answered quiz.

## Measured items

| id | scene | start s | dur s | narration | effect cue |
|---|---|---|---|---|---|
| p01 | title | 0.00 | 3.20 | យើងបានបំបែកអត្ថបទជា Tokens រួចហើយ។ | studio-reveal |
| p02 | title | 3.20 | 3.53 | តើធ្វើដូចម្តេចឱ្យ Token នីមួយៗមានលេខ? | question |
| p03 | vocab | 6.73 | 4.50 | យើងប្រមូល Tokens ខុសៗគ្នាពីអត្ថបទបង្វឹក រួចរៀបតាមលំដាប់កំណត់។ | sort unique tokens |
| p04 | vocab | 11.23 | 4.00 | បន្ទាប់មក យើងផ្ដល់លេខគត់មួយឱ្យ Token នីមួយៗ។ | lockers numbered |
| p05 | vocab | 15.23 | 2.10 | Token ដដែលប្រើ ID ដដែល។ | same token same ID |
| p06 | vocab | 17.33 | 2.90 | តារាងនេះហៅថា Vocabulary។ | headline vocabulary |
| h01 | vocab | 20.23 | 3.40 | *(hold)* | reading: Verdict vocabulary 1,130 |
| p07 | encode | 23.63 | 5.30 | Encode រកលេខរបស់ Token នីមួយៗក្នុង Vocabulary ហើយរក្សាលំដាប់ដើមក្នុងប្រយោគ។ សម្រាប់ «Hello, | encode lookup |
| h02 | encode | 28.93 | 3.40 | *(hold)* | think pause |
| h03 | encode | 32.33 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| p08 | encode | 33.73 | 3.87 | Dara.» យើងបាន Token IDs បី សូន្យ ពីរ មួយ។ | answer reveal IDs |
| h09 | encode | 37.60 | 6.00 | *(hold)* | reading: book SimpleTokenizerV1 example (21 IDs) |
| p09 | decode | 43.60 | 2.10 | Decode ប្រើតារាងបញ្ច្រាស។ | zoom-through reverse |
| p10 | decode | 45.70 | 3.70 | យើងចាប់ផ្ដើមពី ID នីមួយៗ ដើម្បីរក Token របស់វា។ | reverse lookup |
| p11 | decode | 49.40 | 6.40 | បន្ទាប់មក ភ្ជាប់ Tokens ហើយរៀបចំចន្លោះជុំវិញសញ្ញាវណ្ណយុត្តិ ដើម្បីបានអត្ថបទដែលអាចអានបាន។ | join + spacing |
| p12 | unknown | 55.80 | 1.77 | Vocabulary តូចមានដែនកំណត់។ | headline limits |
| p13 | unknown | 57.57 | 4.33 | បើយើងសាក Encode «Mira» តារាងនេះគ្មាន Token នោះទេ។ | Mira missing |
| p14 | unknown | 61.90 | 3.07 | Tokenizer សាមញ្ញនេះមិនអាចផ្ដល់ ID បាន។ | error shake |
| h04 | unknown | 64.97 | 3.20 | *(hold)* | reading: KeyError example |
| p15 | unknown | 68.17 | 4.17 | មេរៀនបន្ទាប់នឹងបង្ហាញពីរបៀបដោះស្រាយ Unknown Token។ | next lesson |
| p16 | quiz | 72.33 | 2.43 | សាកឆ្លើយមើល។ | quiz intro |
| p17 | quiz | 74.77 | 3.87 | បើ ID គឺពីរ តើ Decode ត្រូវផ្ដល់ Token មួយណា? | quiz |
| h05 | quiz | 78.63 | 3.60 | *(hold)* | think pause |
| h06 | quiz | 82.23 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| h07 | quiz | 83.63 | 3.20 | *(hold)* | answer reveal |
| h08 | recap | 86.83 | 5.00 | *(hold)* | checklist answer recap |
