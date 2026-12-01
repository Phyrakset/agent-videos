# Lesson A.7 narration table

| Item | Start (s) | Length (s) | Scene | Khmer narration |
|---|---|---|---|---|
| l01 | 0.00 | 12.67 | title | មេរៀន A ចុចប្រាំពីរ៖ A Typical Training Loop។ យើងមាន Model, Dataset និង DataLoader រួចហើយ។ ឥឡូវយើងភ្ជាប់វាទាំងអស់ជា Training Loop មួយ។ |
| l02 | 12.67 | 9.13 | setup | យើងបង្កើត NeuralNetwork ដែលមាន Input ពីរ និង Output ពីរ ប្រើ Optimizer SGD ដែលមាន Learning Rate សូន្យចុចប្រាំ ហើយ Train បី Epoch។ |
| l03 | 21.80 | 10.57 | steps | ក្នុង Batch នីមួយៗ៖ គណនា Logits, គណនា Cross Entropy Loss, កំណត់ Gradient ឱ្យសូន្យ, ហៅ backward ដើម្បីគណនា Gradient ថ្មី ហើយហៅ step ដើម្បី Update Weight។ |
| l04 | 32.37 | 7.20 | quiz | សាកទាយ។ ហេតុអ្វីបានជាយើងត្រូវហៅ optimizer ចុច zero_grad មុន backward? |
| l05 | 44.37 | 10.73 | answer | ចម្លើយ៖ PyTorch បូក Gradient បន្ថែមលើគ្នាតាម Default។ បើមិនកំណត់ឱ្យសូន្យ Gradient ពី Batch មុននឹងលាយជាមួយ Batch ថ្មី ហើយ Update ខុស។ |
| l06 | 55.10 | 13.77 | modes | យើងហៅ model ចុច train មុន Training និង model ចុច eval ពេលវាយតម្លៃ។ Model នេះគ្មាន Dropout ឬ Batch Normalization ទេ ប៉ុន្តែការហៅទាំងនេះជាទម្លាប់ល្អ សម្រាប់ Layer ដែលមានឥរិយាបថខុសគ្នា។ |
| l07 | 68.87 | 11.07 | log | Loss ធ្លាក់ពីប្រហែលសូន្យចុចចិតសិបប្រាំ មកជិតសូន្យ ក្នុងរយៈពេលបី Epoch។ បន្ទាប់មក យើងប្រើ Softmax និង Argmax ដើម្បីទទួលបាន Prediction ហើយទាំងប្រាំត្រឹមត្រូវ។ |
| l08 | 79.93 | 13.93 | accuracy | Function compute_accuracy ដើរកាត់ DataLoader ប្រៀបធៀប Prediction ជាមួយ Label ហើយគណនាសមាមាត្រត្រឹមត្រូវ។ Accuracy លើ Training និង Test គឺមួយរយភាគរយ ទាំងពីរ សម្រាប់ទិន្នន័យតូចនេះ។ |
| l09 | 93.87 | 11.53 | recap | សូមចាំលំដាប់៖ Logits, Loss, zero_grad, backward, step។ ហើយប្ដូររវាង train និង eval។ មេរៀនបន្ទាប់៖ Saving and Loading Models។ |
