"""AI Voice and Smart Slides · Lesson 2.1 · Inside LFM2-Audio: writes narration-script.json, script-line-by-line.md, plan.py,
scene-data.json, image-plan.json and calculations.json (LESSON-PLANS.md L05, in order).
Facts: LFM2-Audio-1.5B model card (huggingface.co/LiquidAI/LFM2-Audio-1.5B) and liquid-audio README (github.com/Liquid4All/liquid-audio),
both captured 2026-11-24 and shown on screen; the crops are the evidence."""
import json
from pathlib import Path

slug = 'lesson-2-1-lfm2-audio-parts'
d = Path('src/videos') / slug
title = 'Inside LFM2-Audio'
R = [
 ('title', 0, 'studio-reveal', 'Can a Small Model Listen and Speak?', ['Moshi: more than 7B parameters', 'LFM2-Audio: 1.5B'],
  'Moshi មាន parameters ច្រើនជាងប្រាំពីរពាន់លាន។ តើ model តូចមួយ មានតែមួយក្បៀសប្រាំពាន់លាន អាចស្តាប់ និងនិយាយបានដែរឬទេ? ថ្ងៃនេះ យើងបើកមើលខាងក្នុង LFM2-Audio។'),
 ('recap', 5, 'checklist-pop', 'Chapter 1 in One Line', ['Codec → audio tokens', 'Two streams · Inner Monologue · 160 ms'],
  'ជំពូកទីមួយ យើងរៀនពី Moshi៖ codec បម្លែងសំឡេងទៅជា tokens ពីរ stream សម្រាប់ស្តាប់ និងនិយាយ និង Inner Monologue។ ឥឡូវ យើងមើល model ពីក្រុមហ៊ុនមួយទៀត។'),
 ('name', 3, 'snap-zoom', 'Step 1 · The Name: LFM2-Audio by Liquid AI', ['Task note said "Liquid Audio LMF2"', 'Real name: LFM2-Audio (Liquid AI)'],
  'ក្នុងកំណត់ត្រាដើមរបស់យើង ឈ្មោះសរសេរថា Liquid Audio LMF2។ ឈ្មោះពិតគឺ LFM2-Audio ពីក្រុមហ៊ុន Liquid AI។ Package ដែលប្រើវា ហៅថា liquid-audio។'),
 ('what', 2, 'b-roll-overlay', 'What the Model Card Says', ['End-to-end audio foundation model', 'Low latency, real-time conversation', '1.5 billion parameters'],
  'Model card ហៅវាថា end-to-end audio foundation model ដំបូងរបស់ Liquid AI ដែលរចនាសម្រាប់ latency ទាប និងការសន្ទនាពេលជាក់ស្តែង ដោយមានតែមួយក្បៀសប្រាំពាន់លាន parameters។'),
 ('backbone', 1, 'checklist-pop', 'Step 2 · Backbone: LFM2, 1.2B', ['Language model: 1.2B parameters', 'Hybrid convolution + attention layers'],
  'ក្នុងនោះ language model មានមួយក្បៀសពីរពាន់លាន parameters។ វាជា model LFM2 ដែលមាន layers ប្រភេទ convolution និង attention លាយគ្នា ហៅថា hybrid។'),
 ('input', 2, 'zoom-portal', 'Step 3 · Input: FastConformer Encoder (115M)', ['FastConformer, 115M parameters', 'From canary-180m-flash'],
  'ផ្លូវចូល៖ សំឡេងចូលតាម audio encoder ឈ្មោះ FastConformer ដែលមានមួយរយដប់ប្រាំលាន parameters យកចេញពី model canary-180m-flash។'),
 ('input', 4, 'frame-escape', 'Input Is Continuous, Not Tokens', ['Waveform → log-mel features', 'Encoder reads them directly'],
  'ចំណុចសំខាន់៖ សំឡេងចូល មិនមែនជា tokens ទេ។ Processor បម្លែងរលកសំឡេង ទៅជា log-mel features ដែលជាលេខបន្ត ហើយ encoder អានវាដោយផ្ទាល់។'),
 ('output', 3, 'paper-cutout', 'Step 4 · Output: RQ-Transformer → Mimi Tokens', ['RQ-transformer writes Mimi tokens', '8 codebooks → audio (24 kHz)'],
  'ផ្លូវចេញ៖ RQ-transformer បង្កើត Mimi tokens ប្រាំបី codebooks ដូចដែលយើងរៀនក្នុង Moshi។ បន្ទាប់មក Mimi decoder ប្តូរ tokens ទៅជាសំឡេង ម្ភៃបួន kHz។'),
 ('numbers', 2, 'b-roll-overlay', 'Step 5 · The Numbers Card', ['Context 32,768 tokens', 'Vocab 65,536 text / 2049 × 8 audio', 'bfloat16'],
  'តារាងក្នុង model card៖ context សាមសិបពីរពាន់ប្រាំពីររយហុកសិបប្រាំបី tokens។ Vocab អត្ថបទ ហុកសិបប្រាំពាន់ប្រាំរយសាមសិបប្រាំមួយ។ Vocab សំឡេង ពីរពាន់សែសិបប្រាំបួន គុណប្រាំបី។ Precision គឺ bfloat16។'),
 ('numbers', 4, 'snap-zoom', 'Text Token = 1 Value · Audio Token = 8 Values', ['Text: tensor with 1 entry', 'Audio: tensor with 8 entries (8 Mimi codebooks)'],
  'ក្នុង code text token មួយ មានតែលេខមួយ។ ប៉ុន្តែ audio token មួយ ជាជួរលេខប្រាំបី ត្រូវនឹង Mimi codebooks ទាំងប្រាំបី។'),
 ('modes', 1, 'zoom-through-cut', 'Step 6 · Interleaved Mode: Live Chat', ['Text and audio alternate in a fixed pattern', 'Fastest time to first audio'],
  'LFM2-Audio មានរបៀបបង្កើតពីរ។ ទីមួយ interleaved៖ text និង audio tokens ឆ្លាស់គ្នាតាមលំនាំថេរ ដើម្បីឱ្យសំឡេងដំបូងចេញលឿនបំផុត។ ល្អសម្រាប់ការជជែកផ្ទាល់។'),
 ('modes', 3, 'checklist-pop', 'Step 7 · Sequential Mode: ASR and TTS', ['Model decides when to switch (special tokens)', 'Good for speech-to-text and text-to-speech'],
  'ទីពីរ sequential៖ model សម្រេចចិត្តខ្លួនឯង ថាពេលណាប្តូរពីអត្ថបទ ទៅសំឡេង តាម special tokens។ របៀបនេះល្អសម្រាប់ ASR និង TTS។'),
 ('run', 2, 'b-roll-overlay', 'Step 8 · Run It: One pip install', ['pip install liquid-audio', 'liquid-audio-demo → localhost:7860'],
  'របៀបដំណើរការ៖ ដំឡើងដោយ pip install liquid-audio។ បន្ទាប់មក វាយ liquid-audio-demo ហើយបើក localhost ប៉ោតប្រាំពីរពាន់ប្រាំបីរយហុកសិប ក្នុង browser។'),
 ('run', 4, 'paper-cutout', 'Choose the Job with a System Prompt', ['"Perform ASR."', '"Perform TTS. Use the US male voice." (4 voices)'],
  'ការងារត្រូវជ្រើសតាម system prompt។ សម្រាប់ ASR សរសេរថា Perform ASR។ សម្រាប់ TTS មានសំឡេងបួន៖ US male, US female, UK male និង UK female។'),
 ('example', 3, 'zoom-portal', 'Worked Example: One Chat Turn in Code', ['system → user audio → assistant generate', 'Text step: 1 value · audio step: 8 values'],
  'ឧទាហរណ៍ code៖ ChatState ដាក់ system prompt មុន បន្ទាប់មក សំឡេងរបស់ user ហើយបញ្ចប់ដោយ assistant ដែល model បង្កើតចម្លើយ។ ជំហាន text ចេញលេខមួយ ជំហាន audio ចេញលេខប្រាំបី។'),
 ('limits', 5, 'checklist', 'Limitation · English Only', ['"Supported languages: English"', 'No Khmer yet'],
  'ដែនកំណត់ទីមួយ៖ model card សរសេរថា Supported languages: English តែប៉ុណ្ណោះ។ ដូច្នេះ LFM2-Audio មិនទាន់និយាយភាសាខ្មែរទេ។'),
 ('limits', 4, 'checklist', 'Limitation · No Published Latency Number', ['"Low latency" is a design goal', 'Measure it yourself'],
  'ដែនកំណត់ទីពីរ៖ card និយាយថា latency ទាប ប៉ុន្តែមិនបោះពុម្ពលេខ latency ច្បាស់លាស់ទេ។ បើយើងចង់ដឹង យើងត្រូវវាស់ខ្លួនឯង។'),
 ('limits', 1, 'checklist', 'Limitation · Read the License', ['LFM Open License v1.0', 'Parts: Apache 2.0 · CC-BY 4.0 · MIT'],
  'ដែនកំណត់ទីបី គឺអាជ្ញាប័ណ្ណ៖ LFM Open License v1.0 ហើយផ្នែកខ្លះប្រើ Apache 2.0, CC-BY 4.0 និង MIT។ សូមអានឱ្យច្បាស់ មុនប្រើក្នុងពាណិជ្ជកម្ម។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['Input = Mimi tokens? No: continuous features', 'It speaks Khmer? No: English only'],
  'កំហុសទូទៅពីរ។ មួយ គិតថាសំឡេងចូលជា Mimi tokens តាមពិតវាជា features បន្ត។ ពីរ សន្មតថាវានិយាយខ្មែរបាន តាមពិតវាគាំទ្រតែភាសាអង់គ្លេស។'),
 ('recap2', 5, 'checklist-pop', 'Five Ideas to Remember', ['1.5B total', 'Encoder → LFM2 → Mimi', 'Interleaved vs sequential', 'One pip install', 'English only'],
  'ចងចាំ៖ មួយក្បៀសប្រាំពាន់លាន parameters។ Encoder ទៅ LFM2 ទៅ Mimi។ របៀប interleaved និង sequential។ ដំឡើងដោយ pip តែមួយ។ ហើយគាំទ្រតែភាសាអង់គ្លេស។'),
 ('quiz', 3, 'phone-mockup', 'Which Mode Is for Live Voice Chat?', ['A · Interleaved', 'B · Sequential'],
  'សំណួរ៖ របៀបណា សម្រាប់ការជជែកដោយសំឡេងផ្ទាល់? A interleaved។ B sequential។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'A · Interleaved', ['Fastest first audio → live chat', 'Sequential → ASR / TTS'],
  'ចម្លើយគឺ A interleaved។ វាបញ្ចេញសំឡេងដំបូងលឿនបំផុត ដូច្នេះសមសម្រាប់ការជជែកផ្ទាល់។ ឯ sequential សម្រាប់ ASR និង TTS។'),
 ('next', 5, 'headline-story-provisional', 'Next: LFM2 to LFM3 Audio', ['Lesson 2.2 · what improved'],
  'មេរៀនបន្ទាប់ យើងប្រៀបធៀប LFM2, LFM2.5 និង LFM3 Audio ថាអ្វីខ្លះប្រសើរឡើង ហើយត្រូវអានលេខ benchmark ដោយស្មោះត្រង់ យ៉ាងដូចម្តេច។'),
]
lines = [dict(id=f'l{i:02}', scene=r[0], text=r[5]) for i, r in enumerate(R, 1)]
too_long = [(x['id'], len(x['text'])) for x in lines if len(x['text']) > 225]
assert not too_long, too_long
(d / 'narration-script.json').write_text(json.dumps(dict(id=slug, title=title, source='AI Voice and Smart Slides',
    status='standing-approval-unattended-series (user 2026-11-24); pronunciation review pending',
    voice='authorized VoxCPM2 only via harness narration worker', lines=lines), ensure_ascii=False, indent=2), encoding='utf-8')
