"""AI Voice and Smart Slides · Lesson 6.6 · Khmer AI: What Works Now and What Cambodia Still Needs (LESSON-PLANS.md L22, last lesson).
Verdict = key note §K9 (dated 2026-11-24) + our re-run tokenizer test (12.66x, 2026-11-25) + our render tests (poc-tests/RESULTS.md).
Facts: §K2 (Common Voice 27.0 Khmer: 0.28 h validated), §K5, §K8 (Silent Egress Table 7: allowlist and redirect detection blocked 100 %).
Evidence images reused with provenance: LFM2-Audio "Supported languages: English", token-split (our test), J-Moshi 69,000 h,
Silent Egress Table 7, our dotted-circle test, our Khmer variants. "What Cambodia needs" = our recommendation (labelled)."""
import json
from pathlib import Path

slug = 'lesson-6-6-khmer-ai-feasibility'
d = Path('src/videos') / slug
title = 'Khmer AI: What Works Now and What Cambodia Still Needs'
R = [
 ('title', 0, 'studio-reveal', 'Khmer Voice AI and Khmer Smart Slides — Yes or No?', ['The Khmer verdict'],
  'សំណួរចុងក្រោយ៖ តើយើងអាចសាងសង់ AI សំឡេងខ្មែរ និងស្លាយឆ្លាតវៃជាភាសាខ្មែរបានដែរឬទេ? ចម្លើយមានទាំងបាទ និងមិនទាន់។'),
 ('recap', 5, 'checklist-pop', 'Chapter 6 in One Breath', ['Data and tokens · ears · voice', 'Assistant · slides'],
  'ជំពូកនេះ យើងរៀនពីទិន្នន័យ និង token ត្រចៀក សំឡេង ជំនួយការ និងស្លាយខ្មែរ។ ថ្ងៃនេះ យើងដាក់វាទាំងអស់ចូលគ្នា។'),
 ('matrix', 2, 'zoom-portal', 'Step 1 · The Verdict Matrix', ['Yes: cascade assistant, Khmer TTS, slides, SSRF-safe pipeline', 'Yes, paid: real-time Khmer in the cloud', 'No: end-to-end Khmer S2S, Khmer on LFM2'],
  'ជំហានទីមួយ តារាងសេចក្តីសន្និដ្ឋាន៖ បាទ គឺជំនួយការ cascade សំឡេងខ្មែរ ស្លាយខ្មែរ និងសុវត្ថិភាព។ បាទ តែបង់ប្រាក់ គឺ cloud។ មិនទាន់ គឺ end-to-end និង LFM2 សម្រាប់ខ្មែរ។'),
 ('nos2s', 2, 'b-roll-overlay', 'Step 2 · Why Not End-to-End Yet', ['No Khmer speech-to-speech base model', 'LFM2-Audio: "Supported languages: English"'],
  'ជំហានទីពីរ ហេតុអ្វីមិនទាន់ end-to-end? ព្រោះមិនទាន់មាន model មូលដ្ឋាន speech-to-speech ខ្មែរ។ ឧទាហរណ៍ LFM2-Audio គាំទ្រតែភាសាអង់គ្លេស។'),
 ('nos2s', 4, 'b-roll-overlay', 'The Data Gap', ['Japanese precedent: 69,000 h', 'Open Khmer speech: about 100–750 h'],
  'ហើយទិន្នន័យខុសគ្នាខ្លាំង៖ ភាសាជប៉ុនប្រើ ហុកសិបប្រាំបួនពាន់ម៉ោង ឯសំឡេងខ្មែរបើកចំហ មានត្រឹមប្រហែលមួយរយ ទៅប្រាំពីររយម៉ោងប៉ុណ្ណោះ។'),
 ('nolfm', 2, 'b-roll-overlay', 'Step 3 · Why Not LFM2 for Khmer', ['English only', 'Our test: 12.7× more tokens for Khmer', 'No published recipe for a new language'],
  'ជំហានទីបី ហេតុអ្វីមិនប្រើ LFM2 សម្រាប់ខ្មែរ? វាគាំទ្រតែអង់គ្លេស ក្នុងការសាកល្បងរបស់យើង ខ្មែរចំណាយ token ច្រើនជាងដប់ពីរដង ហើយគ្មានរូបមន្តសម្រាប់ភាសាថ្មីទេ។'),
 ('works', 3, 'checklist-pop', 'Step 4 · What Works Today', ['Khmer ASR → Khmer-listing LLM → VoxCPM2', 'Cloud: Gemini Live, Azure km-KH', 'Khmer slides: fonts + <a:cs> + ZWSP'],
  'ជំហានទីបួន អ្វីដែលដំណើរការថ្ងៃនេះ៖ cascade ខ្មែរ ASR, LLM និង VoxCPM2។ សេវា cloud ក៏មានដែរ។ ហើយស្លាយខ្មែរ ដំណើរការជាមួយ font, a:cs និង ZWSP។'),
 ('slides', 2, 'b-roll-overlay', 'Khmer Slides: Our Tests Rendered Them Correctly', ['With Khmer fonts installed', 'Validate the character order'],
  'ការសាកល្បងរបស់យើង បង្ហាញស្លាយខ្មែរត្រឹមត្រូវ នៅពេលមាន font ខ្មែរ។ គ្រាន់តែត្រូវពិនិត្យលំដាប់តួអក្សរ ដើម្បីកុំឱ្យមានរង្វង់ចុច។'),
 ('ssrf', 2, 'b-roll-overlay', 'Step 5 · SSRF Is the Same in Khmer', ['Injected text can be written in Khmer', 'English keyword filters do not read Khmer', 'Use network and tool controls (Table 7: 100 % blocked)'],
  'ជំហានទីប្រាំ SSRF ក្នុងភាសាខ្មែរ ដូចគ្នាទាំងស្រុង។ អក្សរលាក់អាចសរសេរជាខ្មែរ ដែលតម្រងពាក្យគន្លឹះអង់គ្លេសមិនស្គាល់។ ដូច្នេះ ប្រើការការពារកម្រិតបណ្តាញ និង tool។'),
 ('needs', 1, 'headline-story-provisional', 'Step 6 · What Cambodia Still Needs', ['Open conversational Khmer speech, many speakers', 'Khmer benchmarks for LLMs', 'Codecs tested on Khmer audio'],
  'ជំហានទីប្រាំមួយ កម្ពុជានៅត្រូវការ៖ សំឡេងសន្ទនាខ្មែរបើកចំហ ពីអ្នកនិយាយច្រើន។ Benchmark ខ្មែរសម្រាប់ LLM។ និងការតេស្ត codec លើសំឡេងខ្មែរ។ នេះជាអនុសាសន៍របស់យើង។'),
 ('help', 3, 'checklist-pop', 'Step 7 · How Anyone Can Help', ['Mozilla Common Voice: record and validate Khmer', 'Only 0.28 h validated so far (CV 27.0)'],
  'ជំហានទីប្រាំពីរ អ្នកណាក៏អាចជួយបាន៖ ថតសំឡេង និងពិនិត្យសំឡេងខ្មែរ នៅ Mozilla Common Voice។ បច្ចុប្បន្ន មានត្រឹមសូន្យក្បៀសម្ភៃប្រាំបីម៉ោង ដែលបានផ្ទៀងផ្ទាត់។'),
 ('change', 3, 'checklist-pop', 'Step 8 · What Would Change the Verdict', ['A Khmer-capable speech-to-speech release', 'A large open Khmer dialogue corpus', 'A codec tested on Khmer'],
  'ជំហានទីប្រាំបី អ្វីដែលអាចផ្លាស់ប្តូរសេចក្តីសន្និដ្ឋាន៖ model speech-to-speech ដែលស្គាល់ខ្មែរ សំណុំសន្ទនាខ្មែរធំបើកចំហ ឬ codec ដែលបានតេស្តលើខ្មែរ។'),
 ('example', 2, 'paper-cutout', 'Our Own Evidence in This Series', ['Tokenizer test: 3.0× to 12.7×', 'Render tests: Khmer shaping OK, dotted circle on bad order', 'Not yet: our full PoC'],
  'ភស្តុតាងផ្ទាល់របស់យើង ក្នុងស៊េរីនេះ៖ តេស្ត tokenizer ពីបី ទៅដប់ពីរដង និងតេស្ត render ដែលបង្ហាញខ្មែរត្រឹមត្រូវ និងរង្វង់ចុចពេលលំដាប់ខុស។ PoC ពេញលេញ នៅមិនទាន់ធ្វើ។'),
 ('limits', 5, 'checklist', 'Limitation · A Dated Verdict', ['Based on sources and small tests, not a full PoC', 'Dated November 2026: the field moves fast', 'We will update it after the PoC'],
  'ដែនកំណត់៖ សេចក្តីសន្និដ្ឋាននេះ ផ្អែកលើប្រភព និងតេស្តតូចៗ មិនមែន PoC ពេញលេញទេ។ វាមានកាលបរិច្ឆេទ ខែវិច្ឆិកា ឆ្នាំពីរពាន់ម្ភៃប្រាំមួយ ហើយយើងនឹងធ្វើបច្ចុប្បន្នភាព។'),
 ('recap2', 5, 'checklist-pop', 'Five Ideas to Remember', ['Cascade now, end-to-end later', 'Data is the bottleneck', 'Slides: fonts + <a:cs> + ZWSP', 'Security does not depend on language', 'Measure, then decide'],
  'ចងចាំ៖ cascade ឥឡូវ end-to-end ពេលក្រោយ។ ទិន្នន័យ ជាឧបសគ្គធំបំផុត។ ស្លាយត្រូវការ font, a:cs និង ZWSP។ សុវត្ថិភាពមិនអាស្រ័យលើភាសា។ ហើយវាស់មុនសម្រេចចិត្ត។'),
 ('quiz', 3, 'phone-mockup', 'The Biggest Gap for Khmer Speech-to-Speech?', ['A · Conversational Khmer speech data', 'B · Khmer fonts', 'C · LibreOffice'],
  'សំណួរចុងក្រោយ៖ ចន្លោះខ្វះខាតធំបំផុត សម្រាប់ speech-to-speech ខ្មែរ ជាអ្វី? A ទិន្នន័យសំឡេងសន្ទនាខ្មែរ។ B font ខ្មែរ។ C LibreOffice។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'A · Conversational Khmer Speech Data', ['69,000 h precedent vs about 100–750 h', 'Fonts and LibreOffice already work'],
  'ចម្លើយគឺ A ទិន្នន័យសំឡេងសន្ទនាខ្មែរ។ Font និង LibreOffice ដំណើរការរួចហើយ ប៉ុន្តែទិន្នន័យនៅខ្វះច្រើនណាស់។'),
 ('next', 5, 'headline-story-provisional', 'End of the Series — Next: Our PoC Results', ['Thank you for learning with us'],
  'នេះជាមេរៀនចុងក្រោយនៃស៊េរី AI Voice and Smart Slides។ អរគុណដែលបានរៀនជាមួយយើង។ វីដេអូបន្ទាប់ យើងនឹងបង្ហាញលទ្ធផល PoC ពិត។'),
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
(d / 'plan.py').write_text(f'# Lesson 6.6 · {title} · generated by scripts/prepare-avss-l22.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
IMG = {'l04': ('lfm2-lang.png', 'huggingface.co/LiquidAI/LFM2-Audio-1.5B · model card'),
       'l05': ('jmoshi-69k.png', 'arXiv 2506.02979 · J-Moshi'),
       'l06': ('token-split.png', 'Our test · tokenizers 0.23.3'),
       'l08': ('poc-khmer-variants.png', 'Our test · LibreOffice 26.8.3 · Windows 11'),
       'l09': ('se-table7.png', 'arXiv 2602.22450 · Silent Egress (Lan et al., eBay) · CC BY 4.0'),
       'l13': ('poc-order.png', 'Our test · PowerPoint 16.0 vs LibreOffice 26.8.3 · Windows 11')}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Verdict and lists explained with a visual-kit matrix, checklist or flow (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'jmoshi_hours': 69000, 'open_khmer_hours': [100, 750], 'lfm2_token_ratio_our_test': 12.66, 'lfm3_token_ratio_our_test': 3.02,
        'common_voice_27_khmer_validated_h': 0.28, 'verdict_date': '2026-11-25 (key note §K9: 2026-11-24)'}
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
