# Scene and effects plan: Lesson 3.6 (Extending Single-Head Attention to Multi-Head Attention)

**Visual identity:** “Prism Views”: indigo night with a rails motif. A white beam enters a prism and splits into cyan and magenta heads (plus lime and gold for 4 and 12 heads). Head colours carry through the concatenated columns.

**Hands-on moment:** Predict: MultiHeadAttentionWrapper with 2 heads, d_out = 2 and batch (2, 6, 3) gives what shape? (3.6 s think ring, cursor press with snap zoom, then the answer: (2, 6, 4).) The concatenated columns then slide in from both sides, coloured by head.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (prism title), #13 Magazine Cover (Multi-Head term), #11 Paper Cutout (stacked head cards), #1 Orbit (prism beams), #4 Snap Zoom (selection, parameter count), #14 Liquid Glass (one big weight matrix), #12 Dolly Zoom (axis swap in transpose), #8 Growth Curve (12 head bars), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 3.5 used a wine-red curtain over a single mask. This lesson uses an indigo prism that splits one beam into many heads. The interaction is a shape prediction, followed by weight-split mechanics (view, transpose and batched matmul) using the notebook's real tensors.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 8.10 | មេរៀន 3.6៖ Extending Single-Head Attention to Multi-Head Attention។ ហេតុអ្វីការមើលពីច្រើនមុំ ល្អជាងមើលពីមុំតែមួយ? | #9 studio-reveal prism |
| l02 | title | 8.10 | 6.57 | Multi-Head មានន័យថា ចែក Attention Mechanism ជាក្បាល ឬ Heads ច្រើន ដែលដំណើរការដោយឯករាជ្យ។ | #13 magazine-cover term |
| l03 | stack | 14.67 | 7.57 | ផ្នែក 3.6.1៖ CausalAttention មួយ ហៅថា Single-Head Attention ព្រោះវាមាន Attention Weights តែមួយឈុត។ | one head |
| l04 | stack | 22.23 | 5.87 | យើងគ្រាន់តែ Stack Single-Head ច្រើន។ Head នីមួយៗមាន W_q, W_k, W_v ផ្ទាល់ខ្លួន។ | #11 paper-cutout heads stack |
| l05 | stack | 28.10 | 9.10 | គំនិតសំខាន់៖ រត់ Attention ច្រើនដងស្របគ្នា ជាមួយ Projections ដែលរៀនខុសៗគ្នា ដូច្នេះ Model អាចផ្ដោតលើព័ត៌មានប្រភេទផ្សេងៗ ពីទីតាំងផ្សេងៗ ក្នុងពេលតែមួយ។ | #1 orbit prism beams |
| l06 | predict | 37.20 | 8.93 | សាកទាយ៖ MultiHeadAttentionWrapper មាន 2 Heads និង d_out = 2។ Input Batch គឺ 2 × 6 × 3។ តើ Output មាន Shape អ្វី? | question |
| h01 | predict | 46.13 | 3.60 | *(hold)* | think: output shape |
| h02 | predict | 49.73 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l07 | predict | 51.13 | 8.10 | ចម្លើយ៖ 2 × 6 × 4។ torch.cat ភ្ជាប់ Context Vectors របស់ Heads ទាំងពីរ តាម Dimension ចុងក្រោយ៖ 2 + 2 = 4។ | concat columns |
| l08 | predict | 59.23 | 8.40 | Columns ពីរដំបូងមកពី Head 1 ដូចលទ្ធផល CausalAttention មុន [−0.4519, 0.2216]។ Columns ពីរចុងក្រោយមកពី Head 2។ | head colours |
| h03 | predict | 67.63 | 4.20 | *(hold)* | reading: wrapper runs heads one by one |
| l09 | split | 71.83 | 8.10 | ផ្នែក 3.6.2៖ Class MultiHeadAttention ធ្វើការដដែល តែមានប្រសិទ្ធភាពជាង៖ ប្រើ W_q, W_k, W_v តែមួយ រួចបំបែកជា Heads។ | #14 liquid-glass big matrix |
| l10 | split | 79.93 | 7.10 | head_dim = d_out ÷ num_heads។ view បំបែក Dimension ចុងក្រោយ ទៅជា num_heads × head_dim។ | slice into heads |
| l11 | split | 87.03 | 9.93 | transpose ផ្លាស់ Shape ពី (b, num_tokens, num_heads, head_dim) ទៅ (b, num_heads, num_tokens, head_dim) ដើម្បីឲ្យ Heads នៅខាងមុខ។ | #12 dolly-zoom axes swap |
| l12 | batched | 96.97 | 8.10 | បន្ទាប់មក queries @ keys.transpose(2, 3) គណនា Scores សម្រាប់គ្រប់ Heads ក្នុងពេលតែមួយ ដូចការគណនា Head ម្ដងមួយៗ។ | two head matrices |
| l13 | batched | 105.07 | 7.23 | ក្រោយ Attention យើងផ្គុំ Heads ចូលគ្នាវិញ ហើយបញ្ចូល out_proj ដែលជា Linear Layer មិនប្ដូរ Dimension។ | heads merge |
| l14 | batched | 112.30 | 7.63 | ក្នុង Class នេះ d_out ជា Output Dimension សរុប។ ដូច្នេះ d_out = 2 ផ្ដល់ Output 2 × 6 × 2 មិនមែន 4 ទេ។ | shape badge |
| h04 | batched | 119.93 | 4.40 | *(hold)* | reading: out_proj optional |
| l15 | gpt2 | 124.33 | 6.63 | GPT-2 តូចបំផុតមាន 12 Attention Heads និង Embedding Size 768 ដូច្នេះ head_dim = 64។ | #8 growth-curve 12 heads |
| l16 | gpt2 | 130.97 | 6.93 | MultiHeadAttention ទំហំនោះ មាន Parameters 2,360,064 ក្នុង W_q, W_k, W_v និង out_proj។ | #4 snap-zoom param count |
| h05 | recap | 137.90 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l17 | recap | 142.50 | 4.10 | មេរៀនបន្ទាប់៖ 4.1 Coding an LLM Architecture។ | next chip |
