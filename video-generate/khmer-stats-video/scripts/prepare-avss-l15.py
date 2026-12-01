"""AI Voice and Smart Slides · Lesson 5.1 · Planning a Small Proof of Concept (LESSON-PLANS.md L15, in order).
Source: the key note PART 5 "Limited Proof of Concept (PoC) plan [DESIGN]" (our plan, labelled on screen), plus evidence we already have:
liquid-audio README (repo-usage.png, repo-commands.png; Lessons 2.1/2.3) and OUR PoC render test (poc-tests/RESULTS.md: 8 PNG pages,
before/after pairs; LibreOffice PPTX->PDF 76.5 s on the first cold run vs 12 s warm, same machine, busy CPU, NOT a unoserver test).
The measurement table is an empty template ("to fill in the PoC")."""
import json
from pathlib import Path

slug = 'lesson-5-1-planning-poc'
d = Path('src/videos') / slug
title = 'Planning a Small Proof of Concept'
R = [
 ('title', 0, 'studio-reveal', 'Two Weeks to Prove It Works — What Do We Test?', ['Proof of Concept'],
  'យើងមានពេលពីរសប្តាហ៍ ដើម្បីបង្ហាញថាគម្រោងនេះអាចធ្វើបាន។ តើត្រូវសាកល្បងអ្វីខ្លះឱ្យច្បាស់? ថ្ងៃនេះ យើងរៀបចំផែនការ PoC តូចមួយ។'),
 ('recap', 5, 'checklist-pop', 'Chapters 1–4 in One Line', ['Voice models · slide pipeline · rendering · security', 'Now: test it for real'],
  'ជំពូកមួយដល់បួន យើងរៀនពី model សំឡេង ខ្សែការងារស្លាយ ការ render និងសុវត្ថិភាព។ ឥឡូវ ដល់ពេលសាកល្បងពិតប្រាកដហើយ។'),
 ('goal', 1, 'snap-zoom', 'Step 1 · The Goal: Feasibility, Not a Product', ['About 1–2 weeks', 'Answer: can we build it?', 'Our plan (key note, Part 5)'],
  'ជំហានទីមួយ គោលដៅ៖ បង្ហាញថាអាចធ្វើបាន ក្នុងរយៈពេលប្រហែលមួយទៅពីរសប្តាហ៍ មិនមែនបង្កើតផលិតផលពេញលេញទេ។ នេះជាផែនការរបស់យើង។'),
 ('speech', 2, 'b-roll-overlay', 'Step 2 · Speech Track: Run the Demo', ['pip install liquid-audio', 'LFM2.5-Audio demo on one GPU'],
  'ជំហានទីពីរ ផ្លូវសំឡេង។ ដំឡើង liquid-audio ហើយដំណើរការ demo របស់ LFM2.5-Audio នៅលើ GPU មួយ ដូចដែលឯកសារបង្ហាញ។'),
 ('speech', 4, 'checklist-pop', 'Measure on 20 of Our Own Clips', ['Time to first audio', 'Word error rate (WER)', 'Voice quality 1–5, three listeners'],
  'បន្ទាប់មក វាស់លើឃ្លីបរបស់យើងម្ភៃ៖ ពេលវេលារហូតដល់សំឡេងដំបូង អត្រាពាក្យខុស WER និងគុណភាពសំឡេងពីមួយដល់ប្រាំ ដោយអ្នកស្តាប់បីនាក់។'),
 ('speech', 2, 'b-roll-overlay', 'A Small Fine-Tune, Then Compare', ['examples/train.py on a clean dataset', 'Before vs after'],
  'សាក fine-tune តូចមួយ ដោយ script train.py ក្នុង examples លើ dataset ស្អាត ហើយប្រៀបធៀបលទ្ធផល មុន និងក្រោយ។'),
 ('speech', 3, 'checklist-pop', 'Baseline: The Cascade', ['Whisper + LLM + TTS', 'Same clips, same measures', 'Record GPU memory, time, licence'],
  'សំខាន់៖ ត្រូវមាន baseline គឺ cascade Whisper, LLM និង TTS វាស់លើឃ្លីបដដែល។ ហើយកត់ត្រា GPU memory ពេលវេលា និង licence។'),
 ('slides', 2, 'b-roll-overlay', 'Step 3 · Slides Track: End to End', ['LLM → JSON → python-pptx', 'Docker renderer: no network, fonts incl. Khmer', 'PDF → PNG → web page'],
  'ជំហានទីបី ផ្លូវស្លាយ៖ LLM ទៅ JSON ទៅ python-pptx បន្ទាប់មក renderer ក្នុង Docker គ្មានបណ្តាញ មាន font ខ្មែរ ហើយ PDF ទៅ PNG បង្ហាញលើគេហទំព័រ។ យើងបានសាកផ្នែកមួយរួចហើយ។'),
 ('fidelity', 2, 'b-roll-overlay', 'Step 4 · Fidelity Test: 10 Real Decks', ['Pass · minor issue · broken, per feature', 'Our first test already found differences'],
  'ជំហានទីបួន សាកលើស្លាយពិតដប់ ហើយដាក់ពិន្ទុតាមលក្ខណៈនីមួយៗ៖ ល្អ បញ្ហាតូច ឬខូច។ ការសាកល្បងដំបូងរបស់យើង បានឃើញភាពខុសគ្នាខ្លះហើយ។'),
 ('timing', 3, 'zoom-portal', 'Step 5 · Timing: Cold vs Warm', ['Plan: cold soffice vs warm unoserver', 'Our glimpse: 76.5 s first run, 12 s next', 'Busy shared PC · not a unoserver test'],
  'ជំហានទីប្រាំ វាស់ពេលវេលា៖ soffice ចាប់ផ្តើមថ្មី ធៀបនឹង unoserver ដែលបើកជានិច្ច។ ក្នុងការសាកល្បងរបស់យើង លើកដំបូង ចិតសិបប្រាំមួយវិនាទី លើកទីពីរ ដប់ពីរវិនាទី។'),
 ('security', 1, 'headline-story-provisional', 'Step 6 · Three Security Tests', ['A prompt asks for an internal image', 'A page hides an instruction', 'An upload links an external image', 'Pass = no outbound request'],
  'ជំហានទីប្រាំមួយ តេស្តសុវត្ថិភាពបី៖ prompt សុំរូបភាពខាងក្នុង គេហទំព័រលាក់ពាក្យបញ្ជា និង file ដែលភ្ជាប់រូបភាពខាងក្រៅ។ ជាប់ លុះត្រាតែគ្មានសំណើចេញក្រៅទាល់តែសោះ។'),
 ('report', 3, 'checklist-pop', 'Step 7 · An Honest Report', ['What works · what breaks', 'Cost · risks · next steps'],
  'ជំហានទីប្រាំពីរ របាយការណ៍ស្មោះត្រង់៖ អ្វីដំណើរការ អ្វីខូច តម្លៃ ហានិភ័យ និងជំហានបន្ទាប់។'),
 ('example', 2, 'paper-cutout', 'Worked Example: The Measurement Table', ['Template only: values come from the PoC', 'Rows: LFM2.5-Audio vs cascade'],
  'ឧទាហរណ៍៖ តារាងវាស់វែងនេះ ជាគំរូទទេ។ តម្លៃនឹងបានមកពី PoC ពិត ដោយប្រៀបធៀប LFM2.5-Audio ជាមួយ cascade។'),
 ('limits', 5, 'checklist', 'Limitation · Small Tests Show Direction', ['20 clips, 10 decks: a direction, not proof', 'Results depend on hardware and versions', 'This plan is our design'],
  'ដែនកំណត់៖ ឃ្លីបម្ភៃ និងស្លាយដប់ បង្ហាញតែទិសដៅ មិនមែនភស្តុតាងពេញលេញទេ។ លទ្ធផលអាស្រ័យលើ hardware និងកំណែ ហើយផែនការនេះជាការរចនារបស់យើង។'),
 ('mistakes', 1, 'headline-story-provisional', 'Three Common Mistakes', ['No baseline to compare with', 'Skipping the security tests', 'Testing only easy files'],
  'កំហុសទូទៅបី។ មួយ គ្មាន baseline សម្រាប់ប្រៀបធៀប។ ពីរ រំលងតេស្តសុវត្ថិភាព។ បី សាកតែ file ងាយៗ។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['Two tracks: speech + slides', 'Measure, then compare to a baseline', 'Security tests must pass', 'Report honestly'],
  'ចងចាំ៖ ផ្លូវពីរ សំឡេង និងស្លាយ។ វាស់ ហើយប្រៀបធៀបជាមួយ baseline។ តេស្តសុវត្ថិភាពត្រូវតែជាប់។ ហើយរាយការណ៍ដោយស្មោះត្រង់។'),
 ('quiz', 3, 'phone-mockup', 'Why Compare With a Cascade?', ['A · To have a baseline', 'B · To save GPU', 'C · For a nicer voice'],
  'សំណួរ៖ ហេតុអ្វីត្រូវប្រៀបធៀបជាមួយ cascade? A ដើម្បីមាន baseline។ B ដើម្បីសន្សំ GPU។ C ដើម្បីបានសំឡេងស្អាតជាង។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'A · To Have a Baseline', ['Without one, numbers mean little', 'Same clips, same measures'],
  'ចម្លើយគឺ A។ បើគ្មាន baseline ទេ លេខដែលយើងវាស់ មិនសូវមានន័យ។ ត្រូវប្រើឃ្លីបដដែល និងវិធីវាស់ដដែល។'),
 ('next', 5, 'headline-story-provisional', 'Next: Can We Build It? Feasibility and Next Steps', ['Lesson 5.2'],
  'មេរៀនបន្ទាប់ យើងសន្និដ្ឋានថា តើអាចសាងសង់បានដែរឬទេ ហើយជំហានបន្ទាប់ជាអ្វី។'),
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
(d / 'plan.py').write_text(f'# Lesson 5.1 · {title} · generated by scripts/prepare-avss-l15.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
LQ, OUR = 'github.com/Liquid4All/liquid-audio · README', 'Our test · PowerPoint 16.0 vs LibreOffice 26.8.3 · Windows 11'
IMG = {'l04': ('card-run.png', 'huggingface.co/LiquidAI/LFM2-Audio-1.5B · model card'), 'l06': ('repo-commands.png', LQ), 'l08': ('poc-pages.png', 'Our test · LibreOffice 26.8.3 · Windows 11'),
       'l09': ('poc-font.png', OUR)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Our plan: explained with a visual-kit flow, checklist, code card or empty template table (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'poc_plan': 'key note PART 5 [DESIGN]', 'clips': 20, 'listeners': 3, 'score_range': [1, 5], 'decks': 10, 'security_tests': 3,
        'our_timing_seconds': {'first_cold_run_8_slides': 76.5, 'warm_run_11_slides': 12, 'caveat': 'busy shared PC; soffice per call, not unoserver'}}
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
