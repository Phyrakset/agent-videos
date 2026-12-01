# Lesson A.2 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 13.13 | title | មេរៀន A ចុចពីរ៖ Understanding Tensors។ Tensor ជាទម្រង់ទិន្នន័យសំខាន់បំផុតក្នុង PyTorch។ តើវាទាក់ទងនឹង Scalar, Vector និង Matrix យ៉ាងណា? |
| l02 | 13.13 | 10.27 | dims | Tensor ជា Array ច្រើនវិមាត្រ។ Scalar ជា Tensor សូន្យវិមាត្រ, Vector ជាមួយវិមាត្រ, Matrix ជាពីរវិមាត្រ ហើយលើសពីនេះ យើងហៅជា Tensor បីវិមាត្រ ឬច្រើនជាងនេះ។ |
| l03 | 23.40 | 13.30 | create | យើងបង្កើត Tensor ដោយ torch.tensor ពី Python List ឬពី NumPy Array។ ប៉ុន្តែប្រយ័ត្ន៖ torch.tensor ចម្លងទិន្នន័យ ចំណែក torch.from_numpy ចែករំលែក Memory ជាមួយ NumPy Array។ |
| l04 | 36.70 | 10.27 | quiz | សាកទាយ។ បើយើងប្ដូរតម្លៃដំបូងក្នុង NumPy Array ទៅជា ប្រាំបួនរយកៅសិបប្រាំបួន តើ Tensor មួយណាប្ដូរតាម? |
| l05 | 51.77 | 12.80 | answer | ចម្លើយ៖ Tensor ពី from_numpy ប្ដូរទៅជា ប្រាំបួនរយកៅសិបប្រាំបួន ព្រោះវាប្រើ Memory ដដែល។ Tensor ពី torch.tensor នៅដដែល ព្រោះវាជាច្បាប់ចម្លង។ |
| l06 | 64.57 | 14.40 | dtype | អំពី Data Type៖ ចំនួនគត់ពី Python ក្លាយជា int ហុកសិបបួន ហើយចំនួនទសភាគក្លាយជា float សាមសិបពីរ។ float សាមសិបពីរ មានភាពជាក់លាក់គ្រប់គ្រាន់សម្រាប់ Deep Learning និងសន្សំ Memory។ យើងប្ដូរ dtype ដោយ Method to។ |
| l07 | 78.97 | 9.30 | ops | ប្រតិបត្តិការញឹកញាប់៖ shape ប្រាប់ទំហំ, reshape ឬ view ប្ដូររាង, T បង្វិល Matrix ហើយ matmul ឬសញ្ញា at គុណ Matrix។ |
| l08 | 88.27 | 12.67 | matmul | ឧទាហរណ៍ Matrix ពីរគុណបី មានជួរ មួយពីរបី និង បួនប្រាំប្រាំមួយ។ ពេលគុណជាមួយ Transpose របស់វា យើងបាន Matrix ពីរគុណពីរ៖ ដប់បួន សាមសិបពីរ សាមសិបពីរ និងចិតសិបប្រាំពីរ។ |
| l09 | 100.93 | 11.07 | recap | សូមចាំ៖ Tensor មានវិមាត្រ និង dtype, from_numpy ចែក Memory ហើយ matmul គុណ Matrix។ មេរៀនបន្ទាប់ យើងមើល Model ជា Computation Graph។ |
