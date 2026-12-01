# Lesson 2.6 — How a Sliding Window Makes Training Examples

| Scene | Focus | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | Hook | តើយើងយកលំដាប់ Token វែងមួយ មកបង្កើតឧទាហរណ៍សម្រាប់ទាយ Token បន្ទាប់ដោយរបៀបណា? យើងប្រើ Sliding Window ដែលមានទំហំកំណត់ ហើយរំកិលវាតាមលំដាប់ Token។ | Token IDs → Sliding Window |
| 2 | Input and Target | បើ Context Length ស្មើបួន Input ដំបូងគឺ ដប់មួយ ដប់ពីរ ដប់បី ដប់បួន។ Target គឺ ដប់ពីរ ដប់បី ដប់បួន ដប់ប្រាំ។ នៅទីតាំងនីមួយៗ Target ជា Token បន្ទាប់របស់ Input។ | Input 11, 12, 13, 14 / Target 12, 13, 14, 15 |
| 3 | Stride | Stride ប្រាប់ថា ត្រូវរំកិលប៉ុន្មានទីតាំង មុនបង្កើតឧទាហរណ៍បន្ទាប់។ បើ Stride ស្មើពីរ Input បន្ទាប់គឺ ដប់បី ដប់បួន ដប់ប្រាំ ដប់ប្រាំមួយ។ វាមាន ID ពីររួមជាមួយ Input ដំបូង។ បើ Stride ស្មើបួន Input Windows មិនត្រួតគ្នាទេ។ | Stride 2 → shared 13,14 / Stride 4 → no shared Input IDs |
| 4 | Data Loader | Dataset ផ្ទុកគូ Input និង Target។ Data Loader ប្រមូលគូទាំងនេះជា Batch។ បើប្រមូលពីរគូ ដែលមួយគូមានប្រវែងបួន នោះ Input Tensor និង Target Tensor មាន Shape ពីរគុណបួនដូចគ្នា។ | 2 pairs × 4 IDs → Input and Target shapes (2, 4) |
| 5 | Training choices | Batch Size ប៉ះពាល់ដល់ Memory និងភាពប្រែប្រួលនៃការកែសម្រួលគំរូ។ Batch តូចអាចប្រើ Memory តិច ប៉ុន្តែការប៉ាន់ស្មានអាចប្រែប្រួលច្រើន។ Shuffle ប្ដូរលំដាប់ឧទាហរណ៍។ បើយើងត្រូវការ Batch មានទំហំស្មើគ្នា យើងអាចរំលង Batch ចុងក្រោយដែលមិនពេញ។ | Batch Size · Shuffle · Drop Last |
| 6 | Quick check | សាកឆ្លើយមើល។ បើ Input ចាប់ពីដប់មួយ ដល់ដប់បួន តើ Target ចុងក្រោយជាលេខប៉ុន្មាន? | Last Target → 15 |
