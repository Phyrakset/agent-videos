# Measured narration

ID | start | duration | text
---|---|---|---
l01 | 0.00s | 11.20s | មេរៀនប្រាំពីរចុចប្រាំ៖ Loading a Pretrained LLM។ មុន Fine-Tune យើងត្រូវការ Model ដែលបាន Pretrain រួច។ លើកនេះ យើងនឹងជ្រើស GPT-2 ទំហំណា?
l02 | 11.20s | 11.70s | យើងប្រើ Code ដដែលពីមេរៀនប្រាំចុចប្រាំ និងប្រាំមួយចុចបួន៖ Download Weights របស់ OpenAI បង្កើត GPTModel ហើយ Load Weights ចូល រួចដាក់ Model ក្នុង Evaluation Mode។
l03 | 22.90s | 11.07s | សាកទាយ។ ជំពូកមុនប្រើ GPT-2 Small មួយរយម្ភៃបួនលាន Parameter។ ហេតុអ្វីបានជាជំពូកនេះប្ដូរទៅ GPT-2 Medium បីរយហាសិបប្រាំលាន?
h01 | 33.97s | 3.40s | 
h02 | 37.37s | 1.40s | 
l04 | 38.77s | 11.87s | ចម្លើយ៖ សម្រាប់ការសាកល្បងក្នុងសៀវភៅនេះ Model មួយរយម្ភៃបួនលាន តូចពេក ដើម្បីទទួលបានលទ្ធផលល្អសមរម្យ ពេល Instruction Fine-Tuning។ ដូច្នេះអ្នកនិពន្ធប្រើ Model ធំជាងនេះ។
h03 | 50.63s | 5.00s | 
l05 | 55.63s | 17.13s | GPT-2 Medium រក្សា Vocabulary ហាសិបពាន់ពីររយហាសិបប្រាំពីរ និង Context មួយពាន់ម្ភៃបួនដដែល។ ប៉ុន្តែ Embedding Dimension កើនពីប្រាំពីររយហុកសិបប្រាំបី ទៅមួយពាន់ម្ភៃបួន, Layer ពីដប់ពីរ ទៅម្ភៃបួន ហើយ Attention Head ពីដប់ពីរ ទៅដប់ប្រាំមួយ។
l06 | 72.77s | 12.50s | មុន Fine-Tune យើងសាកល្បងលើ Validation Example ទីមួយ ដែលសុំបំប្លែងប្រយោគ The chef cooks the meal every day ជា Passive។ យើងបង្កើតយ៉ាងច្រើនសាមសិបប្រាំ Token ថ្មី ហើយឈប់ពេលជួប endoftext។
l07 | 85.27s | 11.20s | Function generate ត្រឡប់ Input និង Output រួមគ្នា។ ដើម្បីយកតែចម្លើយ យើងកាត់តួអក្សរចោលប៉ុនប្រវែង Input ពីខាងដើម លុបស្លាក Response ហើយលុបចន្លោះទទេ។
l08 | 96.47s | 13.60s | លទ្ធផល៖ Model គ្រាន់តែនិយាយប្រយោគដើមឡើងវិញ ហើយចាប់ផ្ដើមសរសេរ Instruction ម្ដងទៀត។ វាមិនទាន់ធ្វើតាមការណែនាំទេ ហើយនេះជាហេតុផលដែលយើងត្រូវ Fine-Tune។
l09 | 110.07s | 11.20s | សូមចាំ៖ Load GPT-2 Medium បីរយហាសិបប្រាំលាន Parameter សាកល្បងមុន Fine-Tune ហើយកាត់យកតែ Response។ មេរៀនបន្ទាប់ យើងនឹង Fine-Tune Model លើ Instruction Data។