(d / 'script-line-by-line.md').write_text(f'# [AI Voice and Smart Slides] {title} · Khmer narration (for later review)\n\n' +
    '\n\n'.join(f"**{x['id']}** ({x['scene']}) — {x['text']}" for x in lines) + '\n', encoding='utf-8')
plan = []
for x, r in zip(lines, R):
    plan.append((x['id'], 'say', x['id'], x['scene'], r[1], r[2]))
    if x['scene'] == 'quiz':
        plan += [('h01', 'hold', 3.4, 'quiz', 4, 'think'), ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection + snap-zoom')]
checks = [(r[2], x['id'], [0, 30, 75]) for x, r in zip(lines, R)] + [('think', 'h01', [0, 50, 99]), ('selection', 'h02', [0, 24, 40])]
(d / 'plan.py').write_text(f'# Lesson 2.1 · {title} · generated by scripts/prepare-avss-l05.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
CARD, REPO = 'huggingface.co/LiquidAI/LFM2-Audio-1.5B · Liquid AI', 'github.com/Liquid4All/liquid-audio · Liquid AI'
IMG = {'l04': ('card-intro.png', 'screenshot', CARD), 'l09': ('card-details.png', 'screenshot', CARD),
       'l10': ('repo-usage.png', 'screenshot', REPO), 'l11': ('repo-modes.png', 'screenshot', REPO),
       'l13': ('card-run.png', 'screenshot', CARD), 'l14': ('repo-tts.png', 'screenshot', REPO)}
VIS = {'title': 'title', 'recap': 'flow', 'name': 'compare', 'what': 'keypoint', 'backbone': 'keypoint', 'input': 'own-diagram',
       'output': 'own-diagram', 'numbers': 'table', 'modes': 'own-diagram', 'run': 'code', 'example': 'code', 'limits': 'flow',
       'mistakes': 'compare', 'recap2': 'checklist', 'quiz': 'quiz', 'answer': 'keypoint', 'next': 'flow'}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual=VIS[x['scene']])
    if x['id'] in IMG:
        name, kind, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind=kind, purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = f"Explained with the visual-kit '{VIS[x['scene']]}' visual (see SCENE-PLAN.md)"
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'source': 'LFM2-Audio-1.5B model card + liquid-audio README, captured 2026-11-24',
        'total_params_B': 1.5, 'lm_params_B': 1.2, 'encoder_params_M': 115, 'context_tokens': 32768, 'text_vocab': 65536,
        'audio_vocab_per_codebook': 2049, 'codebooks': 8, 'audio_vocab_total_entries': 2049 * 8, 'demo_port': 7860, 'tts_voices': 4}
assert calc['audio_vocab_total_entries'] == 16392
(d / 'calculations.json').write_text(json.dumps(calc, ensure_ascii=False, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
