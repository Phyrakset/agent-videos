# Measured narration items

ID | start | duration | text
---|---|---|---
l01 | 0.00s | 13.60s | មេរៀនប្រាំពីរចុចបួន៖ Creating Data Loaders for an Instruction Dataset។ យើងមាន Dataset និង Collate Function រួចហើយ។ ឥឡូវយើងភ្ជាប់វាជា Data Loader សម្រាប់ Training, Validation និង Test។
l02 | 13.60s | 17.13s | Collate Function ផ្ទេរ Tensor ទៅ Device មុន Training Loop ទទួល Batch។ ប៉ុន្តែឧទាហរណ៍នេះប្រើ num_workers សូន្យ ដូច្នេះការរៀបចំ Batch នៅក្នុង Main Process មិនមែន Background Worker ទេ។
l10 | 30.73s | 12.33s | កូដជ្រើសរើស CUDA បើមាន NVIDIA GPU ដែលអាចប្រើបាន បើមិនដូច្នោះទេ វាប្រើ CPU។ សម្រាប់ Mac ដែលមាន Apple Silicon អាចជ្រើស MPS ជាជម្រើស ហើយលទ្ធផលលេខអាចខុសគ្នាបន្តិច។
l03 | 43.07s | 11.07s | យើងប្រើ partial ពី functools ដើម្បីបង្កើត Function ថ្មី ដែលកំណត់ Device និង allowed_max_length មួយពាន់ម្ភៃបួនទុកជាមុន។ បន្ទាប់មក ហុចវាទៅ Data Loader ជា collate_fn។
l04 | 54.13s | 14.10s | Data Loader ទាំងបីប្រើ Batch Size ប្រាំបី។ Train Loader លាយលំដាប់ដោយ shuffle ហើយបោះចោល Batch ចុងក្រោយដែលមិនពេញ ដោយ drop_last។ Validation និង Test មិនលាយ ហើយរក្សា Batch ចុងក្រោយទុក។
l05 | 68.23s | 9.93s | សាកទាយ។ Training Set មានប្រាំបួនរយសាមសិបប្រាំឧទាហរណ៍ ហើយ Batch Size ប្រាំបី។ ដោយមាន drop_last តើមាន Batch ប៉ុន្មានក្នុងមួយ Epoch?
h01 | 78.17s | 3.40s | 
h02 | 81.57s | 1.40s | 
l06 | 82.97s | 17.47s | ចម្លើយគឺ មួយរយដប់ប្រាំមួយ។ ប្រាំបីគុណមួយរយដប់ប្រាំមួយ ស្មើប្រាំបួនរយម្ភៃប្រាំបី។ ដូច្នេះឧទាហរណ៍ប្រាំពីរដែលនៅសល់ ត្រូវបោះចោលក្នុង Epoch នោះ។ ដោយសារ shuffle ឧទាហរណ៍ដែលត្រូវបោះចោល អាចប្ដូរទៅតាម Epoch នីមួយៗ។
l07 | 100.43s | 12.17s | ពេលយើងបោះពុម្ព Shape នៃ Batch គ្រប់ Batch មានប្រាំបីជួរ ប៉ុន្តែប្រវែងខុសគ្នា ដូចជា ហុកសិបមួយ ចិតសិបប្រាំមួយ ឬចិតសិបបី Token។ នេះជាលទ្ធផលនៃការ Pad តាម Batch នីមួយៗ។
l08 | 112.60s | 13.93s | ពិនិត្យឧទាហរណ៍ទីមួយ៖ Input បញ្ចប់ដោយ Token ហាសិបពាន់ពីររយហាសិបប្រាំមួយ ច្រើនដង ចំណែក Target មានតែមួយ បន្ទាប់មកសុទ្ធតែដកមួយរយ។ ត្រូវតាមអ្វីដែលយើងរចនាក្នុងមេរៀនមុន។
h03 | 126.53s | 5.00s | 
l09 | 131.53s | 11.53s | សូមចាំ៖ partial កំណត់ Device ទុកជាមុន, Batch Size ប្រាំបី ហើយ Train Loader ប្រើ shuffle និង drop_last។ មេរៀនបន្ទាប់ យើងនឹង Load Pretrained LLM។
