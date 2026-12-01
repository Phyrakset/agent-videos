"""AI Voice and Smart Slides · Lesson 6.4 · Building a Khmer Voice Assistant Today (LESSON-PLANS.md L20, in order).
Facts: key note PART 2 KHMER §K0, §K1.4, §K3, §K4, §K6 (opened sources). Captures: SeaLLMs-v3-7B-Chat card (languages incl. Khmer),
Azure Speech language support (km-KH speech-to-text: real-time, batch), reused J-Moshi 69,000 h (Lesson 6.1) and VoxCPM2 languages
(Lesson 6.3). KAME Table 2 (cascade Unmute median 2.1 s) from Lesson 1.1. Gemini Live API lists Khmer (key note §K1.4; ai.google.dev
pages do not render for our capture tool - no image). Typhoon2-Audio ~404K synthetic TTS utterances; Speechless ~880K (key note §K6).
Do not say: any latency number for our own Khmer cascade (not measured)."""
import json
from pathlib import Path

slug = 'lesson-6-4-khmer-voice-assistant'
d = Path('src/videos') / slug
title = 'Building a Khmer Voice Assistant Today'
R = [
 ('title', 0, 'studio-reveal', 'No Model Speaks Khmer End to End. Can We Still Build One?', ['Khmer voice assistant'],
  'គ្មាន model ណាមួយនិយាយខ្មែរពីដើមដល់ចប់ទេ។ តើយើងនៅតែអាចបង្កើតជំនួយការសំឡេងខ្មែរ ក្នុងខែនេះបានដែរឬទេ? ចម្លើយគឺ បាទ តាមរយៈ cascade។'),
 ('recap', 5, 'checklist-pop', 'Recap Lesson 1.1: Two Designs', ['Cascade: ASR → LLM → TTS', 'End-to-end: one model'],
  'រំលឹកមេរៀនទីមួយ៖ cascade ភ្ជាប់បីផ្នែក ASR, LLM និង TTS។ ឯ end-to-end ប្រើ model តែមួយ។ សម្រាប់ខ្មែរ ថ្ងៃនេះ យើងប្រើ cascade។'),
 ('ears', 3, 'checklist-pop', 'Step 1 · Ears: Khmer Speech Recognition', ['A Khmer ASR fine-tune or the MMS Khmer adapter', 'Force the Khmer token', 'Measure CER'],
  'ជំហានទីមួយ ត្រចៀក៖ ប្រើ model ASR ខ្មែរដែល fine-tune រួច ឬ MMS adapter ខ្មែរ។ កំណត់ភាសាខ្មែរ ហើយវាស់ដោយ CER ដូចមេរៀនមុន។'),
 ('brain', 2, 'b-roll-overlay', 'Step 2 · Brain: An LLM That Lists Khmer', ['SeaLLMs-v3 · Sailor2 · SEA-LION v4 · Qwen3', 'SeaLLMs-v3: Khmer translation chrF 27.3', 'No card gives a Khmer QA score: test it'],
  'ជំហានទីពីរ ខួរក្បាល៖ ជ្រើស LLM ដែល card របស់វាមានភាសាខ្មែរ ដូចជា SeaLLMs, Sailor2, SEA-LION ឬ Qwen3។ ប៉ុន្តែគ្មាន card ណាផ្តល់ពិន្ទុសំណួរចម្លើយខ្មែរទេ ត្រូវសាកល្បងខ្លួនឯង។'),
 ('voice', 2, 'b-roll-overlay', 'Step 3 · Voice: VoxCPM2 in Khmer', ['Zero-shot first', 'Then LoRA on a few hours of one speaker'],
  'ជំហានទីបី សំឡេង៖ ប្រើ VoxCPM2 ដែលគាំទ្រខ្មែរ។ ចាប់ផ្តើមដោយ zero-shot ហើយបន្ទាប់មក LoRA ជាមួយសំឡេងពីរបីម៉ោង ពីអ្នកនិយាយម្នាក់។'),
 ('glue', 3, 'checklist-pop', 'Step 4 · Text Glue Between the Parts', ['Normalize: numbers → words', 'Segment Khmer words where needed'],
  'ជំហានទីបួន កាវភ្ជាប់អត្ថបទ៖ រវាងផ្នែកនីមួយៗ ត្រូវសម្អាតអក្សរ បម្លែងលេខទៅជាពាក្យ និងកាត់ពាក្យខ្មែរនៅពេលចាំបាច់។'),
 ('example', 2, 'paper-cutout', 'Worked Example: One Question Through the Pipeline', ['Voice in → Khmer text (ASR)', 'Khmer answer (LLM)', 'Khmer voice out (TTS)', 'Timings: to measure in our PoC'],
  'ឧទាហរណ៍៖ សំណួរមួយដើរតាមខ្សែការងារ។ សំឡេងចូល ASR ក្លាយជាអក្សរ។ LLM សរសេរចម្លើយខ្មែរ។ TTS អានចម្លើយ។ ពេលវេលានីមួយៗ យើងនឹងវាស់ក្នុង PoC។'),
 ('latency', 1, 'snap-zoom', 'Step 5 · Be Honest About Delay', ['Each part adds waiting time', 'KAME measured a cascade at a median 2.1 s', 'Our Khmer cascade: not measured yet'],
  'ជំហានទីប្រាំ និយាយត្រង់ពីភាពយឺត៖ ផ្នែកនីមួយៗ បន្ថែមពេលរង់ចាំ។ ក្រដាសស្រាវជ្រាវ KAME វាស់ cascade មួយ បានមធ្យមពីរក្បៀសមួយវិនាទី។ Cascade ខ្មែររបស់យើង មិនទាន់វាស់ទេ។'),
 ('cloud', 2, 'b-roll-overlay', 'Step 6 · The Cloud Shortcut', ['Azure: km-KH speech-to-text and voices', 'Gemini Live API lists Khmer', 'Paid · voice data leaves the device'],
  'ជំហានទីប្រាំមួយ ផ្លូវកាត់ cloud៖ Azure គាំទ្រ km-KH ទាំងស្តាប់ និងនិយាយ ហើយ Gemini Live API ក៏មានខ្មែរដែរ។ ប៉ុន្តែត្រូវបង់ប្រាក់ ហើយសំឡេងត្រូវផ្ញើចេញពីឧបករណ៍។'),
 ('future', 2, 'b-roll-overlay', 'Step 7 · The End-to-End Future Needs Much More Data', ['Japanese J-Moshi: 69,000 h', 'Thai Typhoon2-Audio: ~404K synthetic utterances', 'Vietnamese Speechless: ~880K utterances'],
  'ជំហានទីប្រាំពីរ អនាគត end-to-end៖ ភាសាជប៉ុនប្រើ ហុកសិបប្រាំបួនពាន់ម៉ោង។ ភាសាថៃ និងវៀតណាម ប្រើប្រយោគសំយោគរាប់សែន។ ដូច្នេះ ត្រូវសាង cascade មុន ហើយរក្សាវាជា baseline។'),
 ('limits', 5, 'checklist', 'Limitation · Weak Links in the Chain', ['No Khmer QA benchmark for these LLMs', 'Errors pass from one part to the next', 'Tone of voice is lost in text'],
  'ដែនកំណត់៖ មិនទាន់មាន benchmark សំណួរចម្លើយខ្មែរ សម្រាប់ LLM ទាំងនេះទេ។ កំហុសពីផ្នែកមួយ ហូរទៅផ្នែកបន្ទាប់ ហើយទឹកដមសំឡេងបាត់ពេលប្តូរជាអក្សរ។'),
 ('limits', 4, 'checklist', 'Limitation · Licences and Privacy', ['MMS weights: non-commercial', 'Cloud: cost + voice data off-device'],
  'ដែនកំណត់ទីពីរ៖ licence ខុសគ្នា ដូចជា MMS មិនអាចប្រើពាណិជ្ជកម្ម។ សេវា cloud ត្រូវចំណាយ ហើយសំឡេងអ្នកប្រើចេញទៅក្រៅ។'),
 ('mistakes', 1, 'headline-story-provisional', 'Three Common Mistakes', ['An LLM that does not list Khmer', 'Skipping text normalization', 'Promising "real-time" without measuring'],
  'កំហុសទូទៅបី។ មួយ ជ្រើស LLM ដែលមិនគាំទ្រខ្មែរ។ ពីរ រំលងការសម្អាតអក្សរ។ បី សន្យាថាលឿនភ្លាមៗ ដោយមិនបានវាស់។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['A Khmer cascade works today', 'Pick an LLM that lists Khmer', 'VoxCPM2 for the voice', 'Measure the delay'],
  'ចងចាំ៖ cascade ខ្មែរ អាចធ្វើបានថ្ងៃនេះ។ ជ្រើស LLM ដែលគាំទ្រខ្មែរ។ ប្រើ VoxCPM2 សម្រាប់សំឡេង។ ហើយវាស់ភាពយឺតជានិច្ច។'),
 ('quiz', 3, 'phone-mockup', 'What Can We Build for Khmer Today With Open Parts?', ['A · An end-to-end Khmer speech model', 'B · A cascade ASR → LLM → TTS'],
  'សំណួរ៖ ថ្ងៃនេះ ជាមួយផ្នែកបើកចំហ យើងអាចសាងអ្វីសម្រាប់ខ្មែរ? A model end-to-end ខ្មែរ។ B cascade ASR, LLM និង TTS។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · A Cascade', ['Every part exists for Khmer today', 'End-to-end needs far more data'],
  'ចម្លើយគឺ B cascade។ ផ្នែកនីមួយៗមានសម្រាប់ខ្មែររួចហើយ ឯ end-to-end ត្រូវការទិន្នន័យច្រើនជាងនេះឆ្ងាយណាស់។'),
 ('next', 5, 'headline-story-provisional', 'Next: Khmer Slides That Render Correctly', ['Lesson 6.5'],
  'ជំនួយការនេះ ក៏អាចបង្កើតស្លាយជាភាសាខ្មែរបានដែរ។ មេរៀនបន្ទាប់ យើងមើលថា អ្វីខ្លះអាចខូច ហើយជួសជុលយ៉ាងដូចម្តេច។'),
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
(d / 'plan.py').write_text(f'# Lesson 6.4 · {title} · generated by scripts/prepare-avss-l20.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
IMG = {'l04': ('sea-langs.png', 'huggingface.co/SeaLLMs/SeaLLMs-v3-7B-Chat · model card'),
       'l05': ('vox-langs.png', 'github.com/OpenBMB/VoxCPM · README'),
       'l09': ('az-km-table.png', 'learn.microsoft.com · Azure Speech language support'),
       'l10': ('jmoshi-69k.png', 'arXiv 2506.02979 · J-Moshi')}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Pipeline explained with visual-kit flow, layers or checklist (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'kame_cascade_median_s': 2.1, 'seallms_v3_khmer_chrF': 27.3, 'jmoshi_hours': 69000, 'typhoon2_audio_synthetic_utts': 404000,
        'speechless_utts': 880000, 'our_khmer_cascade_latency': 'not measured (PoC)'}
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
