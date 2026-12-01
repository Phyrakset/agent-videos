# Lesson 1.4 — Inside the Transformer

| Scene | Est. time | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | 0–7 s | តើ Transformer បម្លែងប្រយោគពីភាសាមួយទៅភាសាមួយទៀតដោយរបៀបណា? សូមតាមមើលសារនេះឆ្លងកាត់ផ្នែកទាំងពីរ។ | Lesson 1.4 · Inside the Transformer |
| 2 | 7–25 s | Transformer ដើមត្រូវបានណែនាំនៅឆ្នាំ 2017 សម្រាប់ Machine Translation។ Encoder អានអត្ថបទបញ្ចូល ហើយបម្លែងវាទៅជា Vectors។ នេះជាក្រុមលេខដែលតំណាងឱ្យពាក្យតាមបរិបទ។ Decoder ប្រើ Vectors ទាំងនោះ និងអត្ថបទដែលវាបានបង្កើតរួច ដើម្បីបង្កើតការបកប្រែមួយជំហានម្ដងៗ។ | Input → Encoder → Vectors → Decoder → Translation |
| 3 | 25–42 s | Self-Attention ជួយឱ្យផ្នែកនីមួយៗនៃប្រយោគប្រើព័ត៌មានពីផ្នែកផ្សេងទៀតដែលពាក់ព័ន្ធ។ ក្នុងប្រយោគ «She deposited cash at the bank» ពាក្យ «deposited» និង «cash» ជួយបញ្ជាក់អត្ថន័យនៃពាក្យ «bank» ទោះពាក្យទាំងនោះនៅឆ្ងាយពីគ្នាក៏ដោយ។ | deposited + cash → bank · ឧទាហរណ៍បង្ហាញ |
| 4 | 42–64 s | BERT ប្រើ Encoder។ ពេលបង្វឹក វាទាយពាក្យដែលត្រូវបានលាក់។ វាជួយឱ្យ BERT រៀនតំណាងអត្ថបទដែលមានប្រយោជន៍សម្រាប់ការងារដូចជា Text Classification។ GPT ប្រើ Decoder។ វាទាយ Token បន្ទាប់ ហើយអាចទាយបន្តដើម្បីបង្កើតអត្ថបទ។ | BERT · Masked Word Prediction / GPT · Next-Token Prediction |
| 5 | 64–85 s | គំរូប្រភេទ GPT ក៏អាចធ្វើការងារតាមឧទាហរណ៍ក្នុង Prompt។ បើសុំឱ្យបកប្រែដោយគ្មានឧទាហរណ៍ នោះជា Zero-Shot។ បើផ្ដល់គូបកប្រែប៉ុន្មានមុនសំណើ នោះជា Few-Shot។ ឧទាហរណ៍ទាំងនេះស្ថិតក្នុង Prompt។ | Zero-Shot · request / Few-Shot · example pairs + request |
| 6 | 85–104 s | Transformer និង LLM សំដៅលើរឿងខុសគ្នា។ Transformer ជាស្ថាបត្យកម្មដែលអាចប្រើក្នុង Computer Vision ផងដែរ។ LLM ខ្លះប្រើស្ថាបត្យកម្មផ្សេង ដូចជា Recurrent Neural Network ឬ Convolutional Neural Network។ សាកឆ្លើយមើល៖ ក្នុង Transformer ដើមសម្រាប់បកប្រែ តើផ្នែកណាបង្កើតអត្ថបទចេញ? | Transformer ≠ LLM · Quick Check → Decoder |
