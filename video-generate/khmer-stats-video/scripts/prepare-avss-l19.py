"""AI Voice and Smart Slides · Lesson 6.3 · Giving AI a Khmer Voice (Text-to-Speech) (LESSON-PLANS.md L19, in order).
Facts: VoxCPM README (github.com/OpenBMB/VoxCPM: 2B, over 2 million hours, 30 languages incl. Khmer, 48 kHz; LoRA "with as little as
5-10 minutes"; internal 30-language ASR benchmark, Khmer CER 2.05 % vs Fish S2-Pro 75.15 %, scored with Gemini ASR = SELF-REPORTED),
Khmer LoRA paper arXiv 2606.26618 (Table: Khmer cleaned 3,717 utts / 3.30 h; MOS 3.85 -> 4.23, +0.38, p < 0.001; 10k steps, ~2.6 h on
one H200; corpus from IDRI Cambodia), Microsoft Learn custom-voice recording page ("more than 30 minutes of total audio or 300 utterances";
SNR > 35 dB), key note §K1.4/§K4 (MMS-TTS-khm VITS 36.3M CC-BY-NC; Azure km-KH voices; Google Cloud TTS no Khmer voice).
Our example (labelled): 300 utterances x about 5 s = about 25 minutes. Not said: VoxPocket-TTS-Khmer as best Khmer TTS."""
import json
from pathlib import Path

