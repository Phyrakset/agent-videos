# Lesson A.9 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 13.93 | title | មេរៀន A ចុចប្រាំបួន៖ Optimizing Training Performance with GPUs។ GPU អាចគណនាប្រតិបត្តិការច្រើនស្របគ្នា ដូច្នេះ Training លឿនជាង CPU ច្រើន។ |
| l02 | 19.93 | 12.00 | device | ក្នុង PyTorch យើងផ្ទេរ Tensor ទៅ GPU ដោយ Method to ជាមួយពាក្យ cuda។ ឧទាហរណ៍ Tensor មួយពីរបី បូក បួនប្រាំប្រាំមួយ ផ្ដល់ ប្រាំ ប្រាំពីរ ប្រាំបួន ហើយលទ្ធផលនៅលើ cuda សូន្យ។ |
| l03 | 36.93 | 5.30 | quiz | សាកទាយ។ បើ Tensor មួយនៅលើ CPU ហើយមួយទៀតនៅលើ GPU តើបូកគ្នាបានទេ? |
| l04 | 47.03 | 10.90 | answer | ចម្លើយ៖ មិនបានទេ។ PyTorch បញ្ចេញ RuntimeError ព្រោះ Tensor ទាំងអស់ក្នុងប្រតិបត្តិការមួយ ត្រូវនៅលើ Device តែមួយ។ |
| l05 | 62.93 | 12.00 | single | សម្រាប់ Single-GPU Training យើងកែតែបីកន្លែង៖ កំណត់ device ជា cuda បើមាន បើមិនមានប្រើ CPU, ផ្ទេរ Model ទៅ device ហើយផ្ទេរ Feature និង Label នៃ Batch នីមួយៗទៅ device ដូចគ្នា។ |
| l06 | 86.93 | 16.00 | multi | សម្រាប់ GPU ច្រើន PyTorch មាន DistributedDataParallel ឬ DDP។ GPU នីមួយៗមានច្បាប់ចម្លង Model ហើយ DistributedSampler ចែក Batch ផ្សេងគ្នាឱ្យ GPU នីមួយៗ។ បន្ទាប់មក Gradient ត្រូវបានធ្វើមធ្យមភាគ ដើម្បីឱ្យ Model ទាំងអស់នៅដូចគ្នា។ |
| l07 | 120.93 | 20.67 | script | Script DDP ក្នុង Repository ធ្វើបួនជំហាន៖ init_process_group, រុំ Model ដោយ DDP, ប្រើ DistributedSampler ហើយចុងក្រោយ destroy_process_group។ mp.spawn បង្កើត Process មួយក្នុងមួយ GPU។ |
| l08 | 170.10 | 11.87 | recap | សូមចាំ៖ Tensor និង Model ត្រូវនៅលើ Device តែមួយ, Single GPU ត្រូវការតែបីបន្ទាត់ថ្មី ហើយ DDP ចែក Data ទៅ GPU ច្រើន។ នេះជាចុងបញ្ចប់ Appendix A។ បន្ទាប់ យើងចូល Appendix D។ |
