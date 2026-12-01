# [AI Voice and Smart Slides] Inside LFM2-Audio · Khmer narration (for later review)

**l01** (title) — Moshi មាន parameters ច្រើនជាងប្រាំពីរពាន់លាន។ តើ model តូចមួយ មានតែមួយក្បៀសប្រាំពាន់លាន អាចស្តាប់ និងនិយាយបានដែរឬទេ? ថ្ងៃនេះ យើងបើកមើលខាងក្នុង LFM2-Audio។

**l02** (recap) — ជំពូកទីមួយ យើងរៀនពី Moshi៖ codec បម្លែងសំឡេងទៅជា tokens ពីរ stream សម្រាប់ស្តាប់ និងនិយាយ និង Inner Monologue។ ឥឡូវ យើងមើល model ពីក្រុមហ៊ុនមួយទៀត។

**l03** (name) — ក្នុងកំណត់ត្រាដើមរបស់យើង ឈ្មោះសរសេរថា Liquid Audio LMF2។ ឈ្មោះពិតគឺ LFM2-Audio ពីក្រុមហ៊ុន Liquid AI។ Package ដែលប្រើវា ហៅថា liquid-audio។

**l04** (what) — Model card ហៅវាថា end-to-end audio foundation model ដំបូងរបស់ Liquid AI ដែលរចនាសម្រាប់ latency ទាប និងការសន្ទនាពេលជាក់ស្តែង ដោយមានតែមួយក្បៀសប្រាំពាន់លាន parameters។

**l05** (backbone) — ក្នុងនោះ language model មានមួយក្បៀសពីរពាន់លាន parameters។ វាជា model LFM2 ដែលមាន layers ប្រភេទ convolution និង attention លាយគ្នា ហៅថា hybrid។

**l06** (input) — ផ្លូវចូល៖ សំឡេងចូលតាម audio encoder ឈ្មោះ FastConformer ដែលមានមួយរយដប់ប្រាំលាន parameters យកចេញពី model canary-180m-flash។

**l07** (input) — ចំណុចសំខាន់៖ សំឡេងចូល មិនមែនជា tokens ទេ។ Processor បម្លែងរលកសំឡេង ទៅជា log-mel features ដែលជាលេខបន្ត ហើយ encoder អានវាដោយផ្ទាល់។

**l08** (output) — ផ្លូវចេញ៖ RQ-transformer បង្កើត Mimi tokens ប្រាំបី codebooks ដូចដែលយើងរៀនក្នុង Moshi។ បន្ទាប់មក Mimi decoder ប្តូរ tokens ទៅជាសំឡេង ម្ភៃបួន kHz។

**l09** (numbers) — តារាងក្នុង model card៖ context សាមសិបពីរពាន់ប្រាំពីររយហុកសិបប្រាំបី tokens។ Vocab អត្ថបទ ហុកសិបប្រាំពាន់ប្រាំរយសាមសិបប្រាំមួយ។ Vocab សំឡេង ពីរពាន់សែសិបប្រាំបួន គុណប្រាំបី។ Precision គឺ bfloat16។

**l10** (numbers) — ក្នុង code text token មួយ មានតែលេខមួយ។ ប៉ុន្តែ audio token មួយ ជាជួរលេខប្រាំបី ត្រូវនឹង Mimi codebooks ទាំងប្រាំបី។

**l11** (modes) — LFM2-Audio មានរបៀបបង្កើតពីរ។ ទីមួយ interleaved៖ text និង audio tokens ឆ្លាស់គ្នាតាមលំនាំថេរ ដើម្បីឱ្យសំឡេងដំបូងចេញលឿនបំផុត។ ល្អសម្រាប់ការជជែកផ្ទាល់។

**l12** (modes) — ទីពីរ sequential៖ model សម្រេចចិត្តខ្លួនឯង ថាពេលណាប្តូរពីអត្ថបទ ទៅសំឡេង តាម special tokens។ របៀបនេះល្អសម្រាប់ ASR និង TTS។

**l13** (run) — របៀបដំណើរការ៖ ដំឡើងដោយ pip install liquid-audio។ បន្ទាប់មក វាយ liquid-audio-demo ហើយបើក localhost ប៉ោតប្រាំពីរពាន់ប្រាំបីរយហុកសិប ក្នុង browser។

**l14** (run) — ការងារត្រូវជ្រើសតាម system prompt។ សម្រាប់ ASR សរសេរថា Perform ASR។ សម្រាប់ TTS មានសំឡេងបួន៖ US male, US female, UK male និង UK female។

**l15** (example) — ឧទាហរណ៍ code៖ ChatState ដាក់ system prompt មុន បន្ទាប់មក សំឡេងរបស់ user ហើយបញ្ចប់ដោយ assistant ដែល model បង្កើតចម្លើយ។ ជំហាន text ចេញលេខមួយ ជំហាន audio ចេញលេខប្រាំបី។

**l16** (limits) — ដែនកំណត់ទីមួយ៖ model card សរសេរថា Supported languages: English តែប៉ុណ្ណោះ។ ដូច្នេះ LFM2-Audio មិនទាន់និយាយភាសាខ្មែរទេ។

**l17** (limits) — ដែនកំណត់ទីពីរ៖ card និយាយថា latency ទាប ប៉ុន្តែមិនបោះពុម្ពលេខ latency ច្បាស់លាស់ទេ។ បើយើងចង់ដឹង យើងត្រូវវាស់ខ្លួនឯង។

**l18** (limits) — ដែនកំណត់ទីបី គឺអាជ្ញាប័ណ្ណ៖ LFM Open License v1.0 ហើយផ្នែកខ្លះប្រើ Apache 2.0, CC-BY 4.0 និង MIT។ សូមអានឱ្យច្បាស់ មុនប្រើក្នុងពាណិជ្ជកម្ម។

**l19** (mistakes) — កំហុសទូទៅពីរ។ មួយ គិតថាសំឡេងចូលជា Mimi tokens តាមពិតវាជា features បន្ត។ ពីរ សន្មតថាវានិយាយខ្មែរបាន តាមពិតវាគាំទ្រតែភាសាអង់គ្លេស។

**l20** (recap2) — ចងចាំ៖ មួយក្បៀសប្រាំពាន់លាន parameters។ Encoder ទៅ LFM2 ទៅ Mimi។ របៀប interleaved និង sequential។ ដំឡើងដោយ pip តែមួយ។ ហើយគាំទ្រតែភាសាអង់គ្លេស។

**l21** (quiz) — សំណួរ៖ របៀបណា សម្រាប់ការជជែកដោយសំឡេងផ្ទាល់? A interleaved។ B sequential។ សូមគិតមុនជ្រើសរើស។

**l22** (answer) — ចម្លើយគឺ A interleaved។ វាបញ្ចេញសំឡេងដំបូងលឿនបំផុត ដូច្នេះសមសម្រាប់ការជជែកផ្ទាល់។ ឯ sequential សម្រាប់ ASR និង TTS។

**l23** (next) — មេរៀនបន្ទាប់ យើងប្រៀបធៀប LFM2, LFM2.5 និង LFM3 Audio ថាអ្វីខ្លះប្រសើរឡើង ហើយត្រូវអានលេខ benchmark ដោយស្មោះត្រង់ យ៉ាងដូចម្តេច។
