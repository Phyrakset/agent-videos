"""AI Voice and Smart Slides · Lesson 6.1 · Why AI Speaks English Better Than Khmer (LESSON-PLANS.md L17, in order).
Facts: key note PART 2 KHMER §K1, §K2, §K5 (opened sources), captures: LFM2-Audio card "Supported languages: English", Moshi §4.2
("the majority of which contains English speech"), J-Moshi (arXiv 2506.02979: J-CHAT 69,000 h), OpenSLR SLR42 (male speakers).
OUR TEST (re-run 2026-11-25, poc-tests/tokenizer-test, inputs saved): EN vs KM tokens for 5 parallel sentences:
LFM2 44/557 = 12.66x, Whisper 45/422 = 9.38x, Qwen2.5 44/230 = 5.23x, LFM3-Audio 44/133 = 3.02x; 190 Khmer chars = 564 UTF-8 bytes.
Published: Petrov et al. 2023 (NeurIPS, FLORES-200): Khmer 8.88x (cl100k), 15.33x (GPT-2).
Do not say: that Kiri-S2S or any Khmer S2S works well; Gemini consumer app Khmer support."""
import json
from pathlib import Path

slug = 'lesson-6-1-why-ai-english-better-than-khmer'
d = Path('src/videos') / slug
title = 'Why AI Speaks English Better Than Khmer'
R = [
 ('title', 0, 'studio-reveal', 'Ask in English, Then in Khmer — Why Is Khmer Worse?', ['Data + tokens'],
  'សាកសួរជំនួយការសំឡេងជាភាសាអង់គ្លេស ហើយសួរម្តងទៀតជាភាសាខ្មែរ។ ហេតុអ្វីចម្លើយខ្មែរខ្សោយជាង ឬគ្មានតែម្តង? ថ្ងៃនេះ យើងរកមូលហេតុពីរ។'),
 ('recap', 5, 'checklist-pop', 'Chapter 6: AI and the Khmer Language', ['Reason 1: little Khmer speech data', 'Reason 2: Khmer costs more tokens'],
  'ជំពូកទីប្រាំមួយនេះ និយាយពី AI និងភាសាខ្មែរ។ មូលហេតុទីមួយ ទិន្នន័យសំឡេងខ្មែរមានតិច។ មូលហេតុទីពីរ ភាសាខ្មែរចំណាយ token ច្រើនជាង។'),
 ('models', 2, 'b-roll-overlay', 'Step 1 · No Open Speech-to-Speech Model Speaks Khmer', ['LFM2-Audio: "Supported languages: English"', 'LFM3-Audio: 18 languages, none Southeast Asian', 'SeamlessM4T v2: hears Khmer, answers in text'],
  'ជំហានទីមួយ៖ គ្មាន model speech-to-speech បើកចំហណាមួយ និយាយខ្មែរបានទេ។ LFM2-Audio គាំទ្រតែអង់គ្លេស។ LFM3 មានដប់ប្រាំបីភាសា គ្មានភាសាអាស៊ីអាគ្នេយ៍ទេ។'),
 ('english', 2, 'b-roll-overlay', 'Step 2 · Trained Mostly on English', ['Moshi: "the majority of which contains English speech"', 'LFM2 audio: dominated by English'],
  'ជំហានទីពីរ៖ model ទាំងនេះរៀនពីភាសាអង់គ្លេសភាគច្រើន។ ក្រដាសស្រាវជ្រាវ Moshi សរសេរថា សំឡេងភាគច្រើនជាភាសាអង់គ្លេស ហើយ LFM2 ក៏ដូចគ្នា។'),
 ('data', 2, 'b-roll-overlay', 'Step 3 · How Much Khmer Speech Exists?', ['OpenSLR SLR42: about 4 h, male speakers only', 'FLEURS: about 12 h · Common Voice: 0.28 h validated', 'Largest card: 727.94 h, 12 speakers'],
  'ជំហានទីបី៖ ទិន្នន័យសំឡេងខ្មែរមានប៉ុន្មាន? OpenSLR មានប្រហែលបួនម៉ោង តែសំឡេងបុរស។ FLEURS ប្រហែលដប់ពីរម៉ោង។ Common Voice ត្រឹមតែសូន្យក្បៀសម្ភៃប្រាំបីម៉ោង។'),
 ('data', 4, 'zoom-portal', 'Khmer Speech Sets, in Hours', ['Mostly read speech from few speakers', 'Not conversations'],
  'សំណុំធំបំផុត មានប្រាំពីររយម្ភៃប្រាំពីរម៉ោង ពីអ្នកនិយាយដប់ពីរនាក់។ ភាគច្រើនជាការអានអត្ថបទ មិនមែនការសន្ទនាធម្មជាតិទេ។'),
 ('japanese', 2, 'b-roll-overlay', 'Step 4 · What a New Language Took: Japanese', ['J-Moshi: 69,000 h of Japanese dialogue', '69,000 ÷ 727.94 ≈ 95× the largest Khmer set'],
  'ជំហានទីបួន៖ ពេលគេបង្កើត Moshi ជាភាសាជប៉ុន គេប្រើការសន្ទនា ហុកសិបប្រាំបួនពាន់ម៉ោង។ នោះច្រើនជាងសំណុំខ្មែរធំបំផុត ប្រហែលកៅសិបប្រាំដង។'),
 ('token', 3, 'checklist-pop', 'Step 5 · What Is a Token? (Recap)', ['Text is cut into pieces called tokens', 'Each model has a fixed vocabulary', 'More tokens = more work'],
  'ជំហានទីប្រាំ រំលឹក៖ អក្សរត្រូវបានកាត់ជាបំណែកតូចៗ ហៅថា token។ Model នីមួយៗមានវាក្យសព្ទថេរ។ Token កាន់តែច្រើន ការងារកាន់តែច្រើន។'),
 ('test', 4, 'zoom-portal', 'Step 6 · Our Test: Same Meaning, Different Cost', ['LFM2: 44 → 557 tokens (12.7×)', 'Whisper: 9.4× · Qwen2.5: 5.2×', 'LFM3-Audio: 3.0×'],
  'ជំហានទីប្រាំមួយ ការសាកល្បងរបស់យើង៖ ប្រយោគប្រាំ អត្ថន័យដូចគ្នា។ LFM2 ប្រើ token សែសិបបួនសម្រាប់អង់គ្លេស ប៉ុន្តែប្រាំរយហាសិបប្រាំពីរសម្រាប់ខ្មែរ ច្រើនជាងដប់ពីរដង។'),
 ('example', 2, 'paper-cutout', 'One Word, Four Tokenizers', ['ព្រះរាជាណាចក្រកម្ពុជា: 21 letters, 63 bytes', 'LFM2: 63 tokens · LFM3-Audio: 15 tokens'],
  'មើលពាក្យមួយ ព្រះរាជាណាចក្រកម្ពុជា។ វាមានអក្សរម្ភៃមួយ ស្មើហុកសិបបី bytes។ LFM2 កាត់វាជា ហុកសិបបី token ឯ LFM3 ត្រឹមតែដប់ប្រាំ។'),
 ('bytes', 1, 'snap-zoom', 'Step 7 · Why Bytes? One Khmer Letter = 3 Bytes', ['LFM2 was tuned for 7 other languages', 'Khmer falls back to about 1 token per byte', '557 tokens for 564 bytes'],
  'ជំហានទីប្រាំពីរ ហេតុអ្វី? អក្សរខ្មែរមួយ ស្មើបី bytes។ Tokenizer របស់ LFM2 ត្រូវបានរៀបចំសម្រាប់ភាសាប្រាំពីរផ្សេងទៀត ដូច្នេះខ្មែរធ្លាក់មកជិតមួយ token ក្នុងមួយ byte។'),
 ('cost', 2, 'checklist-pop', 'Step 8 · What It Costs', ['The same context holds about 12× less Khmer', 'Training and answers take longer', 'Published: Khmer 8.88× (GPT-3.5/4), 15.33× (GPT-2)'],
  'ជំហានទីប្រាំបី តម្លៃ៖ context ដដែល ផ្ទុកអក្សរខ្មែរបានតិចជាងប្រហែលដប់ពីរដង ហើយការហ្វឹកហាត់ និងចម្លើយយឺតជាង។ ការស្រាវជ្រាវ Petrov ក៏រកឃើញខ្មែរ ប្រាំបីទៅដប់ប្រាំដងដែរ។'),
 ('limits', 5, 'checklist', 'Limitation · A Small Test, and Pages That Disagree', ['5 sentences: a direction, not a benchmark', 'Newer vocabularies help (LFM3: 3.0×)', 'Dataset pages disagree: 727.94 h vs 106.53 h'],
  'ដែនកំណត់៖ ការសាកល្បងរបស់យើងមានតែប្រយោគប្រាំ បង្ហាញទិសដៅ មិនមែន benchmark ទេ។ Tokenizer ថ្មីល្អជាង។ ហើយគេហទំព័រ dataset ខ្លះ ផ្តល់លេខខុសគ្នា ត្រូវប្រាប់ឈ្មោះប្រភព។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['"Multilingual" does not mean Khmer is included', 'Comparing token counts without the same meaning'],
  'កំហុសទូទៅពីរ។ មួយ គិតថាពាក្យ multilingual មានន័យថាមានខ្មែរ។ ពីរ ប្រៀបធៀបចំនួន token ដោយមិនប្រើអត្ថន័យដូចគ្នា។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['No open Khmer speech-to-speech yet', 'Training data is English-heavy', 'Khmer speech: about 100–750 h', 'Khmer costs 3–13× more tokens'],
  'ចងចាំ៖ មិនទាន់មាន model speech-to-speech ខ្មែរបើកចំហ។ ទិន្នន័យភាគច្រើនជាអង់គ្លេស។ សំឡេងខ្មែរមានប្រហែលមួយរយ ទៅប្រាំពីររយម្ភៃប្រាំពីរម៉ោង។ ហើយខ្មែរចំណាយ token ច្រើនជាង។'),
 ('quiz', 3, 'phone-mockup', 'Which Tokenizer Used the MOST Khmer Tokens?', ['A · Qwen2.5', 'B · LFM2', 'C · Whisper'],
  'សំណួរ៖ ក្នុងការសាកល្បងរបស់យើង tokenizer មួយណាប្រើ token ច្រើនបំផុតសម្រាប់ប្រយោគខ្មែរ? A Qwen2.5។ B LFM2។ C Whisper។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · LFM2', ['557 tokens for 5 Khmer sentences', 'About one token per byte'],
  'ចម្លើយគឺ B LFM2។ វាប្រើប្រាំរយហាសិបប្រាំពីរ token សម្រាប់ប្រយោគខ្មែរប្រាំ គឺជិតមួយ token ក្នុងមួយ byte។'),
 ('next', 5, 'headline-story-provisional', 'Next: Teaching AI to Hear Khmer', ['Lesson 6.2'],
  'ដូច្នេះ តើយើងបង្រៀន AI ឱ្យស្តាប់ភាសាខ្មែរយ៉ាងដូចម្តេច? មេរៀនបន្ទាប់ យើងរៀនពី Khmer speech recognition។'),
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
(d / 'plan.py').write_text(f'# Lesson 6.1 · {title} · generated by scripts/prepare-avss-l17.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
IMG = {'l03': ('lfm2-lang.png', 'huggingface.co/LiquidAI/LFM2-Audio-1.5B · model card'),
       'l04': ('moshi-english.png', 'arXiv 2410.00037 · Moshi (Kyutai) §4.2 · CC BY-NC-SA 4.0'),
       'l05': ('slr42.png', 'openslr.org · SLR42 Khmer (Google)'),
       'l07': ('jmoshi-69k.png', 'arXiv 2506.02979 · J-Moshi'),
       'l10': ('token-split.png', 'Our test · tokenizers 0.23.3')}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Numbers shown with a visual-kit bar chart, checklist or flow (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
tok = {'LFM2': (44, 557), 'Whisper large-v3': (45, 422), 'Qwen2.5': (44, 230), 'LFM3-Audio': (44, 133)}
calc = {'tokenizer_test': {k: {'en': e, 'km': k_, 'ratio': round(k_ / e, 2)} for k, (e, k_) in tok.items()},
        'khmer_chars': 190, 'khmer_bytes': 564, 'lfm2_tokens_per_byte': round(557 / 564, 3), 'lfm2_tokens_per_char': round(557 / 190, 2),
        'word': {'text': 'ព្រះរាជាណាចក្រកម្ពុជា', 'chars': 21, 'bytes': 63, 'LFM2': 63, 'Whisper': 46, 'Qwen2.5': 23, 'LFM3-Audio': 15},
        'jmoshi_vs_largest_khmer': round(69000 / 727.94, 1),
        'khmer_hours': {'SLR42': 3.97, 'FLEURS (approx.)': 12, 'km-speech-corpus': 10.41, 'Common Voice validated': 0.28, 'DDD HF card': 727.94},
        'petrov_2023': {'cl100k': 8.88, 'gpt2': 15.33}}
assert round(557 / 44, 2) == 12.66 and round(69000 / 727.94) == 95
(d / 'calculations.json').write_text(json.dumps(calc, ensure_ascii=False, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
