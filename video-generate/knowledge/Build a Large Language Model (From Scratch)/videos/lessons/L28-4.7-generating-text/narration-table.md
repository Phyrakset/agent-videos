# Narration table: Lesson 4.7 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 4.7៖ Generating Text។ GPT Model របស់យើងសាកបង្កើតអត្ថបទជាលើកដំបូង។ | not synthesized |
| l02 | loop | GPT បង្កើតអត្ថបទម្ដងមួយ Token។ រាល់ជំហាន វាទាយ Token បន្ទាប់ រួចបន្ថែមវាទៅក្នុង Input សម្រាប់ជំហានបន្ទាប់។ | not synthesized |
| l03 | step | ក្នុងមួយជំហាន Model បញ្ចេញ Logits ដែលមាន shape (batch, n_tokens, 50257)។ យើងយកតែ Logits របស់ Token ចុងក្រោយប៉ុណ្ណោះ។ | not synthesized |
| l04 | step | Softmax បំប្លែង Logits ទៅជា Probabilities ហើយ argmax ជ្រើសរើស Token ID ដែលមាន Probability ខ្ពស់បំផុត។ នេះហៅថា Greedy Decoding។ | not synthesized |
| l05 | step | តាមពិត Softmax មិនប្ដូរលំដាប់តម្លៃទេ ដូច្នេះ argmax លើ Logits ផ្ទាល់ក៏ផ្ដល់ Token ដូចគ្នាដែរ។ | not synthesized |
| l06 | code | Function generate_text_simple ធ្វើជំហាននេះម្ដងហើយម្ដងទៀត ហើយកាត់ Context ឲ្យនៅត្រឹម context_size Tokens ចុងក្រោយ។ | not synthesized |
| l07 | demo | យើងចាប់ផ្ដើមពីអត្ថបទ Hello, I am ដែលបំប្លែងទៅជា Token IDs 15496, 11, 314 និង 716។ | not synthesized |
| l08 | demo | យើងហៅ model.eval() ដើម្បីបិទ Dropout រួចបង្កើត Tokens ថ្មីចំនួន 6។ Output មាន Token IDs សរុប 10។ | not synthesized |
| l09 | predict | សាកទាយ៖ Model នេះមិនទាន់បាន Training ទេ។ តើអត្ថបទដែលចេញមកនឹងមើលទៅយ៉ាងណា? | not synthesized |
| l10 | result | ចម្លើយ៖ Hello, I am Featureiman Byeswickattribute argue។ ពាក្យគ្មានន័យ ព្រោះ Weights របស់ Model នៅតែជាតម្លៃ Random។ | not synthesized |
| l11 | result | Probability ខ្ពស់បំផុតក្នុងជំហាននីមួយៗមានត្រឹមប្រហែល 0.0002 ប៉ុណ្ណោះ ជិតនឹង 1 ចែក 50,257 ដែលស្ទើរតែជាការទាយដោយចៃដន្យ។ | not synthesized |
| l12 | result | នៅជំពូកទី 5 យើងនឹង Train Model នេះ ដើម្បីឲ្យវាបង្កើតអត្ថបទដែលមានន័យ។ | not synthesized |
| l13 | recap | មេរៀនបន្ទាប់៖ 5.1 Evaluating Generative Text Models។ | not synthesized |