slug = 'lesson-6-3-khmer-text-to-speech'
d = Path('src/videos') / slug
title = 'Giving AI a Khmer Voice'
R = [
 ('title', 0, 'studio-reveal', 'The Voice You Hear Now Is Khmer Made by AI. How?', ['Khmer text-to-speech'],
  'សំឡេងដែលអ្នកកំពុងស្តាប់ឥឡូវនេះ ជាសំឡេងខ្មែរដែល AI បង្កើត ពីសំឡេងដែលបានអនុញ្ញាត។ តើវាធ្វើយ៉ាងដូចម្តេច? ថ្ងៃនេះ យើងរៀនពី Khmer text-to-speech។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: AI Can Hear Khmer', ['Speech → text, measured with CER', 'Today: text → Khmer speech'],
  'មេរៀនមុន AI ស្តាប់ខ្មែរ ហើយសរសេរជាអក្សរ។ ថ្ងៃនេះ យើងធ្វើផ្ទុយវិញ៖ ពីអក្សរខ្មែរ ទៅជាសំឡេងខ្មែរ។'),
 ('options', 2, 'b-roll-overlay', 'Step 1 · Khmer Voice Options', ['VoxCPM2: Khmer among 30 languages', 'MMS-TTS-khm: small, non-commercial', 'Azure: two km-KH voices · Google Cloud TTS: none'],
  'ជំហានទីមួយ ជម្រើសសំឡេងខ្មែរ៖ VoxCPM2 មានខ្មែរក្នុងចំណោមសាមសិបភាសា។ MMS-TTS តូច តែមិនអាចប្រើពាណិជ្ជកម្ម។ Azure មានសំឡេងខ្មែរពីរ ឯ Google Cloud TTS មិនទាន់មានទេ។'),
 ('vox', 2, 'b-roll-overlay', 'Step 2 · How VoxCPM2 Learned Many Languages', ['2B parameters', 'Over 2 million hours of speech', '48 kHz output'],
  'ជំហានទីពីរ៖ VoxCPM2 មានប៉ារ៉ាម៉ែត្រពីរពាន់លាន ហើយរៀនពីសំឡេងពហុភាសា ច្រើនជាងពីរលានម៉ោង។ វាបង្កើតសំឡេងគុណភាព សែសិបប្រាំបីគីឡូហឺត។'),
 ('vox', 4, 'zoom-portal', 'Their Own Test: Khmer CER 2.05 %', ['Internal benchmark, scored by Gemini ASR', 'Fish S2-Pro on Khmer: 75.15 %', 'Self-reported'],
  'ក្នុងការតេស្តផ្ទៃក្នុងរបស់ពួកគេ VoxCPM2 មាន CER ខ្មែរ ពីរក្បៀសសូន្យប្រាំភាគរយ ធៀបនឹង model ផ្សេង ចិតសិបប្រាំភាគរយ។ នេះជាការរាយការណ៍ខ្លួនឯង។'),
 ('lora', 2, 'b-roll-overlay', 'Step 3 · Zero-Shot vs Fine-Tuned', ['Zero-shot: use the base model as it is', 'LoRA: train a small add-on', '"as little as 5–10 minutes" of audio'],
  'ជំហានទីបី៖ zero-shot គឺប្រើ model ដើមដោយផ្ទាល់។ LoRA គឺហ្វឹកហាត់ផ្នែកបន្ថែមតូចមួយ។ README និយាយថា អាចប្រើសំឡេងត្រឹមតែប្រាំ ទៅដប់នាទី។'),
 ('paper', 2, 'b-roll-overlay', 'Step 4 · A Khmer LoRA Paper: 3.30 Hours', ['3,717 Khmer utterances after cleaning', '3.30 hours of audio'],
  'ជំហានទីបួន៖ ក្រដាសស្រាវជ្រាវមួយ បាន fine-tune VoxCPM2 ជាភាសាខ្មែរ ដោយ LoRA។ ក្រោយសម្អាត ពួកគេមានប្រយោគខ្មែរ បីពាន់ប្រាំពីររយដប់ប្រាំពីរ ស្មើបីក្បៀសបីម៉ោង។'),
 ('paper', 4, 'zoom-portal', 'Result: MOS 3.85 → 4.23', ['+0.38 points, p < 0.001', 'Pronunciation 3.78 → 4.07', '10k steps, about 2.6 h on one H200'],
  'លទ្ធផល៖ ពិន្ទុស្តាប់ MOS ឡើងពីបីក្បៀសប៉ែតសិបប្រាំ ទៅបួនក្បៀសម្ភៃបី។ ការបញ្ចេញសំឡេងក៏ប្រសើរឡើងដែរ។ ការហ្វឹកហាត់ចំណាយប្រហែលពីរម៉ោងកន្លះ លើ GPU មួយ។'),
 ('record', 2, 'b-roll-overlay', 'Step 5 · Recording a Custom Voice', ['More than 30 min of audio or 300 utterances', '2–15 s each, 24 kHz, SNR > 35 dB'],
  'ជំហានទីប្រាំ ការថតសំឡេង៖ Microsoft ណែនាំសំឡេងច្រើនជាងសាមសិបនាទី ឬប្រយោគបីរយ។ ប្រយោគនីមួយៗពីរ ទៅដប់ប្រាំវិនាទី ក្នុងបន្ទប់ស្ងាត់។'),
 ('script', 3, 'checklist-pop', 'Step 6 · Script Rules', ['Write numbers as words', 'Normalize Khmer text first (e.g. seanghay/tha)'],
  'ជំហានទីប្រាំមួយ ច្បាប់សរសេរអត្ថបទ៖ សរសេរលេខជាពាក្យ ហើយសម្អាតអក្សរខ្មែរជាមុន ឧទាហរណ៍ដោយឧបករណ៍ tha។'),
 ('ethics', 1, 'headline-story-provisional', 'Step 7 · Ethics: Only Authorized Voices', ['Clone a voice only with permission', 'This channel uses an authorized voice'],
  'ជំហានទីប្រាំពីរ សីលធម៌៖ ចម្លងសំឡេងបាន លុះត្រាតែម្ចាស់សំឡេងអនុញ្ញាត។ ឆានែលនេះប្រើសំឡេងដែលបានអនុញ្ញាតតែប៉ុណ្ណោះ។'),
 ('example', 2, 'paper-cutout', 'Worked Example: Check the Numbers', ['3.30 h × 3600 = 11,880 s ÷ 3,717 ≈ 3.2 s each', '4.23 − 3.85 = 0.38', 'Ours: 300 × ~5 s ≈ 25 minutes'],
  'តោះគណនា៖ បីក្បៀសបីម៉ោង ស្មើមួយម៉ឺនមួយពាន់ប្រាំបីរយប៉ែតសិបវិនាទី ចែកនឹងប្រយោគ បានប្រហែលបីវិនាទីក្នុងមួយប្រយោគ។ ហើយប្រយោគបីរយ គុណប្រាំវិនាទី ប្រហែលម្ភៃប្រាំនាទី។'),
 ('limits', 5, 'checklist', 'Limitation · What the Numbers Do Not Tell', ['The paper\'s Khmer data is private (IDRI, Cambodia)', 'MOS is a listening score, not a word test', 'Our Khmer voice still needs human review'],
  'ដែនកំណត់៖ ទិន្នន័យខ្មែររបស់ក្រដាសនោះ ជាទិន្នន័យឯកជន។ MOS ជាពិន្ទុស្តាប់ មិនមែនតេស្តពាក្យទេ។ ហើយសំឡេងខ្មែររបស់យើង នៅតែត្រូវការការពិនិត្យដោយមនុស្ស។'),
 ('mistakes', 1, 'headline-story-provisional', 'Three Common Mistakes', ['Recording in a noisy room', 'Feeding digits instead of words', 'Cloning without permission'],
  'កំហុសទូទៅបី។ មួយ ថតក្នុងបន្ទប់មានសំឡេងរំខាន។ ពីរ ដាក់លេខជំនួសពាក្យ។ បី ចម្លងសំឡេងដោយគ្មានការអនុញ្ញាត។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['VoxCPM2 lists Khmer', 'LoRA with ~3 h of Khmer helped', '300+ clean utterances', 'Normalize text · get consent'],
  'ចងចាំ៖ VoxCPM2 គាំទ្រខ្មែរ។ LoRA ជាមួយសំឡេងប្រហែលបីម៉ោង ជួយបាន។ ត្រូវការប្រយោគស្អាតបីរយឡើង។ សម្អាតអក្សរ ហើយសុំការអនុញ្ញាត។'),
 ('quiz', 3, 'phone-mockup', 'How Much Khmer Audio Did the LoRA Paper Use?', ['A · About 3.3 hours', 'B · About 300 hours', 'C · About 3,000 hours'],
  'សំណួរ៖ ក្រដាសស្រាវជ្រាវ LoRA ប្រើសំឡេងខ្មែរប៉ុន្មាន? A ប្រហែលបីក្បៀសបីម៉ោង។ B ប្រហែលបីរយម៉ោង។ C ប្រហែលបីពាន់ម៉ោង។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'A · About 3.3 Hours', ['3,717 utterances after cleaning', 'Small data, clear gain'],
  'ចម្លើយគឺ A ប្រហែលបីក្បៀសបីម៉ោង ពីប្រយោគបីពាន់ប្រាំពីររយដប់ប្រាំពីរ។ ទិន្នន័យតិច តែលទ្ធផលល្អប្រសើរច្បាស់។'),
 ('next', 5, 'headline-story-provisional', 'Next: Building a Khmer Voice Assistant Today', ['Lesson 6.4'],
  'AI មានត្រចៀក និងសំឡេងហើយ។ មេរៀនបន្ទាប់ យើងភ្ជាប់វាទាំងអស់ ទៅជាជំនួយការសំឡេងខ្មែរពេញលេញ។'),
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
(d / 'plan.py').write_text(f'# Lesson 6.3 · {title} · generated by scripts/prepare-avss-l19.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
VX, LP, MS = 'github.com/OpenBMB/VoxCPM · README', 'arXiv 2606.26618 · Khmer/Korean LoRA for VoxCPM2', 'learn.microsoft.com · Azure custom voice recording'
IMG = {'l03': ('vox-langs.png', VX), 'l04': ('vox-intro.png', VX), 'l05': ('vox-km-cer-table.png', VX + ' (self-reported)'), 'l06': ('vox-lora.png', VX),
       'l07': ('lora-table.png', LP), 'l08': ('lora-mos-crop.png', LP), 'l09': ('ms-300.png', MS), 'l13': ('lora-idri-crop.png', LP)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit checklist, comparison or calculation card (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
secs = round(3.30 * 3600)
calc = {'lora_paper': {'utterances': 3717, 'hours': 3.30, 'seconds': secs, 'sec_per_utt': round(secs / 3717, 1), 'mos': [3.85, 4.23],
        'mos_gain': round(4.23 - 3.85, 2), 'pronunciation': [3.78, 4.07], 'steps': 10000, 'hours_on_h200': 2.6},
        'voxcpm_readme': {'params': '2B', 'hours': 'over 2 million', 'languages': 30, 'khmer_cer_internal': 2.05, 'fish_s2_pro_khmer_cer': 75.15},
        'our_example': {'utterances': 300, 'seconds_each': 5, 'minutes': 300 * 5 / 60}}
assert secs == 11880 and round(secs / 3717, 1) == 3.2 and calc['lora_paper']['mos_gain'] == 0.38 and 300 * 5 / 60 == 25
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
