# Lesson 2.2 — Tokenizing Text: Where Does the Comma Go?

| Scene | Focus | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | Raw text to Tokens | ពេល LLM អានប្រយោគ តើសញ្ញាក្បៀសទៅណា? Tokenization បំបែក Raw Text ជាផ្នែកតូចៗ។ ក្នុង Tokenizer សាមញ្ញនេះ ពាក្យ និងសញ្ញាវណ្ណយុត្តិ អាចក្លាយជា Token ដាច់ពីគ្នា។ ក្រោយមក Token ទាំងនេះនឹងក្លាយជា Token IDs និង Embeddings។ | Raw Text → Tokens → Token IDs → Embeddings |
| 2 | A first split | សៀវភៅប្រើរឿង The Verdict របស់ Edith Wharton ដែលស្ថិតក្នុង Public Domain ជាអត្ថបទគំរូ។ ដើម្បីមើលច្បាប់ឱ្យច្បាស់ សាកប្រើ «Hello, Dara.»។ បើបំបែកត្រង់ចន្លោះទទេ សញ្ញាក្បៀសនៅជាប់ Hello ហើយសញ្ញាចុចនៅជាប់ Dara។ | Hello, Dara. → [Hello,] [Dara.] |
| 3 | Punctuation | ឥឡូវយើងកែច្បាប់ ដោយបំបែកសញ្ញាក្បៀស និងសញ្ញាចុចចេញពីពាក្យ។ សៀវភៅប្រើ Regular Expression ដើម្បីគ្រប់គ្រងសញ្ញាដូចជា សញ្ញាសួរ សញ្ញាសម្រង់ និងសញ្ញាដកពីរជាប់គ្នា។ ក្នុងឧទាហរណ៍នេះ Hello សញ្ញាក្បៀស Dara និងសញ្ញាចុច ក្លាយជាផ្នែកដាច់ពីគ្នា។ | [Hello] [,] [Dara] [.] · ? · “ ” · -- |
| 4 | Capitalization | សៀវភៅរក្សា Capitalization។ អក្សរធំអាចបង្ហាញឈ្មោះ ឬការចាប់ផ្ដើមប្រយោគ។ បើប្ដូរទាំងអស់ទៅអក្សរតូច Tokenizer នឹងបាត់ភាពខុសគ្នាដែលមើលឃើញនោះ។ | Dara ≠ dara · Capitalization |
| 5 | Whitespace | ឧទាហរណ៍សាមញ្ញនេះដក Whitespace Tokens ចេញ ដើម្បីឱ្យលំដាប់ខ្លីជាងមុន។ ពេលចន្លោះទទេមានសារៈសំខាន់ ដូចជា Indentation ក្នុង Python នោះ Tokenizer អាចរក្សាព័ត៌មាននេះ។ នៅផ្នែកបន្ទាប់ សៀវភៅនឹងប្រើ Tokenizer ដែលអាចរក្សាចន្លោះទទេ។ | Keep spaces / Drop spaces · Whitespace policy |
| 6 | Quick check | សាកឆ្លើយមើល។ ពេល Tokenizer សាមញ្ញនេះបំបែកសញ្ញាវណ្ណយុត្តិ តើសញ្ញាក្បៀសនៅជាប់ Hello ឬក្លាយជា Token ដាច់ដោយឡែក? | [Hello,] or [Hello] [,]? → separate |
