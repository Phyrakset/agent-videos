"""AI Voice and Smart Slides · Lesson 5.2 · Can We Build It? Feasibility and Next Steps (LESSON-PLANS.md L16, in order).
Verdict = key note PART 6 [DESIGN] with the 2026-11-24 corrections: SSRF "reported and fixed" (two Gotenberg CVEs) and "shown in research"
(Silent Egress) - NOT "exploited in the wild". Evidence images reused from earlier lessons (provenance copied): Moshi paper §4.2 (7M hours),
matbee community card (about 21 min on 2x RTX 4090), FOSDEM 2019 SmartArt, Microsoft Graph 2 MB limit, GHSA-2mrg (default config).
Open questions from PART 8, updated with what our PoC render test already answered (poc-tests/RESULTS.md)."""
import json
from pathlib import Path

slug = 'lesson-5-2-feasibility'
d = Path('src/videos') / slug
title = 'Can We Build It? Feasibility and Next Steps'
R = [
 ('title', 0, 'studio-reveal', 'So — Yes or No?', ['Feasibility verdict'],
  'បន្ទាប់ពីមេរៀនទាំងអស់នេះ សំណួរចុងក្រោយគឺ៖ តើយើងអាចសាងសង់វាបានដែរឬទេ? ចម្លើយ គឺបាទ សម្រាប់ផ្នែកខ្លះ និងទេ សម្រាប់ផ្នែកខ្លះទៀត។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: The PoC Plan', ['Two tracks, measured against a baseline', 'Today: the verdict before the PoC'],
  'មេរៀនមុន យើងរៀបចំផែនការ PoC។ ថ្ងៃនេះ យើងផ្តល់សេចក្តីសន្និដ្ឋាន ដោយផ្អែកលើប្រភពដែលបានបោះពុម្ព និងការរចនារបស់យើង។'),
 ('scratch', 2, 'b-roll-overlay', 'Step 1 · Our Own S2S Model From Scratch: No', ['Moshi: about 7 million hours of audio', 'H100 GPU clusters'],
  'ទីមួយ ការបង្កើត model speech-to-speech ផ្ទាល់ខ្លួនពីសូន្យ៖ មិនអាចធ្វើបានទេ។ Moshi ប្រើសំឡេងប្រហែល ប្រាំពីរលានម៉ោង និង GPU H100 ច្រើន។'),
 ('finetune', 2, 'b-roll-overlay', 'Step 2 · Fine-Tune LFM2.5 / LFM3 for English: Yes', ['Small, open weights, official trainer', 'Community run: about 21 min on 2× RTX 4090'],
  'ទីពីរ ការ fine-tune LFM2.5 ឬ LFM3 សម្រាប់ភាសាអង់គ្លេស៖ អាចធ្វើបាន។ Model តូច មាន trainer ផ្លូវការ ហើយសហគមន៍ម្នាក់ fine-tune ប្រហែលម្ភៃមួយនាទី លើ GPU ពីរ។'),
 ('khmer', 1, 'snap-zoom', 'Step 3 · Khmer Speech-to-Speech: Not Yet', ['No Khmer in these models', 'Option: Khmer cascade (ASR + LLM + TTS)', 'Or wait for multilingual releases'],
  'ទីបី speech-to-speech ជាភាសាខ្មែរ៖ មិនទាន់អាចក្នុងរយៈពេលខ្លីទេ ព្រោះ model ទាំងនេះមិនគាំទ្រខ្មែរ។ ជម្រើសគឺ cascade ខ្មែរ ឬរង់ចាំ model ពហុភាសា។ ជំពូកទីប្រាំមួយនឹងពន្យល់។'),
 ('render', 2, 'b-roll-overlay', 'Step 4 · LibreOffice Rendering: Yes, With Limits', ['Free; fine for text, images, tables, charts', 'Weaker: SmartArt without fallback, effects, missing fonts'],
  'ទីបួន ការ render ដោយ LibreOffice៖ អាចធ្វើបាន ហើយឥតគិតថ្លៃ។ ល្អសម្រាប់អក្សរ រូបភាព តារាង និង chart ប៉ុន្តែខ្សោយលើ SmartArt ដែលគ្មានរូបបម្រុង effects និង font ដែលបាត់។'),
 ('fidelity', 2, 'b-roll-overlay', 'Step 5 · Near-Perfect Fidelity: Graph or Commercial', ['Microsoft Graph: 2 MB limit', 'File must be in OneDrive or SharePoint', 'Or a commercial engine'],
  'ទីប្រាំ បើចង់បានភាពដូចដើម ស្ទើរតែឥតខ្ចោះ៖ ប្រើ Microsoft Graph ដែលកំណត់ត្រឹមពីរ MB ហើយ file ត្រូវនៅក្នុង OneDrive ឬ SharePoint ឬប្រើកម្មវិធីពាណិជ្ជកម្ម។'),
 ('ssrf', 2, 'b-roll-overlay', 'Step 6 · SSRF: Real, and Manageable', ['Two Gotenberg CVEs: reported and fixed', 'LLM-mediated SSRF shown in research', 'Defences from day one'],
  'ទីប្រាំមួយ SSRF៖ ជាហានិភ័យពិត។ Gotenberg មាន CVE ពីរ ដែលត្រូវបានរាយការណ៍ និងជួសជុល ហើយការស្រាវជ្រាវបានបង្ហាញ SSRF តាម LLM។ ការពារប្រាំបីជាន់ ត្រូវមានតាំងពីថ្ងៃដំបូង។'),
 ('risks', 3, 'checklist-pop', 'Step 7 · Risks to Track', ['LFM Open License terms', 'English-only voices', 'Small models can hallucinate', 'No published LFM2.5 latency'],
  'ទីប្រាំពីរ ហានិភ័យ៖ លក្ខខណ្ឌ LFM Open License សំឡេងមានតែភាសាអង់គ្លេស model តូចអាចឆ្លើយខុស ហើយមិនមានលេខ latency ផ្លូវការសម្រាប់ LFM2.5 ទេ។'),
 ('future', 3, 'checklist-pop', 'Step 8 · What Comes Next', ['Second renderer as a fallback', 'Font service + Khmer font pack', 'Queue, autoscaled workers, cache by hash', 'Spoken "explain this slide"'],
  'ទីប្រាំបី អនាគត៖ renderer ទីពីរជាជម្រើសបម្រុង សេវា font និងកញ្ចប់ font ខ្មែរ ជួរការងារ និង cache តាម hash ហើយមុខងារ AI ពន្យល់ស្លាយដោយសំឡេង។'),
 ('open', 2, 'checklist-pop', 'Step 9 · Open Questions', ['Answered by our test: direct PNG, tables, Khmer on Windows', 'Still open: GPU memory for fine-tuning', 'Still open: ONLYOFFICE licence, LFM3 release date'],
  'ទីប្រាំបួន សំណួរនៅចំហ៖ ការសាកល្បងរបស់យើង បានឆ្លើយខ្លះហើយ ដូចជា PNG ផ្ទាល់ តារាង និងអក្សរខ្មែរលើ Windows។ នៅសល់ GPU memory សម្រាប់ fine-tune និង licence ONLYOFFICE។'),
 ('example', 2, 'paper-cutout', 'The Verdict Matrix', ['Yes: English fine-tune, LibreOffice rendering', 'With care: SSRF defences, fidelity', 'Not yet: S2S from scratch, Khmer S2S'],
  'តារាងសេចក្តីសន្និដ្ឋាន៖ បាទ គឺ fine-tune ភាសាអង់គ្លេស និង LibreOffice។ ត្រូវប្រុងប្រយ័ត្ន គឺ SSRF និងភាពដូចដើម។ មិនទាន់ គឺ model ពីសូន្យ និង speech-to-speech ខ្មែរ។'),
 ('limits', 5, 'checklist', 'Limitation · A Verdict Before the PoC', ['Based on published sources + our design', 'Not yet on our own PoC measurements', 'We will update it after the PoC'],
  'ដែនកំណត់៖ សេចក្តីសន្និដ្ឋាននេះ ផ្អែកលើប្រភពដែលបានបោះពុម្ព និងការរចនារបស់យើង មិនទាន់ផ្អែកលើលទ្ធផល PoC ពិតទេ។ យើងនឹងធ្វើបច្ចុប្បន្នភាពក្រោយ PoC។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['English voice: yes', 'Khmer voice: not yet', 'Slides: yes, with limits', 'Security by design'],
  'ចងចាំ៖ សំឡេងអង់គ្លេស បាទ។ សំឡេងខ្មែរ មិនទាន់។ ស្លាយ បាទ តែមានដែនកំណត់។ ហើយសុវត្ថិភាព ត្រូវរចនាតាំងពីដំបូង។'),
 ('quiz', 3, 'phone-mockup', 'Which Is NOT Feasible Short-Term?', ['A · English fine-tune', 'B · Khmer speech-to-speech', 'C · LibreOffice rendering'],
  'សំណួរ៖ មួយណាមិនអាចធ្វើបានក្នុងរយៈពេលខ្លី? A fine-tune ភាសាអង់គ្លេស។ B speech-to-speech ខ្មែរ។ C ការ render ដោយ LibreOffice។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · Khmer Speech-to-Speech', ['These models have no Khmer yet', 'Chapter 6: what Khmer can do today'],
  'ចម្លើយគឺ B។ Model ទាំងនេះមិនទាន់គាំទ្រភាសាខ្មែរ។ ជំពូកទីប្រាំមួយ យើងនឹងមើលថា សព្វថ្ងៃ AI អាចធ្វើអ្វីបានខ្លះសម្រាប់ភាសាខ្មែរ។'),
 ('next', 5, 'headline-story-provisional', 'Next Chapter: Why AI Speaks English Better Than Khmer', ['Lesson 6.1'],
  'ជំពូកបន្ទាប់ យើងស្វែងយល់ថា ហេតុអ្វី AI និយាយភាសាអង់គ្លេសបានល្អជាងភាសាខ្មែរ។'),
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
(d / 'plan.py').write_text(f'# Lesson 5.2 · {title} · generated by scripts/prepare-avss-l16.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
IMG = {'l03': ('moshi-audio-data-crop.png', 'arXiv 2410.00037 · Moshi (Kyutai) §4.2 · CC BY-NC-SA 4.0'),
       'l04': ('matbee-training-lines.png', 'huggingface.co/matbee · community model card (not official)'),
       'l06': ('fosdem-smartart.png', 'archive.fosdem.org · FOSDEM 2019 · Miklos Vajna'),
       'l07': ('graph-2mb.png', 'learn.microsoft.com · Microsoft Graph'),
       'l08': ('ghsa-default.png', 'github.com/gotenberg · GHSA-2mrg-35hw-x3x9 (CVE-2026-55229)')}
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
calc = {'moshi_audio_hours': 7_000_000, 'community_finetune_minutes': 21, 'community_gpus': '2x RTX 4090', 'graph_limit_MB': 2,
        'gotenberg_cves': ['CVE-2026-42591 (fixed 8.32.0)', 'CVE-2026-55229 (fixed 8.34.0)'], 'wording': 'reported and fixed; not "exploited in the wild"'}
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
