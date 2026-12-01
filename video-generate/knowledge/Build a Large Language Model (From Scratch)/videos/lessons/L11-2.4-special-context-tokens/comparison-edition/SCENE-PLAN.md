# Scene and effects plan — Lesson 2.4 comparison edition

**Visual identity:** “Signal Flags” — harbor navy with signal red and yellow flags on a dot field.

**Central demonstration / interaction:** Viewer predicts what decode(encode("Mira")) returns (think ring, cursor, reveal <|unk|>); two documents are stitched with an <|endoftext|> flag; the vocabulary counter grows by two; BOS/EOS/PAD flags and a padded batch; GPT-2 subword split; quiz on what <|endoftext|> marks.

**Catalog effects used:** #9 studio-reveal, #18 flag swap (unk), #4 snap-zoom (predict), #11 paper-cutout documents joined, #12 vocabulary counter, #6 padding batch, #10 subword split, #20 checklist

**Versus the original:** The original explained both special Tokens with toy IDs 1159–1161 from an older book transcription; this edition adds a predict-then-reveal decode, the book's tea/terraces example encoded with the author's current code, the vocabulary growth shown as a counter, a padded batch and an answered quiz.

## Measured items

| id | scene | start s | dur s | narration | effect cue |
|---|---|---|---|---|---|
| p01 | title | 0.00 | 3.87 | ពេលខ្លះ Tokenizer ត្រូវការសញ្ញាសម្គាល់ព័ត៌មានបន្ថែម។ | studio-reveal |
| p02 | title | 3.87 | 4.67 | សៀវភៅបន្ថែម Special Tokens ពីរទៅ SimpleTokenizerV2។ | headline |
| p03 | title | 8.53 | 6.57 | មួយសម្រាប់ពាក្យដែលគ្មានក្នុង Vocabulary ហើយមួយទៀតសម្រាប់ព្រំដែនរវាងឯកសារ។ | two flags |
| p04 | unk | 15.10 | 1.60 | ចាំពាក្យ Mira ទេ? | question Mira |
| p05 | unk | 16.70 | 2.73 | Tokenizer មុនគ្មានពាក្យនេះក្នុង Vocabulary។ | missing locker |
| p06 | unk | 19.43 | 4.33 | SimpleTokenizerV2 ជំនួសវាដោយ Unknown Token។ | swap to unk flag |
| h01 | unk | 23.77 | 3.20 | *(hold)* | think pause |
| h02 | unk | 26.97 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| p07 | unk | 28.37 | 3.37 | ឥឡូវយើងអាចរក ID បាន ប៉ុន្តែ Decode ផ្ដល់សញ្ញាសម្គាល់នោះ | answer reveal decode |
| p08 | unk | 31.73 | 2.73 | ព្រោះពាក្យដើមត្រូវបានជំនួសរួចហើយ។ | lost word |
| p09 | eot | 34.47 | 4.97 | ពេលភ្ជាប់ឯកសារឯករាជ្យពីរសម្រាប់បង្វឹក End of Text សម្គាល់ព្រំដែនរវាងឯកសារ។ | paper-cutout docs joined |
| h03 | eot | 39.43 | 4.20 | *(hold)* | reading: book example encode/decode |
| h04 | vocab | 43.63 | 5.00 | *(hold)* | reading: vocabulary 1130 + 2 = 1132 |
| p10 | others | 48.63 | 6.73 | Tokenizer ផ្សេងអាចប្រើ BOS សម្គាល់ដើម EOS សម្គាល់ចុង និង PAD ធ្វើឱ្យលំដាប់ក្នុង Batch | BOS EOS PAD flags |
| p11 | others | 55.37 | 2.10 | មានប្រវែងស្មើគ្នា។ | padding batch |
| p12 | others | 57.47 | 6.10 | Tokenizer របស់ GPT-2 ប្រើ End of Text ហើយអាចតំណាងអត្ថបទដែលមិនស្គាល់ជាបំណែក Subword។ | GPT-2 subword split |
| p13 | others | 63.57 | 4.33 | សម្រាប់ការងារនោះ វាអាចប្រើបំណែកទាំងនេះដោយមិនចាំបាច់មាន Unknown Token។ | no unk needed |
| p14 | quiz | 67.90 | 2.43 | សាកឆ្លើយមើល។ | quiz intro |
| p15 | quiz | 70.33 | 3.87 | តើសញ្ញាណាត្រូវដាក់នៅចន្លោះឯកសារពីរដែលមិនទាក់ទងគ្នា? | quiz |
| h05 | quiz | 74.20 | 3.60 | *(hold)* | think pause |
| h06 | quiz | 77.80 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| h07 | quiz | 79.20 | 3.20 | *(hold)* | answer reveal |
| h08 | recap | 82.40 | 5.00 | *(hold)* | checklist answer recap |
