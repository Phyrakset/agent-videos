# Lesson 2.4 — Special Tokens: Unknown Words and Document Boundaries

| Scene | Focus | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | Why Special Tokens? | ពេលខ្លះ Tokenizer ត្រូវការសញ្ញាសម្គាល់ព័ត៌មានបន្ថែម។ សៀវភៅបន្ថែម Special Tokens ពីរទៅ SimpleTokenizerV2។ មួយសម្រាប់ពាក្យដែលគ្មានក្នុង Vocabulary ហើយមួយទៀតសម្រាប់ព្រំដែនរវាងឯកសារ។ | Special Tokens · <\|unk\|> · <\|endoftext\|> |
| 2 | Unknown word | ចាំពាក្យ Mira ទេ? Tokenizer មុនគ្មានពាក្យនេះក្នុង Vocabulary។ SimpleTokenizerV2 ជំនួសវាដោយ Unknown Token។ ឥឡូវយើងអាចរក ID បាន ប៉ុន្តែ Decode ផ្ដល់សញ្ញាសម្គាល់នោះ ព្រោះពាក្យដើមត្រូវបានជំនួសរួចហើយ។ | Mira → <\|unk\|> → ID → <\|unk\|> |
| 3 | Document boundary | ពេលភ្ជាប់ឯកសារឯករាជ្យពីរសម្រាប់បង្វឹក End of Text សម្គាល់ព្រំដែនរវាងឯកសារ។ ក្នុងឧទាហរណ៍របស់សៀវភៅ Vocabulary កើនពី 1159 ទៅ 1161។ End of Text មាន ID 1159 ហើយ Unknown Token មាន ID 1160។ | Document A · <\|endoftext\|> · Document B / 1,159 + 2 = 1,161 |
| 4 | Other conventions | Tokenizer ផ្សេងអាចប្រើ BOS សម្គាល់ដើម EOS សម្គាល់ចុង និង PAD ធ្វើឱ្យលំដាប់ក្នុង Batch មានប្រវែងស្មើគ្នា។ Tokenizer របស់ GPT-2 ប្រើ End of Text ហើយអាចតំណាងអត្ថបទដែលមិនស្គាល់ជាបំណែក Subword។ សម្រាប់ការងារនោះ វាអាចប្រើបំណែកទាំងនេះដោយមិនចាំបាច់មាន Unknown Token។ | BOS · EOS · PAD / GPT-2 · <\|endoftext\|> + Subwords |
| 5 | Quick check | សាកឆ្លើយមើល។ តើសញ្ញាណាត្រូវដាក់នៅចន្លោះឯកសារពីរដែលមិនទាក់ទងគ្នា? | <\|unk\|> or <\|endoftext\|>? |
