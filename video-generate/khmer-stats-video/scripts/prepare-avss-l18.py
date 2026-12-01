"""AI Voice and Smart Slides · Lesson 6.2 · Teaching AI to Hear Khmer (Speech Recognition) (LESSON-PLANS.md L18, in order).
Facts: key note PART 2 KHMER §K3, §K2, §K6, §K1.4 (opened sources). Captures: Tha-ASR card (drift to Thai or Lao; FLEURS CER table;
537 of 765 overlap), Qwen3-ASR-0.6B-Khmer card (CER note + table, SELF-REPORTED), Hugging Face Whisper fine-tune blog (training args),
Google Cloud Speech-to-Text v2 supported languages (km-KH chirp). Whisper paper Table 13 (FLEURS Khmer WER 99.7 %, large-v2) and
MMS paper Tables A1/A3 (FLEURS Khmer CER: Whisper large-v2 128.9, MMS with LM 19.7, MMS fine-tuned 10.3) via key note §K3.
Our example (labelled): 30 letters, 4 wrong -> CER 13.3 %, but one "word" without spaces -> WER 100 %.
Do not say: "Qwen3-ASR-Khmer is the best Khmer ASR" as fact."""
import json
from pathlib import Path

slug = 'lesson-6-2-khmer-speech-recognition'
d = Path('src/videos') / slug
title = 'Teaching AI to Hear Khmer'
R = [
 ('title', 0, 'studio-reveal', 'Whisper Knows ~100 Languages. Why Does It Fail on Khmer?', ['Khmer speech recognition'],
  'Whisper ស្គាល់ភាសាជិតមួយរយ។ ប៉ុន្តែហេតុអ្វីវាស្តាប់ភាសាខ្មែរមិនបាន? ថ្ងៃនេះ យើងរៀនបង្រៀន AI ឱ្យស្តាប់ខ្មែរ និងរបៀបវាស់ថាវាល្អប៉ុណ្ណា។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: Little Data, Many Tokens', ['Khmer speech: about 100–750 h', 'Today: speech → Khmer text'],
  'មេរៀនមុន យើងឃើញថា សំឡេងខ្មែរមានតិច ហើយចំណាយ token ច្រើន។ ថ្ងៃនេះ យើងបម្លែងសំឡេងខ្មែរ ទៅជាអក្សរខ្មែរ។'),
 ('whisper', 2, 'b-roll-overlay', 'Step 1 · Whisper Out of the Box', ['Has a "km" token, but FLEURS Khmer WER 99.7 %', 'Can drift to Thai or Lao → force the Khmer token'],
  'ជំហានទីមួយ៖ Whisper មាន token សម្រាប់ខ្មែរ ប៉ុន្តែកំហុសពាក្យលើ FLEURS ខ្មែរ ខ្ពស់ដល់កៅសិបប្រាំបួនភាគរយ។ វាអាចច្រឡំជាភាសាថៃ ឬឡាវ ដូច្នេះត្រូវកំណត់ភាសាខ្មែរ។'),
 ('cer', 2, 'b-roll-overlay', 'Step 2 · Why CER, Not WER', ['Khmer has no spaces between words', 'Count wrong letters, not wrong words'],
  'ជំហានទីពីរ៖ ហេតុអ្វីប្រើ CER មិនមែន WER? ព្រោះភាសាខ្មែរគ្មានដកឃ្លារវាងពាក្យ។ យើងរាប់អក្សរខុស មិនមែនពាក្យខុសទេ។'),
 ('cer', 4, 'zoom-portal', 'Our Example: Same Mistakes, Two Scores', ['30 letters, 4 wrong → CER = 4 ÷ 30 = 13.3 %', 'No spaces = one "word" → WER = 100 %'],
  'ឧទាហរណ៍របស់យើង៖ ប្រយោគមានអក្សរសាមសិប ខុសបួន។ CER ស្មើបួនចែកសាមសិប គឺដប់បីភាគរយ។ ប៉ុន្តែគ្មានដកឃ្លា វារាប់ជាពាក្យតែមួយ ដូច្នេះ WER ស្មើមួយរយភាគរយ។'),
 ('fair', 2, 'checklist-pop', 'Step 3 · A Fair Comparison: FLEURS Khmer CER', ['Whisper large-v2: 128.9', 'MMS with a language model: 19.7', 'MMS fine-tuned on FLEURS: 10.3'],
  'ជំហានទីបី ប្រៀបធៀបដោយយុត្តិធម៌ ប្រើ CER លើ FLEURS ដូចគ្នា៖ Whisper មួយរយម្ភៃប្រាំបី។ MMS ជាមួយ language model ដប់ប្រាំបួន។ MMS ដែល fine-tune រួច ដប់។'),
 ('community', 2, 'b-roll-overlay', 'Step 4 · Community Fine-Tunes: Tha-ASR', ['whisper-small, 36.5 h of Khmer', 'FLEURS Khmer CER 12.57 % (self-reported)'],
  'ជំហានទីបួន៖ សហគមន៍បាន fine-tune model ខ្លះ។ Tha-ASR ប្រើ whisper-small និងសំឡេងខ្មែរ សាមសិបប្រាំមួយម៉ោងកន្លះ ហើយរាយការណ៍ CER ប្រហែលដប់ពីរភាគរយកន្លះ។'),
 ('community', 4, 'b-roll-overlay', 'Qwen3-ASR-0.6B-Khmer: About 700 Hours', ['In-domain CER 1.96 %', 'Out-of-domain CER 7.91 %', 'One card, self-reported'],
  'Model Qwen3-ASR ខ្មែរ ប្រើសំឡេងប្រហែលប្រាំពីររយម៉ោង។ Card របស់វារាយការណ៍ CER មួយក្បៀសប្រាំបួនភាគរយ ក្នុង domain និងប្រាំពីរក្បៀសប្រាំបួនភាគរយ ក្រៅ domain។'),
 ('data', 3, 'checklist-pop', 'Step 5 · The Data Behind Them', ['FLEURS · SLR42 · km-speech-corpus', 'DDD Khmer dataset (largest)'],
  'ជំហានទីប្រាំ ទិន្នន័យនៅពីក្រោយ model ទាំងនេះ គឺ FLEURS, SLR42, km-speech-corpus និង dataset DDD ដែលធំបំផុត។'),
 ('finetune', 2, 'b-roll-overlay', 'Step 6 · How to Fine-Tune Whisper', ['learning rate 1e-5 · batch 16', 'warmup 500 · up to 5000 steps', 'Cheap baseline: MMS Khmer adapter'],
  'ជំហានទីប្រាំមួយ៖ រូបមន្ត Hugging Face សម្រាប់ fine-tune Whisper ប្រើ learning rate មួយ គុណដប់ស្វ័យគុណដកប្រាំ batch ដប់ប្រាំមួយ និងរហូតដល់ប្រាំពាន់ជំហាន។'),
 ('text', 3, 'checklist-pop', 'Step 7 · Clean the Text First', ['Numbers and dates → words', 'Segment words (khmer-nltk or ICU) for word scores'],
  'ជំហានទីប្រាំពីរ៖ សម្អាតអក្សរជាមុន។ បម្លែងលេខ និងកាលបរិច្ឆេទ ទៅជាពាក្យ ហើយកាត់ពាក្យខ្មែរ ដោយ khmer-nltk ឬ ICU ពេលត្រូវការវាស់ជាពាក្យ។'),
 ('cloud', 2, 'b-roll-overlay', 'Step 8 · Cloud Options', ['Google Speech-to-Text: km-KH (chirp)', 'Azure Speech: km-KH speech-to-text'],
  'ជំហានទីប្រាំបី៖ ក៏មានសេវា cloud ផងដែរ។ Google Speech-to-Text គាំទ្រ km-KH ជាមួយ model chirp ហើយ Azure Speech ក៏គាំទ្រ km-KH ដែរ។'),
 ('limits', 5, 'checklist', 'Limitation · Read the Fine Print', ['Community scores are self-reported', '537 of 765 test sentences overlap FLEURS', 'Read speech: real talk scores worse · MMS is non-commercial'],
  'ដែនកំណត់៖ ពិន្ទុសហគមន៍ ជាការរាយការណ៍ខ្លួនឯង។ ប្រយោគតេស្ត ប្រាំរយសាមសិបប្រាំពីរ ក្នុងប្រាំពីររយហុកសិបប្រាំ ជាន់គ្នាជាមួយ FLEURS។ ហើយការនិយាយពិត នឹងពិបាកជាងការអាន។'),
 ('mistakes', 1, 'headline-story-provisional', 'Three Common Mistakes', ['Reporting WER for Khmer', 'Letting Whisper guess the language', 'Comparing CER from different test sets'],
  'កំហុសទូទៅបី។ មួយ ប្រើ WER សម្រាប់ខ្មែរ។ ពីរ ឱ្យ Whisper ទាយភាសាខ្លួនឯង។ បី ប្រៀបធៀប CER ពីសំណុំតេស្តផ្សេងគ្នា ដូចជាវាដូចគ្នា។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['Whisper alone fails on Khmer', 'Measure with CER', 'Fine-tunes: about 2–13 % CER (self-reported)', 'Force Khmer, clean the text'],
  'ចងចាំ៖ Whisper តែឯងមិនបានល្អលើខ្មែរ។ វាស់ដោយ CER។ Model ដែល fine-tune បាន CER ប្រហែលពីរ ទៅដប់បីភាគរយ។ កំណត់ភាសាខ្មែរ ហើយសម្អាតអក្សរ។'),
 ('quiz', 3, 'phone-mockup', 'Why CER Instead of WER for Khmer?', ['A · Khmer has no spaces between words', 'B · CER is a newer metric', 'C · CER is faster to compute'],
  'សំណួរ៖ ហេតុអ្វីវាស់ Khmer ASR ដោយ CER ជំនួស WER? A ខ្មែរគ្មានដកឃ្លារវាងពាក្យ។ B CER ជាវិធីថ្មីជាង។ C CER គណនាលឿនជាង។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'A · No Spaces Between Words', ['WER stays near 100 % even when most letters are right', 'CER counts letters'],
  'ចម្លើយគឺ A។ ខ្មែរគ្មានដកឃ្លារវាងពាក្យ ដូច្នេះ WER នៅជិតមួយរយភាគរយ ទោះបីអក្សរភាគច្រើនត្រឹមត្រូវក៏ដោយ។'),
 ('next', 5, 'headline-story-provisional', 'Next: Giving AI a Khmer Voice', ['Lesson 6.3'],
  'ការស្តាប់ គឺពាក់កណ្តាលប៉ុណ្ណោះ។ មេរៀនបន្ទាប់ AI ត្រូវនិយាយភាសាខ្មែរ ដោយ text-to-speech។'),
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
(d / 'plan.py').write_text(f'# Lesson 6.2 · {title} · generated by scripts/prepare-avss-l18.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
THA, Q3 = 'huggingface.co/Thareah/Tha-ASR · model card (self-reported)', 'huggingface.co/seanghay/Qwen3-ASR-0.6B-Khmer · model card (self-reported)'
IMG = {'l03': ('tha-drift.png', THA), 'l04': ('q3-cer-note.png', Q3), 'l07': ('tha-fleurs-crop.png', THA), 'l08': ('q3-cer.png', Q3),
       'l10': ('hf-whisper-args-crop.png', 'huggingface.co/blog · Fine-Tune Whisper'),
       'l12': ('gcp-km-crop.png', 'cloud.google.com · Speech-to-Text v2 supported languages'), 'l13': ('tha-overlap.png', THA)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit chart, key-point card or checklist (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'our_example': {'letters': 30, 'wrong': 4, 'cer_pct': round(100 * 4 / 30, 1), 'wer_pct': 100},
        'fleurs_khmer_cer': {'Whisper large-v2': 128.9, 'MMS with LM': 19.7, 'MMS fine-tuned on FLEURS': 10.3},
        'whisper_fleurs_khmer_wer_large_v2': 99.7, 'tha_asr': {'hours': 36.5, 'fleurs_cer_v2': 12.57, 'fleurs_cer_v1': 12.74, 'overlap': '537 of 765'},
        'qwen3_asr_khmer': {'hours': 700, 'cer_in_domain': 1.96, 'cer_out_of_domain': 7.91},
        'hf_whisper_recipe': {'lr': 1e-5, 'batch': 16, 'warmup': 500, 'max_steps': 5000}}
assert round(100 * 4 / 30, 1) == 13.3
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
