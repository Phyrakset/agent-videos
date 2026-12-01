# Lesson 1.3 — តើគេបង្វឹក LLM ដោយរបៀបណា?

Full-section Khmer script for approval. Times are estimates. Final timing follows the measured narration.

| Scene | Est. time | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | 0–6 s | តើគំរូចាប់ផ្ដើមតែមួយ អាចក្លាយជាគំរូបកប្រែ ឬ Spam Filter ដោយរបៀបណា? មកមើលការបង្វឹកទាំងពីរដំណាក់កាល។ | Lesson 1.3 · Pretraining → Fine-Tuning |
| 2 | 6–24 s | ការបង្កើត LLM ពីដំបូង ជួយឱ្យយើងយល់ពីរបៀបដែលវាដំណើរការ និងដែនកំណត់របស់វា។ Custom LLM អាចធ្វើការងារជាក់លាក់មួយបានល្អជាង។ សៀវភៅលើក BloombergGPT សម្រាប់ហិរញ្ញវត្ថុ និងគំរូឯកទេសសម្រាប់ឆ្លើយសំណួរផ្នែកវេជ្ជសាស្ត្រ។ | Custom LLM · BloombergGPT → Finance · Medical Question Answering |
| 3 | 24–41 s | ក្រុមការងារអាចយក Open-Source LLM ដែលមានស្រាប់ មកកែសម្រួលសម្រាប់ទិន្នន័យរបស់ខ្លួន។ បើគំរូអាចដំណើរការលើឧបករណ៍ផ្ទាល់ ក្រុមអាចរក្សាទិន្នន័យនៅទីនោះ និងកំណត់ពេលធ្វើបច្ចុប្បន្នភាពគំរូ។ វាក៏អាចកាត់បន្ថយពេលរង់ចាំតាមបណ្ដាញ និងការពឹងផ្អែកលើសេវាខាងក្រៅ។ | Open-Source LLM · Local Deployment · Data Privacy · Updates |
| 4 | 41–62 s | ក្នុង Pretraining គំរូរៀនពី Raw Text ច្រើន និងចម្រុះ។ ពាក្យដែលត្រូវទាយ មានស្រាប់ក្នុងអត្ថបទ។ ក្នុងប្រយោគ «The sky is blue» យើងឱ្យគំរូមើល «The sky is» ហើយប្រើ «blue» ជាពាក្យគោលដៅ។ យើងអាចយកចម្លើយពីអត្ថបទផ្ទាល់។ | Raw Text → Pretraining · The sky is ___ → blue |
| 5 | 62–78 s | លទ្ធផលគឺ Foundation Model ដែលគេហៅថា Base Model ផងដែរ។ គំរូដូចជា GPT-3 អាចបំពេញប្រយោគឱ្យចប់។ វាក៏អាចធ្វើការងារខ្លះ បន្ទាប់ពីឃើញឧទាហរណ៍ប៉ុន្មានក្នុងអត្ថបទបញ្ចូល។ នេះហៅថា Few-Shot Learning។ | Foundation Model = Base Model · Text Completion · Few-Shot Learning |
| 6 | 78–95 s | Fine-Tuning ចាប់ផ្ដើមពីគំរូដែលបានឆ្លងកាត់ Pretraining។ គេបង្វឹកវាបន្តដោយប្រើ Labeled Dataset ដែលតូចជាង សម្រាប់ការងារជាក់លាក់។ សូមមើលថា ទិន្នន័យប្ដូរបែបណា ពេលការងារប្ដូរ។ | Base Model + Labeled Dataset → Fine-Tuned Model |
| 7 | 95–119 s | Instruction Fine-Tuning ប្រើសេចក្ដីណែនាំភ្ជាប់ជាមួយចម្លើយដែលចង់បាន។ ឧទាហរណ៍ សំណើឱ្យបកប្រែ «Good morning» ជាភាសាខ្មែរ ភ្ជាប់ជាមួយចម្លើយ «អរុណសួស្ដី»។ Classification Fine-Tuning ប្រើអត្ថបទភ្ជាប់ជាមួយ Class Label។ អ៊ីមែលមួយអាចមានស្លាក Spam ឬ Not Spam។ | Instruction → Expected Answer / Email → Spam or Not Spam |
| 8 | 119–132 s | សាកឆ្លើយមើល។ សម្រាប់ Spam Filter តើអ្នកនឹងប្រើសេចក្ដីណែនាំភ្ជាប់នឹងចម្លើយ ឬអ៊ីមែលភ្ជាប់នឹងស្លាករបស់វា? | Spam Filter · Instruction + Answer ឬ Email + Class Label? |

Use «ឧទាហរណ៍បង្ហាញ» on the sample data and training simulation.
