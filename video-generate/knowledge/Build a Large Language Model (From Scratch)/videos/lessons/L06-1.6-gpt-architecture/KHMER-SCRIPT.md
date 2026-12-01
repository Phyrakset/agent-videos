# Lesson 1.6 — Inside GPT: The Decoder-Only Loop

| Scene | Focus | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | Name and history | តើក្នុង GPT មានអ្វីខ្លះ? GPT មកពី Generative Pretrained Transformer។ ការស្រាវជ្រាវ GPT ដំបូងចេញនៅឆ្នាំ 2018។ GPT-3 ពង្រីកវិធីសាស្ត្រនេះនៅឆ្នាំ 2020។ ChatGPT ដំបូងប្រើ Fine-Tuning និងមតិពីមនុស្ស លើគំរូក្នុងស៊េរី GPT-3.5។ | 2018 · GPT → 2020 · GPT-3 → ChatGPT · GPT-3.5 |
| 2 | Training target | GPT រៀនទាយ Token បន្ទាប់។ ក្នុងឧទាហរណ៍ «We drink water» អត្ថបទបញ្ចូល «We drink» មានចម្លើយគោលដៅនៅក្នុងអត្ថបទដើមស្រាប់ គឺ «water»។ នេះហៅថា Self-Supervised Learning។ | We drink → water · Self-Supervised Learning |
| 3 | Decoder-Only | Transformer ដើមសម្រាប់បកប្រែ មាន Encoder និង Decoder។ GPT ប្រើស្ថាបត្យកម្ម Decoder-Only។ វាប្រើ Token ដែលមានរួចនៅខាងឆ្វេង ដើម្បីទាយ Token បន្ទាប់។ | Original: Encoder + Decoder / GPT: Decoder-Only |
| 4 | Generation loop | ពេលបង្កើតអត្ថបទ GPT បន្ថែម Token ដែលវាជ្រើសបាន ហើយយកលំដាប់ដែលវែងជាងមុនមកប្រើជាអត្ថបទបញ្ចូលម្ដងទៀត។ ឧទាហរណ៍ «We drink» ក្លាយជា «We drink water» រួចជា «We drink water daily»។ នេះហៅថា Autoregressive Generation។ | Predict → Append → Predict Again |
| 5 | Model scale | Transformer ដើមមាន Encoder ប្រាំមួយស្រទាប់ និង Decoder ប្រាំមួយស្រទាប់។ GPT-3 ទំហំធំបំផុត មានកៅសិបប្រាំមួយស្រទាប់ និងមួយរយចិតសិបប្រាំពាន់លាន Parameters។ Layers រាប់ស្រទាប់នៃស្ថាបត្យកម្ម។ Parameters រាប់តម្លៃដែលអាចកែសម្រួលក្នុងគំរូ។ | 6 Encoder + 6 Decoder layers / GPT-3 175B · 96 layers |
| 6 | From completion to other tasks | គំរូប្រភេទ GPT ក៏អាចកែអក្ខរាវិរុទ្ធ ចាត់ថ្នាក់អត្ថបទ ឬបកប្រែ។ សៀវភៅលើកការបកប្រែជាឧទាហរណ៍នៃ Emergent Behavior ព្រោះដំណាក់កាល Pretraining បង្វឹកគំរូឱ្យទាយ Token បន្ទាប់។ សាកឆ្លើយមើល៖ បន្ទាប់ពី GPT បង្កើត Token មួយ តើវាប្រើអ្វីសម្រាប់ទាយបន្ត? | Emergent Behavior · Quick Check → input + generated token |
