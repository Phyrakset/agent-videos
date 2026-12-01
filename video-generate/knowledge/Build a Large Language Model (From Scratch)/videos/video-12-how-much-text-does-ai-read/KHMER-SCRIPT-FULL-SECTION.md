# Lesson 1.5 — How Much Text Did GPT-3 Train On?

| Scene | Focus | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | Why so much data? | ហេតុអ្វី GPT-3 ត្រូវការអត្ថបទពីប្រភពច្រើន? គេហទំព័រ សៀវភៅ និងសព្វវចនាធិប្បាយ មានប្រធានបទ និងរបៀបសរសេរខុសៗគ្នា។ ទិន្នន័យច្រើន និងចម្រុះ ជួយឱ្យគំរូហាត់រៀនពីរចនាសម្ព័ន្ធភាសា អត្ថន័យ និងបរិបទ។ | GPT-3 · Web · Books · Wikipedia |
| 2 | What is a Token? | Token ជាឯកតាអត្ថបទដែលគំរូអាន។ វាអាចជាពាក្យពេញ ផ្នែកនៃពាក្យ ឬសញ្ញាវណ្ណយុត្តិ។ លេខក្នុងតារាងរាប់ជា Token។ | Token · word / word piece / punctuation |
| 3 | Available data | ប្រភពទាំងប្រាំរបស់ GPT-3 គឺ Common Crawl ដែលបានចម្រោះ WebText2 Books1 Books2 និង Wikipedia ជាភាសាអង់គ្លេស។ ទាំងអស់មានប្រហែល បួនរយកៅសិបប្រាំបួនពាន់លាន Token។ Common Crawl ដែលបានចម្រោះ មានប្រហែល បួនរយដប់ពាន់លាន Token តែឯង។ | 410 + 19 + 12 + 55 + 3 = 499B Tokens |
| 4 | What training saw | ពេលបង្វឹក គំរូបានឃើញសរុប បីរយពាន់លាន Token។ ក្រុមការងារជ្រើសទិន្នន័យពីប្រភពទាំងប្រាំ ក្នុងសមាមាត្រខុសគ្នា។ ប្រភពខ្លះត្រូវបានប្រើច្រើនដង ហើយប្រភពខ្លះត្រូវបានប្រើតែមួយផ្នែក។ ឧទាហរណ៍ Common Crawl ផ្ដល់ប្រហែល ហុកសិបភាគរយ នៃគំរូបង្វឹក។ ភាគរយនេះសំដៅលើ Training Mix។ | 499B available · 300B training exposures · ~60% Common Crawl |
| 5 | Other datasets | Common Crawl ដែលបានចម្រោះ ប្រើទំហំផ្ទុកប្រហែល ប្រាំរយចិតសិប Gigabytes។ សៀវភៅលើក The Pile ជាសំណុំទិន្នន័យសាធារណៈសម្រាប់ប្រៀបធៀប។ សំណុំទិន្នន័យក្រោយៗក៏អាចមានអត្ថបទស្រាវជ្រាវ និងសំណួរអំពីការសរសេរកូដ។ លក្ខខណ្ឌប្រើប្រាស់អាចខុសគ្នាតាមសំណុំទិន្នន័យ។ | Filtered Common Crawl · ~570 GB · The Pile · Research / Code |
| 6 | Reuse the work | Pretraining ក្នុងទំហំបែបនេះ ត្រូវការធនធានកុំព្យូទ័រច្រើន។ ក្នុងសៀវភៅ យើងបង្វឹកគំរូតូចមួយដើម្បីសិក្សា រួចផ្ទុក Model Weights ដែលមានស្រាប់ សម្រាប់ Fine-Tuning ពេលក្រោយ។ ដូច្នេះ យើងអាចចាប់ផ្ដើមពី Base Model ហើយប្រើទិន្នន័យតូចជាង សម្រាប់ការងារជាក់លាក់។ | Small practice model → Load Model Weights → Fine-Tuning |
| 7 | Quick check | សាកឆ្លើយមើល។ តើលេខមួយណាបង្ហាញចំនួន Token ដែល GPT-3 បានឃើញពេលបង្វឹក? | 499B or 300B? → 300B |
