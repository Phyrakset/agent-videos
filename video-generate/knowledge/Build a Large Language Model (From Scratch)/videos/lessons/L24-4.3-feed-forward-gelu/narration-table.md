# Narration table: Lesson 4.3 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 4.3៖ Implementing a Feed Forward Network with GELU Activations។ ស្រទាប់តូចមួយក្នុង Transformer Block ដែលធ្វើការងារធំ។ | not synthesized |
| l02 | why | Activation Functions ជួយឲ្យ Neural Network រៀនទំនាក់ទំនងដែលមិនមែនជាបន្ទាត់ត្រង់។ ReLU គឺជាជម្រើសសាមញ្ញ និងពេញនិយម។ | not synthesized |
| l03 | why | ប៉ុន្តែក្នុង LLMs ដូចជា GPT-2 គេប្រើ GELU ឬ Gaussian Error Linear Unit វិញ។ | not synthesized |
| l04 | formula | GELU ពិតប្រាកដគឺ x គុណនឹង Φ(x) ដែល Φ ជា Cumulative Distribution Function នៃ Standard Gaussian។ GPT-2 ប្រើរូបមន្ត tanh ប្រហាក់ប្រហែល ដែលគណនាលឿនជាង។ | not synthesized |
| l05 | curve | មើលក្រាហ្វ៖ ReLU ស្មើ 0 ពេល x អវិជ្ជមាន ហើយបត់កែងនៅ 0។ GELU រលូនគ្រប់ទីកន្លែង ហើយមានតម្លៃអវិជ្ជមានតូចៗ។ | not synthesized |
| l06 | curve | ដោយសារ GELU មិនស្មើ 0 សម្រាប់ x អវិជ្ជមាន Neurons ដែលទទួល Input អវិជ្ជមាន នៅតែអាចចូលរួមក្នុង Training បាន។ | not synthesized |
| l07 | predict | សាកទាយ៖ បើ x ស្មើ −1 តើ GELU ផ្ដល់តម្លៃប៉ុន្មាន? | not synthesized |
| l08 | predict | ចម្លើយ៖ ប្រហែល −0.159។ ReLU នៃ −1 ស្មើ 0 ប៉ុន្តែ GELU រក្សាតម្លៃអវិជ្ជមានតូចមួយ។ | not synthesized |
| l09 | ffn | ឥឡូវយើងដាក់ GELU ក្នុង FeedForward Module។ វាមាន Linear Layers ពីរ ហើយ GELU នៅចន្លោះកណ្ដាល។ | not synthesized |
| l10 | ffn | Linear ទីមួយពង្រីក emb_dim ពី 768 ទៅ 3,072 គឺបួនដង។ Linear ទីពីរបង្រួមវាត្រឡប់មក 768 វិញ។ | not synthesized |
| l11 | shape | ឧទាហរណ៍៖ Input មាន shape (2, 3, 768) គឺ Batch 2 និង 3 Tokens។ Output ក៏មាន shape (2, 3, 768) ដូចគ្នា។ | not synthesized |
| l12 | shape | ការពង្រីកទៅ Space ធំជាងមុន ជួយឲ្យ Model ស្វែងរក Representations ដែលសម្បូរបែបជាង។ | not synthesized |
| l13 | shape | ហើយដោយសារ Input និង Output មានទំហំដូចគ្នា យើងអាច Stack Layers ជាច្រើនបន្តគ្នាបានយ៉ាងងាយ។ | not synthesized |
| l14 | params | FeedForward មួយនេះមាន Parameters ចំនួន 4,722,432 ឬប្រហែល 4.7 លាន។ | not synthesized |
| l15 | recap | មេរៀនបន្ទាប់៖ 4.4 Adding Shortcut Connections។ | not synthesized |
