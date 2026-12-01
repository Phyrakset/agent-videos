# Scene and effects plan — Lesson 2.6 comparison edition

**Visual identity:** “Film Strip” — charcoal film frames with a magenta Input window, a cyan Target window and sprocket dashes.

**Central demonstration / interaction:** An Input frame slides along IDs 11–19 and the Target frame drops one position behind; next-token arrows link each position; the viewer traces the window at Stride 2 (think ring, cursor, reveal [13 14 15 16]) and sees the overlap glow; Stride 4 jumps with no overlap; pairs move from a Dataset shelf into a 2 × 4 batch; shuffle cards and drop_last; quiz on the last Target.

**Catalog effects used:** #9 studio-reveal, #7 sliding window frame, #3 target shift, #4 snap-zoom (trace), #2 overlap glow, #11 dataset shelf pick, #12 tensor grid build, #17 card shuffle, #20 checklist

**Versus the original:** The original railway explained Input/Target, Stride and batching on the toy sequence; this edition adds a trace-the-window prediction, the book's real the-verdict.txt example (x [290, 4920, 2241, 287] → y [4920, 2241, 287, 257]) and the book's 8 × 4 Data Loader batch, then answers the quiz.

## Measured items

| id | scene | start s | dur s | narration | effect cue |
|---|---|---|---|---|---|
| p01 | title | 0.00 | 5.13 | តើយើងយកលំដាប់ Token វែងមួយ មកបង្កើតឧទាហរណ៍សម្រាប់ទាយ Token បន្ទាប់ដោយរបៀបណា? | studio-reveal + film strip |
| p02 | title | 5.13 | 4.80 | យើងប្រើ Sliding Window ដែលមានទំហំកំណត់ ហើយរំកិលវាតាមលំដាប់ Token។ | window frame slides |
| p03 | pairs | 9.93 | 5.93 | បើ Context Length ស្មើបួន Input ដំបូងគឺ ដប់មួយ ដប់ពីរ ដប់បី ដប់បួន។ | input window 11-14 |
| p04 | pairs | 15.87 | 3.87 | Target គឺ ដប់ពីរ ដប់បី ដប់បួន ដប់ប្រាំ។ | target window shifted |
| p05 | pairs | 19.73 | 4.00 | នៅទីតាំងនីមួយៗ Target ជា Token បន្ទាប់របស់ Input។ | next-token arrows |
| h01 | pairs | 23.73 | 6.00 | *(hold)* | reading: book example and established himself in a |
| p06 | stride | 29.73 | 3.87 | Stride ប្រាប់ថា ត្រូវរំកិលប៉ុន្មានទីតាំង មុនបង្កើតឧទាហរណ៍បន្ទាប់។ | stride ruler |
| h02 | stride | 33.60 | 3.40 | *(hold)* | think: trace the window |
| h03 | stride | 37.00 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| p07 | stride | 38.40 | 7.07 | បើ Stride ស្មើពីរ Input បន្ទាប់គឺ ដប់បី ដប់បួន ដប់ប្រាំ ដប់ប្រាំមួយ។ | answer: window jumps by 2 |
| p08 | stride | 45.47 | 2.73 | វាមាន ID ពីររួមជាមួយ Input ដំបូង។ | overlap glow 13 14 |
| p09 | stride | 48.20 | 4.00 | បើ Stride ស្មើបួន Input Windows មិនត្រួតគ្នាទេ។ | stride 4 no overlap |
| p10 | batch | 52.20 | 3.20 | Dataset ផ្ទុកគូ Input និង Target។ | pairs into dataset shelf |
| p11 | batch | 55.40 | 2.57 | Data Loader ប្រមូលគូទាំងនេះជា Batch។ | data loader collects |
| p12 | batch | 57.97 | 7.53 | បើប្រមូលពីរគូ ដែលមួយគូមានប្រវែងបួន នោះ Input Tensor និង Target Tensor មាន Shape ពីរគុណបួនដូចគ្នា។ | tensor 2x4 grid |
| h04 | batch | 65.50 | 6.00 | *(hold)* | reading: book data loader batch 8 x 4 |
| p13 | options | 71.50 | 5.13 | Batch Size ប៉ះពាល់ដល់ Memory និងភាពប្រែប្រួលនៃការកែសម្រួលគំរូ។ | batch size dial |
| p14 | options | 76.63 | 4.80 | Batch តូចអាចប្រើ Memory តិច ប៉ុន្តែការប៉ាន់ស្មានអាចប្រែប្រួលច្រើន។ | memory vs noise |
| p15 | options | 81.43 | 2.27 | Shuffle ប្ដូរលំដាប់ឧទាហរណ៍។ | shuffle cards |
| p16 | options | 83.70 | 4.00 | បើយើងត្រូវការ Batch មានទំហំស្មើគ្នា យើងអាចរំលង Batch ចុងក្រោយដែលមិនពេញ។ | drop last |
| p17 | quiz | 87.70 | 2.43 | សាកឆ្លើយមើល។ | quiz intro |
| p18 | quiz | 90.13 | 4.80 | បើ Input ចាប់ពីដប់មួយ ដល់ដប់បួន តើ Target ចុងក្រោយជាលេខប៉ុន្មាន? | quiz |
| h05 | quiz | 94.93 | 3.60 | *(hold)* | think pause |
| h06 | quiz | 98.53 | 1.40 | *(hold)* | simulated selection + snap-zoom |
| h07 | quiz | 99.93 | 3.40 | *(hold)* | answer reveal |
| h08 | recap | 103.33 | 5.40 | *(hold)* | checklist recap |
