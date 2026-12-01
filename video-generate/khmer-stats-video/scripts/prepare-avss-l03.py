"""AI Voice and Smart Slides · Lesson 1.3 · How Moshi Learned to Talk: writes narration-script.json, script-line-by-line.md,
plan.py, scene-data.json, image-plan.json and calculations.json from one table (LESSON-PLANS.md L03, in order).
Facts: Moshi paper arXiv 2410.00037v2 §1, §4.1-4.4, Table 1, Table 19 (re-checked 2026-11-24, see RESEARCH-BRIEFS.md L03).
Left out on purpose (not verified verbatim): augmentation details, "Fisher teaches interruptions", per-stage hours of stage 2."""
import json
from pathlib import Path

slug = 'lesson-1-3-moshi-training-stages'
d = Path('src/videos') / slug
title = 'How Moshi Learned to Talk'
# (scene, pose, effect, heading, points, Khmer narration)
R = [
 ('title', 0, 'studio-reveal', 'How Did a Model Learn to Talk?', ['Millions of hours of conversation?', 'Impossible to record'],
  'យើងមិនអាចថតការសន្ទនារាប់លានម៉ោង សម្រាប់បង្ហាត់ model បានទេ។ ដូច្នេះ តើ Kyutai បង្រៀន Moshi ឱ្យចេះនិយាយដោយរបៀបណា?'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: Mimi Makes Audio Tokens', ['1 frame = 80 ms → 8 tokens', 'Today: how Moshi learns to use them'],
  'មេរៀនមុន Mimi បម្លែងសំឡេង frame ប៉ែតសិប ms មួយ ទៅជា tokens ប្រាំបី។ ថ្ងៃនេះ យើងមើលថា Moshi រៀនប្រើ tokens ទាំងនោះ ដើម្បីស្តាប់ និងនិយាយ។'),
 ('helium', 2, 'b-roll-overlay', 'Step 1 · Start from a Text LLM: Helium', ['Helium: 7B parameters', '2.1 trillion tokens of public English text'],
  'Moshi មិនចាប់ផ្តើមពីសូន្យទេ។ វាចាប់ផ្តើមពី text LLM ឈ្មោះ Helium ដែលមាន parameters ប្រាំពីរពាន់លាន ហើយរៀនពីអត្ថបទអង់គ្លេសសាធារណៈ ពីរក្បៀសមួយ trillion tokens។'),
 ('helium', 4, 'growth-curve', 'Helium Data: 12.5 % Curated, 87.5 % Web', ['12.5 % curated sources', '87.5 % filtered CommonCrawl'],
  'ទិន្នន័យរបស់ Helium ដប់ពីរក្បៀសប្រាំភាគរយ មកពីប្រភពដែលបានជ្រើសរើស ហើយប៉ែតសិបប្រាំពីរក្បៀសប្រាំភាគរយ មកពី CommonCrawl ដែលបានច្រោះរួច។ ដូច្នេះ Moshi មានចំណេះដឹងពីអត្ថបទ មុនពេលស្តាប់សំឡេង។'),
 ('stage1', 1, 'paper-cutout', 'Stage 1 · Audio Pre-training: 7 Million Hours', ['7,000,000 h of audio, mostly English', 'No labels; transcripts by Whisper large-v3'],
  'ដំណាក់កាលទីមួយ គឺ audio pre-training។ Moshi ស្តាប់សំឡេង ប្រាំពីរលានម៉ោង ដែលភាគច្រើនជាភាសាអង់គ្លេស។ សំឡេងនេះគ្មានស្លាកទេ ដូច្នេះអត្ថបទត្រូវបានសរសេរដោយ Whisper large-v3។'),
 ('stage1', 4, 'snap-zoom', 'Half of the Steps: Text Only', ['50 % of batches = text only', 'So Helium\'s knowledge is not forgotten'],
  'ចំណុចសំខាន់មួយ៖ ពាក់កណ្តាលនៃពេលបង្ហាត់ Moshi រៀនតែអត្ថបទប៉ុណ្ណោះ។ ហេតុផលគឺ កុំឱ្យវាភ្លេចចំណេះដឹង ដែល Helium បានរៀនពីអត្ថបទ។'),
 ('stage2', 2, 'zoom-portal', 'Stage 2 · Post-training: Two Speakers', ['PyAnnote diarization: who speaks when', 'Two streams: Moshi + user'],
  'ដំណាក់កាលទីពីរ គឺ post-training។ ឧបករណ៍ PyAnnote ធ្វើ diarization គឺរកថា អ្នកណានិយាយពេលណា។ បន្ទាប់មក សំឡេងត្រូវបានបំបែកជាពីរ stream គឺ stream របស់ Moshi និង stream របស់អ្នកប្រើ។'),
 ('stage2', 3, 'frame-escape', 'Why Two Streams?', ['Listen and speak at the same time', 'Full-duplex conversation'],
  'ហេតុអ្វីត្រូវការពីរ stream? ព្រោះក្នុងការសន្ទនាពិត មនុស្សស្តាប់ ហើយនិយាយក្នុងពេលតែមួយ។ ការរៀបចំបែបនេះ អនុញ្ញាតឱ្យ Moshi ស្តាប់ និងនិយាយព្រមគ្នា ដែលហៅថា full-duplex។'),
 ('stage3', 2, 'b-roll-overlay', 'Stage 3 · Fine-tuning on Real Calls: Fisher', ['Fisher: 2,000 h of phone conversations', 'Real two-person dialogue'],
  'ដំណាក់កាលទីបី ប្រើការសន្ទនាពិត។ Fisher គឺជាសំណុំទិន្នន័យការហៅទូរស័ព្ទ ពីរពាន់ម៉ោង រវាងមនុស្សពីរនាក់។ នេះជាទិន្នន័យសន្ទនាពិតតែមួយគត់ ដែលតូចជាងដំណាក់កាលទីមួយច្រើនណាស់។'),
 ('stage3', 4, 'growth-curve', 'Phone Audio: 8 kHz → 24 kHz with AudioSR', ['Phone calls are 8 kHz', 'Raised to 24 kHz with AudioSR (super-resolution)'],
  'សំឡេងទូរស័ព្ទ Fisher មានគុណភាពត្រឹមតែ ប្រាំបី kHz ប៉ុន្តែ Mimi ត្រូវការ ម្ភៃបួន kHz។ ដូច្នេះ Kyutai ប្រើ model មួយឈ្មោះ AudioSR ដើម្បីលើកគុណភាពសំឡេង ទៅ ម្ភៃបួន kHz។'),
 ('stage4', 1, 'orbit', 'Stage 4 · Instruct Fine-tuning: Synthetic Dialogues', ['More than 20,000 h of synthetic speech', 'Made with Kyutai\'s own TTS'],
  'ដំណាក់កាលទីបួន បង្រៀន Moshi ឱ្យឆ្លើយតាមសំណើ។ ព្រោះគ្មានការសន្ទនាបែបនេះគ្រប់គ្រាន់ Kyutai បង្កើតការសន្ទនាសំយោគ ច្រើនជាងម្ភៃពាន់ម៉ោង ដោយប្រើ TTS ផ្ទាល់ខ្លួន។'),
 ('stage4', 5, 'checklist-pop', 'One Voice Actor, 70+ Speaking Styles', ['A single actor recorded monologues', 'More than 70 speaking styles'],
  'សំឡេងរបស់ Moshi មកពីតារាសម្តែងតែម្នាក់ ដែលថតការនិយាយ ក្នុងរបៀបច្រើនជាងចិតសិបប្រភេទ។ ដូច្នេះ Moshi អាចនិយាយដោយអារម្មណ៍ និងរបៀបផ្សេងៗ ប៉ុន្តែដោយសំឡេងតែមួយ។'),
 ('tools', 3, 'paper-cutout', 'Step 6 · Tools: AdamW, H100 GPUs, FSDP', ['Optimizer: AdamW', 'Hardware: H100 GPUs', 'FSDP + activation checkpointing'],
  'សម្រាប់ការបង្ហាត់ Kyutai ប្រើ optimizer AdamW លើ GPU H100 ជាមួយ FSDP ដែលបែងចែក model ទៅលើ GPU ច្រើន។ នេះជាការងារដែលត្រូវការធនធានធំណាស់។'),
 ('recipe', 1, 'zoom-through-cut', 'Step 7 · The General Recipe', ['Text LLM → codec → speech-text pre-training', '→ two streams → real dialogue → synthetic instructions'],
  'សរុបមក រូបមន្តទូទៅមានប្រាំមួយជំហាន៖ text LLM មួយ codec មួយ pre-training សំឡេងនិងអត្ថបទ រចនាសម្ព័ន្ធពីរ stream ទិន្នន័យសន្ទនាពិត និងទិន្នន័យសំណើសំយោគ។ Lab នីមួយៗ អាចធ្វើខុសគ្នាបន្តិច។'),
 ('example', 2, 'growth-curve', 'Worked Example: The Data Staircase', ['Stage 1: 7,000,000 h', 'Stage 3: 2,000 h', 'Stage 4: 20,000+ h'],
  'តោះមើលជណ្តើរទិន្នន័យ។ ដំណាក់កាលទីមួយ ប្រាំពីរលានម៉ោង។ ដំណាក់កាលទីបី ពីរពាន់ម៉ោង។ ដំណាក់កាលទីបួន ច្រើនជាងម្ភៃពាន់ម៉ោង។ ទិន្នន័យកាន់តែតូច ប៉ុន្តែកាន់តែជាក់លាក់។'),
 ('example', 4, 'snap-zoom', '7 Million Hours ≈ 800 Years of Audio', ['7,000,000 ÷ 24 ÷ 365 ≈ 799 years', '2,000 h ≈ 83 days'],
  'ប្រាំពីរលានម៉ោង ចែកនឹង ម្ភៃបួន ចែកនឹង បីរយហុកសិបប្រាំ ប្រហែល ប្រាំពីររយកៅសិបប្រាំបួនឆ្នាំ។ បើយើងស្តាប់មិនឈប់ ត្រូវការជិតប្រាំបីរយឆ្នាំ។ ឯពីរពាន់ម៉ោង ប្រហែលប៉ែតសិបបីថ្ងៃ។'),
 ('limits', 5, 'checklist', 'Limitation · This Scale Is Out of Reach', ['Millions of hours + H100 clusters', 'Not possible for a small team'],
  'ដែនកំណត់ទីមួយ៖ ទំហំនេះធំពេក។ ទិន្នន័យរាប់លានម៉ោង និង GPU H100 ច្រើន មិនមែនជារឿងដែលក្រុមតូចអាចធ្វើបានទេ។ ក្រុមតូចគួរចាប់ផ្តើមពី model ដែលមានស្រាប់ ហើយ fine-tune។'),
 ('limits', 4, 'checklist', 'Limitation · One Voice, Mostly English', ['Synthetic data: one voice', 'Training audio mostly English', 'Recipe differs per lab'],
  'ដែនកំណត់ទីពីរ៖ ទិន្នន័យសំយោគមានសំឡេងតែមួយ ហើយសំឡេងបង្ហាត់ភាគច្រើនជាភាសាអង់គ្លេស។ ដូច្នេះ វាមិនងាយប្រើសម្រាប់ភាសាខ្មែរទេ។ ហើយ lab ផ្សេងៗ ប្រើរូបមន្តខុសគ្នា។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['"S2S is trained from zero audio"', 'Forgetting the text-only batches'],
  'កំហុសទូទៅពីរ។ មួយ គិតថា S2S model បង្ហាត់ពីសូន្យ ដោយគ្មាន text LLM។ ពីរ ភ្លេចថា ពាក់កណ្តាលនៃការបង្ហាត់ ជាអត្ថបទសុទ្ធ ដើម្បីរក្សាចំណេះដឹង។'),
 ('recap2', 5, 'checklist-pop', 'Five Ideas to Remember', ['Start from a text LLM', 'Huge unlabeled audio', 'Two streams', 'Small real dialogue set', 'Synthetic instructions'],
  'ចងចាំ៖ ចាប់ផ្តើមពី text LLM។ សំឡេងគ្មានស្លាករាប់លានម៉ោង។ ពីរ stream សម្រាប់ការសន្ទនា។ ទិន្នន័យសន្ទនាពិតតូចមួយ។ ហើយការសន្ទនាសំយោគ សម្រាប់ធ្វើតាមសំណើ។'),
 ('quiz', 3, 'phone-mockup', 'Which Stage Uses Real Phone Calls?', ['A · Helium', 'B · Fisher', 'C · Synthetic TTS'],
  'សំណួរ៖ ដំណាក់កាលណា ប្រើការហៅទូរស័ព្ទពិត រវាងមនុស្សពីរនាក់? A Helium។ B Fisher។ C ការសន្ទនាសំយោគពី TTS។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · Fisher (2,000 h of Calls)', ['Fisher = 2,000 h of real phone calls', 'Helium = text · TTS = synthetic'],
  'ចម្លើយគឺ B Fisher។ វាជាការហៅទូរស័ព្ទពិត ពីរពាន់ម៉ោង។ Helium ជា text model ហើយ TTS បង្កើតការសន្ទនាសំយោគ មិនមែនការហៅពិតទេ។'),
 ('next', 5, 'headline-story-provisional', 'Next: Inner Monologue and 160 ms', ['Lesson 1.4 · how one model predicts text + 8 codebooks'],
  'មេរៀនបន្ទាប់ យើងមើលថា Moshi គិតជាអត្ថបទសិន ហើយនិយាយជាសំឡេង ក្នុងពេលត្រឹមតែមួយរយហុកសិប ms ដោយរបៀបណា។'),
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
(d / 'plan.py').write_text(f'# Lesson 1.3 · {title} · generated by scripts/prepare-avss-l03.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')

data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')

FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
IMG = {  # item id -> (file, kind, credit)
    'l05': ('moshi-audio-data-crop.png', 'screenshot', 'arXiv 2410.00037 · Défossez et al. (Kyutai), Moshi paper §4.2 · CC BY-NC-SA 4.0'),
    'l09': ('fisher-ldc-crop.png', 'screenshot', 'catalog.ldc.upenn.edu · Fisher English Training Speech (LDC2004S13)'),
    'l08': ('moshiko-card-crop.png', 'screenshot', 'huggingface.co/kyutai/moshiko-pytorch-bf16 · Kyutai · CC BY 4.0'),
    'l06': ('moshi-pretrain-crop.png', 'screenshot', 'arXiv 2410.00037 · Moshi paper §4.4 · CC BY-NC-SA 4.0'),
    'l13': ('moshi-tools-crop.png', 'screenshot', 'arXiv 2410.00037 · Moshi paper §4.4 · CC BY-NC-SA 4.0'),
}
VIS = {'title': 'title', 'recap': 'flow', 'helium': 'bar-chart', 'stage1': 'own-diagram', 'stage2': 'own-diagram', 'stage3': 'own-diagram',
       'stage4': 'flow', 'tools': 'keypoint', 'recipe': 'flow', 'example': 'bar-chart', 'limits': 'flow', 'mistakes': 'compare',
       'recap2': 'checklist', 'quiz': 'quiz', 'answer': 'keypoint', 'next': 'flow'}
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

calc = {
    'source': 'Moshi paper arXiv 2410.00037v2 §1, §4.1-4.4, Table 19; verified 2026-11-24 (RESEARCH-BRIEFS.md)',
    'helium': {'params': '7B', 'tokens': '2.1T', 'curated_pct': 12.5, 'commoncrawl_pct': 87.5, 'sum_pct': 12.5 + 87.5},
    'stage1_hours': 7_000_000, 'stage3_fisher_hours': 2000, 'stage4_synthetic_hours_min': 20000,
    'years_of_audio_7M': round(7_000_000 / 24 / 365, 1), 'days_2000h': round(2000 / 24, 1),
    'fisher_upsample_khz': [8, 24], 'voice_styles_text': 'more than 70 (Table 19 lists 92)',
}
assert calc['helium']['sum_pct'] == 100 and 798 < calc['years_of_audio_7M'] < 800 and 83 <= calc['days_2000h'] < 84
(d / 'calculations.json').write_text(json.dumps(calc, ensure_ascii=False, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
