# Lesson 3.6 — Extending Single-Head Attention to Multi-Head Attention (3.6.1 + 3.6.2). Full-section lesson, NEEDS NARRATION draft (no original, no clips).
SRC = None
PLAN = [
 ('l01','line','មេរៀន 3.6៖ Extending Single-Head Attention to Multi-Head Attention។ ហេតុអ្វីការមើលពីច្រើនមុំ ល្អជាងមើលពីមុំតែមួយ?','title',0,'#9 studio-reveal prism'),
 ('l02','line','Multi-Head មានន័យថា ចែក Attention Mechanism ជាក្បាល ឬ Heads ច្រើន ដែលដំណើរការដោយឯករាជ្យ។','title',1,'#13 magazine-cover term'),
 ('l03','line','ផ្នែក 3.6.1៖ CausalAttention មួយ ហៅថា Single-Head Attention ព្រោះវាមាន Attention Weights តែមួយឈុត។','stack',2,'one head'),
 ('l04','line','យើងគ្រាន់តែ Stack Single-Head ច្រើន។ Head នីមួយៗមាន W_q, W_k, W_v ផ្ទាល់ខ្លួន។','stack',2,'#11 paper-cutout heads stack'),
 ('l05','line','គំនិតសំខាន់៖ រត់ Attention ច្រើនដងស្របគ្នា ជាមួយ Projections ដែលរៀនខុសៗគ្នា ដូច្នេះ Model អាចផ្ដោតលើព័ត៌មានប្រភេទផ្សេងៗ ពីទីតាំងផ្សេងៗ ក្នុងពេលតែមួយ។','stack',3,'#1 orbit prism beams'),
 ('l06','line','សាកទាយ៖ MultiHeadAttentionWrapper មាន 2 Heads និង d_out = 2។ Input Batch គឺ 2 × 6 × 3។ តើ Output មាន Shape អ្វី?','predict',0,'question'),
 ('h01','hold',3.6,'predict',4,'think: output shape'),
 ('h02','hold',1.4,'predict',2,'simulated selection + #4 snap-zoom'),
 ('l07','line','ចម្លើយ៖ 2 × 6 × 4។ torch.cat ភ្ជាប់ Context Vectors របស់ Heads ទាំងពីរ តាម Dimension ចុងក្រោយ៖ 2 + 2 = 4។','predict',1,'concat columns'),
 ('l08','line','Columns ពីរដំបូងមកពី Head 1 ដូចលទ្ធផល CausalAttention មុន [−0.4519, 0.2216]។ Columns ពីរចុងក្រោយមកពី Head 2។','predict',3,'head colours'),
 ('h03','hold',4.2,'predict',4,'reading: wrapper runs heads one by one'),
 ('l09','line','ផ្នែក 3.6.2៖ Class MultiHeadAttention ធ្វើការដដែល តែមានប្រសិទ្ធភាពជាង៖ ប្រើ W_q, W_k, W_v តែមួយ រួចបំបែកជា Heads។','split',2,'#14 liquid-glass big matrix'),
 ('l10','line','head_dim = d_out ÷ num_heads។ view បំបែក Dimension ចុងក្រោយ ទៅជា num_heads × head_dim។','split',2,'slice into heads'),
 ('l11','line','transpose ផ្លាស់ Shape ពី (b, num_tokens, num_heads, head_dim) ទៅ (b, num_heads, num_tokens, head_dim) ដើម្បីឲ្យ Heads នៅខាងមុខ។','split',3,'#12 dolly-zoom axes swap'),
 ('l12','line','បន្ទាប់មក queries @ keys.transpose(2, 3) គណនា Scores សម្រាប់គ្រប់ Heads ក្នុងពេលតែមួយ ដូចការគណនា Head ម្ដងមួយៗ។','batched',2,'two head matrices'),
 ('l13','line','ក្រោយ Attention យើងផ្គុំ Heads ចូលគ្នាវិញ ហើយបញ្ចូល out_proj ដែលជា Linear Layer មិនប្ដូរ Dimension។','batched',3,'heads merge'),
 ('l14','line','ក្នុង Class នេះ d_out ជា Output Dimension សរុប។ ដូច្នេះ d_out = 2 ផ្ដល់ Output 2 × 6 × 2 មិនមែន 4 ទេ។','batched',3,'shape badge'),
 ('h04','hold',4.4,'batched',4,'reading: out_proj optional'),
 ('l15','line','GPT-2 តូចបំផុតមាន 12 Attention Heads និង Embedding Size 768 ដូច្នេះ head_dim = 64។','gpt2',2,'#8 growth-curve 12 heads'),
 ('l16','line','MultiHeadAttention ទំហំនោះ មាន Parameters 2,360,064 ក្នុង W_q, W_k, W_v និង out_proj។','gpt2',3,'#4 snap-zoom param count'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l17','line','មេរៀនបន្ទាប់៖ 4.1 Coding an LLM Architecture។','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio prism','l01',[0,25,90]),('heads stack','l04',[0,40,100]),('orbit beams','l05',[0,60,160]),('snap select','h02',[0,22,40]),
 ('concat','l07',[0,40,110]),('liquid glass','l09',[0,30,100]),('slice heads','l10',[0,40,110]),('axes swap','l11',[0,40,110]),('heads merge','l13',[0,40,110]),('param snap','l16',[0,20,70]),('checklist','h05',[0,40,130])]
