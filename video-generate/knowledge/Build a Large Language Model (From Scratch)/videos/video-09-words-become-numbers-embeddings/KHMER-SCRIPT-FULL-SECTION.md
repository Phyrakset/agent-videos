# Lesson 2.1 — Word Embeddings: From Words to Vectors

| Scene | Focus | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | Text into vectors | តើគំរូធ្វើគណិតវិទ្យាជាមួយពាក្យដោយរបៀបណា? វាបម្លែងពាក្យ ឬ Token ទៅជា Vector ដែលជាបញ្ជីលេខ។ ការផ្គូផ្គងនេះហៅថា Embedding។ | Word → Embedding → Vector |
| 2 | Beyond words | ទិន្នន័យប្រភេទផ្សេងគ្នា ត្រូវការគំរូ Embedding ដែលសមស្រប។ យើងអាចធ្វើ Embedding សម្រាប់រូបភាព សំឡេង ប្រយោគទាំងមូល ឬឯកសារ។ Sentence Embedding អាចជួយរកអត្ថបទពាក់ព័ន្ធមុនពេលបង្កើតចម្លើយ ដូចក្នុង Retrieval-Augmented Generation។ | Text · Image · Audio / Sentence → Retrieve → Generate |
| 3 | Word2Vec | Word2Vec រៀនតំណាងពាក្យ ដោយទាយពាក្យពីពាក្យជុំវិញ ឬទាយពាក្យជុំវិញពីពាក្យគោល។ ពាក្យដែលប្រើក្នុងបរិបទស្រដៀងគ្នា ច្រើនស្ថិតនៅជិតគ្នា។ ក្នុងផែនទីបង្ហាញនេះ sparrow និង eagle នៅជិតគ្នា ចំណែក Paris នៅឆ្ងាយជាង។ | Word2Vec · sparrow / eagle / Paris |
| 4 | Dimensions | ផែនទីពីរវិមាត្រងាយបង្ហាញលើអេក្រង់។ គំរូពិតប្រើលេខច្រើនជាងនេះក្នុង Vector នីមួយៗ។ GPT-2 ទំហំតូច ប្រើប្រាំពីររយហុកសិបប្រាំបី Dimensions។ GPT-3 ទំហំធំបំផុត ប្រើមួយម៉ឺនពីរពាន់ពីររយប៉ែតសិបប្រាំបី Dimensions។ Dimensions កាន់តែច្រើន អាចតំណាងព័ត៌មានកាន់តែលម្អិត ហើយត្រូវការការគណនាច្រើនជាង។ | 2D view · GPT-2 Small 768 · GPT-3 175B 12,288 |
| 5 | Learned inside the LLM | ជាទូទៅ LLM រៀន Input Embeddings ផ្ទាល់ខ្លួនពេលបង្វឹក។ ស្រទាប់ខាងក្រោយអាចបង្កើតតំណាងដែលអាស្រ័យលើបរិបទ។ មេរៀនបន្ទាប់នឹងបំបែកអត្ថបទជា Tokens ផ្ដល់ Token IDs រួចបម្លែងវាទៅជា Vectors។ | Text → Tokens → Token IDs → Vectors |
| 6 | Quick check | សាកឆ្លើយមើល។ ក្នុងផែនទីឧទាហរណ៍របស់យើង តើពាក្យពីរណានៅជិតគ្នា ហើយហេតុអ្វី? | sparrow + eagle · similar contexts |
