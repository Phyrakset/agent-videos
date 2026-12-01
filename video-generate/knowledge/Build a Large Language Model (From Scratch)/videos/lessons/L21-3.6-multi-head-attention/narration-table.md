# Narration table: Lesson 3.6 (to synthesize with the authorized VoxCPM2 voice)

| id | scene | Khmer narration | status |
|---|---|---|---|
| l01 | title | មេរៀន 3.6៖ Extending Single-Head Attention to Multi-Head Attention។ ហេតុអ្វីការមើលពីច្រើនមុំ ល្អជាងមើលពីមុំតែមួយ? | not synthesized |
| l02 | title | Multi-Head មានន័យថា ចែក Attention Mechanism ជាក្បាល ឬ Heads ច្រើន ដែលដំណើរការដោយឯករាជ្យ។ | not synthesized |
| l03 | stack | ផ្នែក 3.6.1៖ CausalAttention មួយ ហៅថា Single-Head Attention ព្រោះវាមាន Attention Weights តែមួយឈុត។ | not synthesized |
| l04 | stack | យើងគ្រាន់តែ Stack Single-Head ច្រើន។ Head នីមួយៗមាន W_q, W_k, W_v ផ្ទាល់ខ្លួន។ | not synthesized |
| l05 | stack | គំនិតសំខាន់៖ រត់ Attention ច្រើនដងស្របគ្នា ជាមួយ Projections ដែលរៀនខុសៗគ្នា ដូច្នេះ Model អាចផ្ដោតលើព័ត៌មានប្រភេទផ្សេងៗ ពីទីតាំងផ្សេងៗ ក្នុងពេលតែមួយ។ | not synthesized |
| l06 | predict | សាកទាយ៖ MultiHeadAttentionWrapper មាន 2 Heads និង d_out = 2។ Input Batch គឺ 2 × 6 × 3។ តើ Output មាន Shape អ្វី? | not synthesized |
| l07 | predict | ចម្លើយ៖ 2 × 6 × 4។ torch.cat ភ្ជាប់ Context Vectors របស់ Heads ទាំងពីរ តាម Dimension ចុងក្រោយ៖ 2 + 2 = 4។ | not synthesized |
| l08 | predict | Columns ពីរដំបូងមកពី Head 1 ដូចលទ្ធផល CausalAttention មុន [−0.4519, 0.2216]។ Columns ពីរចុងក្រោយមកពី Head 2។ | not synthesized |
| l09 | split | ផ្នែក 3.6.2៖ Class MultiHeadAttention ធ្វើការដដែល តែមានប្រសិទ្ធភាពជាង៖ ប្រើ W_q, W_k, W_v តែមួយ រួចបំបែកជា Heads។ | not synthesized |
| l10 | split | head_dim = d_out ÷ num_heads។ view បំបែក Dimension ចុងក្រោយ ទៅជា num_heads × head_dim។ | not synthesized |
| l11 | split | transpose ផ្លាស់ Shape ពី (b, num_tokens, num_heads, head_dim) ទៅ (b, num_heads, num_tokens, head_dim) ដើម្បីឲ្យ Heads នៅខាងមុខ។ | not synthesized |
| l12 | batched | បន្ទាប់មក queries @ keys.transpose(2, 3) គណនា Scores សម្រាប់គ្រប់ Heads ក្នុងពេលតែមួយ ដូចការគណនា Head ម្ដងមួយៗ។ | not synthesized |
| l13 | batched | ក្រោយ Attention យើងផ្គុំ Heads ចូលគ្នាវិញ ហើយបញ្ចូល out_proj ដែលជា Linear Layer មិនប្ដូរ Dimension។ | not synthesized |
| l14 | batched | ក្នុង Class នេះ d_out ជា Output Dimension សរុប។ ដូច្នេះ d_out = 2 ផ្ដល់ Output 2 × 6 × 2 មិនមែន 4 ទេ។ | not synthesized |
| l15 | gpt2 | GPT-2 តូចបំផុតមាន 12 Attention Heads និង Embedding Size 768 ដូច្នេះ head_dim = 64។ | not synthesized |
| l16 | gpt2 | MultiHeadAttention ទំហំនោះ មាន Parameters 2,360,064 ក្នុង W_q, W_k, W_v និង out_proj។ | not synthesized |
| l17 | recap | មេរៀនបន្ទាប់៖ 4.1 Coding an LLM Architecture។ | not synthesized |
