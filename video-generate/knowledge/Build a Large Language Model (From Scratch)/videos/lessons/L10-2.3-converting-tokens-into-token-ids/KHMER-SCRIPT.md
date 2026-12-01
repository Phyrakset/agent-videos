# Lesson 2.3 — How Tokens Get Their IDs

| Scene | Focus | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | Hook | យើងបានបំបែកអត្ថបទជា Tokens រួចហើយ។ តើធ្វើដូចម្តេចឱ្យ Token នីមួយៗមានលេខ? | [Hello] [,] [Dara] [.] → Token IDs |
| 2 | Build Vocabulary | យើងប្រមូល Tokens ខុសៗគ្នាពីអត្ថបទបង្វឹក រួចរៀបតាមលំដាប់កំណត់។ បន្ទាប់មក យើងផ្ដល់លេខគត់មួយឱ្យ Token នីមួយៗ។ Token ដដែលប្រើ ID ដដែល។ តារាងនេះហៅថា Vocabulary។ | Comma → 0 · Period → 1 · Dara → 2 · Hello → 3 |
| 3 | Encode | Encode រកលេខរបស់ Token នីមួយៗក្នុង Vocabulary ហើយរក្សាលំដាប់ដើមក្នុងប្រយោគ។ សម្រាប់ «Hello, Dara.» យើងបាន Token IDs បី សូន្យ ពីរ មួយ។ | Hello , Dara . → [3, 0, 2, 1] |
| 4 | Decode | Decode ប្រើតារាងបញ្ច្រាស។ យើងចាប់ផ្ដើមពី ID នីមួយៗ ដើម្បីរក Token របស់វា។ បន្ទាប់មក ភ្ជាប់ Tokens ហើយរៀបចំចន្លោះជុំវិញសញ្ញាវណ្ណយុត្តិ ដើម្បីបានអត្ថបទដែលអាចអានបាន។ | [3, 0, 2, 1] → Hello, Dara. |
| 5 | Unknown Token | Vocabulary តូចមានដែនកំណត់។ បើយើងសាក Encode «Mira» តារាងនេះគ្មាន Token នោះទេ។ Tokenizer សាមញ្ញនេះមិនអាចផ្ដល់ ID បាន។ មេរៀនបន្ទាប់នឹងបង្ហាញពីរបៀបដោះស្រាយ Unknown Token។ | Mira → no matching ID |
| 6 | Quick check | សាកឆ្លើយមើល។ បើ ID គឺពីរ តើ Decode ត្រូវផ្ដល់ Token មួយណា? | ID 2 → Dara |
