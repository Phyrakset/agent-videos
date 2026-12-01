# Scene and effects plan: Lesson 4.7 (Generating Text)

**Visual identity:** “Typewriter Loop”: an ink-violet desk with a paper motif. “Hello, I am ▍” types out in the title, an amber loop arrow circles input → model → next token, and new token chips append one by one in rose.

**Hands-on moment:** Predict what an untrained model writes. Options are “Hello, I am a student and …”, “Hello, I am Featureiman Byeswick…” and “Error: no output”. (3.4 s think ring, cursor press with snap zoom, then the answer.) The real output types out next to the per-step maximum probabilities (~0.0002).

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (typewriter title), #8 Growth Curve (loop arrow draws), #13 Magazine Cover (argmax badge), #18 Digital Zoom (generate loop code), #11 Paper Cutout (token chips), #4 Snap Zoom (selection), #7 Zoom Portal (typed output), #5 Checklist Pop (recap)

**Versus the previous lesson:** The earlier short video-01 showed next-word guessing conceptually. This full-section lesson runs the book's actual untrained GPTModel with greedy decoding and shows the real token IDs and gibberish output.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 5.57 | មេរៀន 4.7៖ Generating Text។ GPT Model របស់យើងសាកបង្កើតអត្ថបទជាលើកដំបូង។ | #9 studio-reveal typewriter |
| l02 | loop | 5.57 | 6.93 | GPT បង្កើតអត្ថបទម្ដងមួយ Token។ រាល់ជំហាន វាទាយ Token បន្ទាប់ រួចបន្ថែមវាទៅក្នុង Input សម្រាប់ជំហានបន្ទាប់។ | #8 growth-curve loop arrow |
| l03 | step | 12.50 | 8.40 | ក្នុងមួយជំហាន Model បញ្ចេញ Logits ដែលមាន shape (batch, n_tokens, 50257)។ យើងយកតែ Logits របស់ Token ចុងក្រោយប៉ុណ្ណោះ។ | last row highlight |
| l04 | step | 20.90 | 9.23 | Softmax បំប្លែង Logits ទៅជា Probabilities ហើយ argmax ជ្រើសរើស Token ID ដែលមាន Probability ខ្ពស់បំផុត។ នេះហៅថា Greedy Decoding។ | #13 magazine-cover argmax |
| l05 | step | 30.13 | 6.17 | តាមពិត Softmax មិនប្ដូរលំដាប់តម្លៃទេ ដូច្នេះ argmax លើ Logits ផ្ទាល់ក៏ផ្ដល់ Token ដូចគ្នាដែរ។ | same winner |
| l06 | code | 36.30 | 8.17 | Function generate_text_simple ធ្វើជំហាននេះម្ដងហើយម្ដងទៀត ហើយកាត់ Context ឲ្យនៅត្រឹម context_size Tokens ចុងក្រោយ។ | #18 digital-zoom loop code |
| l07 | demo | 44.47 | 6.17 | យើងចាប់ផ្ដើមពីអត្ថបទ Hello, I am ដែលបំប្លែងទៅជា Token IDs 15496, 11, 314 និង 716។ | #11 paper-cutout tokens |
| l08 | demo | 50.63 | 7.23 | យើងហៅ model.eval() ដើម្បីបិទ Dropout រួចបង្កើត Tokens ថ្មីចំនួន 6។ Output មាន Token IDs សរុប 10។ | tokens append |
| h01 | demo | 57.87 | 3.60 | *(hold)* | reading: output IDs |
| l09 | predict | 61.47 | 5.10 | សាកទាយ៖ Model នេះមិនទាន់បាន Training ទេ។ តើអត្ថបទដែលចេញមកនឹងមើលទៅយ៉ាងណា? | question |
| h02 | predict | 66.57 | 3.40 | *(hold)* | think |
| h03 | predict | 69.97 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l10 | result | 71.37 | 8.63 | ចម្លើយ៖ Hello, I am Featureiman Byeswickattribute argue។ ពាក្យគ្មានន័យ ព្រោះ Weights របស់ Model នៅតែជាតម្លៃ Random។ | #7 zoom-portal typed output |
| l11 | result | 80.00 | 7.47 | Probability ខ្ពស់បំផុតក្នុងជំហាននីមួយៗមានត្រឹមប្រហែល 0.0002 ប៉ុណ្ណោះ ជិតនឹង 1 ចែក 50,257 ដែលស្ទើរតែជាការទាយដោយចៃដន្យ។ | tiny probability bars |
| l12 | result | 87.47 | 4.80 | នៅជំពូកទី 5 យើងនឹង Train Model នេះ ដើម្បីឲ្យវាបង្កើតអត្ថបទដែលមានន័យ។ | chapter 5 chip |
| h04 | recap | 92.27 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l13 | recap | 96.87 | 4.63 | មេរៀនបន្ទាប់៖ 5.1 Evaluating Generative Text Models។ | next chip |
