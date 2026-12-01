# Scene and effects plan — Lesson 1.3 comparison edition

**Visual identity:** “Launch Track” — forest night with sunflower and sky-blue rails; a two-stage progress track.

**Central demonstration / interaction:** Predict the target word for “The sky is ___” (think ring, cursor press, reveal that the label comes from the text); final Spam Filter data quiz with on-screen answer.

**Catalog effects used:** #9 studio-reveal, #6 headline-story, #11 paper-cutout (BloombergGPT/medical cards, instruction and email pairs), #1 orbit-style device panel, #8 growth (raw-text stream), #4 snap-zoom (quiz choices, few-shot answer), #7 zoom-portal (Base Model), #15 zoom-through-cut (Fine-Tuning), #20 checklist

**Versus the original:** The original charcoal-and-copper assembly line asked the Spam Filter question without answering it; this edition adds the privacy/on-device motivation, the meaning of ‘pre’, raw text and self-supervised labels, a viewer prediction for the target word, and an answered quiz.

## Measured items

| id | scene | start s | dur s | narration | effect cue |
|---|---|---|---|---|---|
| p01 | title | 0.00 | 5.30 | តើគំរូចាប់ផ្ដើមតែមួយ អាចក្លាយជាគំរូបកប្រែ ឬ Spam Filter ដោយរបៀបណា? | studio-reveal |
| p02 | title | 5.30 | 2.43 | មកមើលការបង្វឹកទាំងពីរដំណាក់កាល។ | headline-story |
| p03 | why | 7.73 | 6.27 | ការបង្កើត LLM ពីដំបូង ជួយឱ្យយើងយល់ពីរបៀបដែលវាដំណើរការ និងដែនកំណត់របស់វា។ | headline-story |
| p04 | why | 14.00 | 3.87 | Custom LLM អាចធ្វើការងារជាក់លាក់មួយបានល្អជាង។ | snap-zoom custom |
| p05 | why | 17.87 | 6.10 | សៀវភៅលើក BloombergGPT សម្រាប់ហិរញ្ញវត្ថុ និងគំរូឯកទេសសម្រាប់ឆ្លើយសំណួរផ្នែកវេជ្ជសាស្ត្រ។ | paper-cutout examples |
| p06 | why | 23.97 | 5.13 | ក្រុមការងារអាចយក Open-Source LLM ដែលមានស្រាប់ មកកែសម្រួលសម្រាប់ទិន្នន័យរបស់ខ្លួន។ | orbit adapt |
| p07 | why | 29.10 | 4.67 | បើគំរូអាចដំណើរការលើឧបករណ៍ផ្ទាល់ ក្រុមអាចរក្សាទិន្នន័យនៅទីនោះ | device lock |
| p08 | why | 33.77 | 2.73 | និងកំណត់ពេលធ្វើបច្ចុប្បន្នភាពគំរូ។ | device update |
| p09 | why | 36.50 | 4.33 | វាក៏អាចកាត់បន្ថយពេលរង់ចាំតាមបណ្ដាញ និងការពឹងផ្អែកលើសេវាខាងក្រៅ។ | latency |
| h01 | why | 40.83 | 3.80 | *(hold)* | reading: privacy + on-device |
| p10 | pretrain | 44.63 | 3.37 | ក្នុង Pretraining គំរូរៀនពី Raw Text ច្រើន និងចម្រុះ។ | growth raw text stream |
| p11 | pretrain | 48.00 | 3.53 | ពាក្យដែលត្រូវទាយ មានស្រាប់ក្នុងអត្ថបទ។ | text stream |
| p12 | pretrain | 51.53 | 7.07 | ក្នុងប្រយោគ «The sky is blue» យើងឱ្យគំរូមើល «The sky is» ហើយប្រើ «blue» ជាពាក្យគោលដៅ។ | quiz prompt |
| h02 | pretrain | 58.60 | 3.00 | *(hold)* | think pause |
| h03 | pretrain | 61.60 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| p13 | pretrain | 63.00 | 2.43 | យើងអាចយកចម្លើយពីអត្ថបទផ្ទាល់។ | answer reveal |
| h04 | pretrain | 65.43 | 3.80 | *(hold)* | reading: pre raw self-supervised |
| p14 | base | 69.23 | 4.00 | លទ្ធផលគឺ Foundation Model ដែលគេហៅថា Base Model ផងដែរ។ | zoom-portal base model |
| p15 | base | 73.23 | 3.37 | គំរូដូចជា GPT-3 អាចបំពេញប្រយោគឱ្យចប់។ | chat completion |
| p16 | base | 76.60 | 4.67 | វាក៏អាចធ្វើការងារខ្លះ បន្ទាប់ពីឃើញឧទាហរណ៍ប៉ុន្មានក្នុងអត្ថបទបញ្ចូល។ | few-shot |
| p17 | base | 81.27 | 3.37 | នេះហៅថា Few-Shot Learning។ | few-shot reveal |
| p18 | finetune | 84.63 | 3.20 | Fine-Tuning ចាប់ផ្ដើមពីគំរូដែលបានឆ្លងកាត់ Pretraining។ | zoom-through-cut |
| p19 | finetune | 87.83 | 5.63 | គេបង្វឹកវាបន្តដោយប្រើ Labeled Dataset ដែលតូចជាង សម្រាប់ការងារជាក់លាក់។ | labeled cards |
| p20 | finetune | 93.47 | 3.37 | សូមមើលថា ទិន្នន័យប្ដូរបែបណា ពេលការងារប្ដូរ។ | track split |
| p21 | two | 96.83 | 4.50 | Instruction Fine-Tuning ប្រើសេចក្ដីណែនាំភ្ជាប់ជាមួយចម្លើយដែលចង់បាន។ | paper-cutout instruction |
| p22 | two | 101.33 | 4.67 | ឧទាហរណ៍ សំណើឱ្យបកប្រែ «Good morning» ជាភាសាខ្មែរ ភ្ជាប់ជាមួយចម្លើយ «អរុណសួស្ដី»។ | instruction pair |
| p23 | two | 106.00 | 4.17 | Classification Fine-Tuning ប្រើអត្ថបទភ្ជាប់ជាមួយ Class Label។ | classification |
| p24 | two | 110.17 | 4.80 | អ៊ីមែលមួយអាចមានស្លាក Spam ឬ Not Spam។ | spam label |
| p25 | quiz | 114.97 | 2.43 | សាកឆ្លើយមើល។ | quiz intro |
| p26 | quiz | 117.40 | 4.50 | សម្រាប់ Spam Filter តើអ្នកនឹងប្រើសេចក្ដីណែនាំភ្ជាប់នឹងចម្លើយ | quiz |
| p27 | quiz | 121.90 | 2.43 | ឬអ៊ីមែលភ្ជាប់នឹងស្លាករបស់វា? | quiz |
| h05 | quiz | 124.33 | 3.60 | *(hold)* | think pause |
| h06 | quiz | 127.93 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| h07 | quiz | 129.33 | 3.40 | *(hold)* | answer reveal |
| h08 | recap | 132.73 | 5.00 | *(hold)* | checklist answer recap |
