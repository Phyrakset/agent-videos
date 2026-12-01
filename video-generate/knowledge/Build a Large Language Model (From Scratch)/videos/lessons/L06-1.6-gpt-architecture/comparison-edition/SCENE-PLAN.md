# Scene and effects plan — Lesson 1.6 comparison edition

**Visual identity:** “Feedback Loop” — charcoal plum with neon orange and teal on a scrolling grid; a circular conveyor feeds new Tokens back into GPT.

**Central demonstration / interaction:** Viewer predicts what goes back into GPT after it generates “water” (think ring, cursor press, reveal of the full longer sequence); layer stacks grow from 6 to 96 with a 175B counter.

**Catalog effects used:** #9 studio-reveal, #6 headline-story (G·P·T expansion), #8 growth-curve (timeline, 96-layer stack, counter), #11 paper-cutout tokens, #4 snap-zoom (target word, quiz), #15 zoom-through-cut (Decoder-only), #1 orbit (emergent tasks), #20 checklist

**Versus the original:** The original ivory workbench described the loop; this edition animates the loop as a conveyor, shows the 6→96 layer growth to scale, separates Layers from Parameters, and answers the closing question.

## Measured items

| id | scene | start s | dur s | narration | effect cue |
|---|---|---|---|---|---|
| p01 | title | 0.00 | 2.43 | តើក្នុង GPT មានអ្វីខ្លះ? | studio-reveal |
| p02 | title | 2.43 | 4.17 | GPT មកពី Generative Pretrained Transformer។ | headline acronym |
| p03 | history | 6.60 | 4.33 | ការស្រាវជ្រាវ GPT ដំបូងចេញនៅឆ្នាំ 2018។ | growth timeline 2018 |
| p04 | history | 10.93 | 3.87 | GPT-3 ពង្រីកវិធីសាស្ត្រនេះនៅឆ្នាំ 2020។ | timeline 2020 |
| p05 | history | 14.80 | 7.37 | ChatGPT ដំបូងប្រើ Fine-Tuning និងមតិពីមនុស្ស លើគំរូក្នុងស៊េរី GPT-3.5។ | timeline ChatGPT |
| p06 | selfsup | 22.17 | 3.53 | GPT រៀនទាយ Token បន្ទាប់។ | headline |
| p07 | selfsup | 25.70 | 5.47 | ក្នុងឧទាហរណ៍ «We drink water» អត្ថបទបញ្ចូល «We drink» | paper-cutout input |
| p08 | selfsup | 31.17 | 4.00 | មានចម្លើយគោលដៅនៅក្នុងអត្ថបទដើមស្រាប់ គឺ «water»។ | snap-zoom target |
| p09 | selfsup | 35.17 | 3.20 | នេះហៅថា Self-Supervised Learning។ | label |
| h01 | selfsup | 38.37 | 3.20 | *(hold)* | reading: next word is the label |
| p10 | decoder | 41.57 | 4.17 | Transformer ដើមសម្រាប់បកប្រែ មាន Encoder និង Decoder។ | two towers |
| p11 | decoder | 45.73 | 3.20 | GPT ប្រើស្ថាបត្យកម្ម Decoder-Only។ | zoom-through decoder only |
| p12 | decoder | 48.93 | 4.17 | វាប្រើ Token ដែលមានរួចនៅខាងឆ្វេង ដើម្បីទាយ Token បន្ទាប់។ | left context arrows |
| p13 | loop | 53.10 | 3.53 | ពេលបង្កើតអត្ថបទ GPT បន្ថែម Token ដែលវាជ្រើសបាន | loop append |
| p14 | loop | 56.63 | 4.00 | ហើយយកលំដាប់ដែលវែងជាងមុនមកប្រើជាអត្ថបទបញ្ចូលម្ដងទៀត។ | loop feed back |
| p15 | loop | 60.63 | 5.47 | ឧទាហរណ៍ «We drink» ក្លាយជា «We drink water» រួចជា «We drink water daily»។ | loop steps |
| p16 | loop | 66.10 | 2.73 | នេះហៅថា Autoregressive Generation។ | label |
| p17 | scale | 68.83 | 4.97 | Transformer ដើមមាន Encoder ប្រាំមួយស្រទាប់ និង Decoder ប្រាំមួយស្រទាប់។ | stack 6+6 |
| p18 | scale | 73.80 | 6.10 | GPT-3 ទំហំធំបំផុត មានកៅសិបប្រាំមួយស្រទាប់ និងមួយរយចិតសិបប្រាំពាន់លាន Parameters។ | growth stack 96 + counter |
| h02 | scale | 79.90 | 3.40 | *(hold)* | reading: 96 / 6 = 16 |
| p19 | scale | 83.30 | 3.53 | Layers រាប់ស្រទាប់នៃស្ថាបត្យកម្ម។ | layers label |
| p20 | scale | 86.83 | 3.53 | Parameters រាប់តម្លៃដែលអាចកែសម្រួលក្នុងគំរូ។ | parameters label |
| p21 | emerge | 90.37 | 5.30 | គំរូប្រភេទ GPT ក៏អាចកែអក្ខរាវិរុទ្ធ ចាត់ថ្នាក់អត្ថបទ ឬបកប្រែ។ | orbit task chips |
| p22 | emerge | 95.67 | 4.17 | សៀវភៅលើកការបកប្រែជាឧទាហរណ៍នៃ Emergent Behavior ព្រោះដំណាក់កាល Pretraining | emergent badge |
| p23 | emerge | 99.83 | 2.90 | បង្វឹកគំរូឱ្យទាយ Token បន្ទាប់។ | next-token reminder |
| h03 | emerge | 102.73 | 3.20 | *(hold)* | reading: emergent behavior |
| p24 | quiz | 105.93 | 5.13 | សាកឆ្លើយមើល៖ បន្ទាប់ពី GPT បង្កើត Token មួយ តើវាប្រើអ្វីសម្រាប់ទាយបន្ត? | quiz |
| h04 | quiz | 111.07 | 3.60 | *(hold)* | think pause |
| h05 | quiz | 114.67 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| h06 | quiz | 116.07 | 3.40 | *(hold)* | answer reveal loop |
| h07 | recap | 119.47 | 5.00 | *(hold)* | checklist answer recap |
