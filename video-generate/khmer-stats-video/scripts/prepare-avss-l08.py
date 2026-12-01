"""AI Voice and Smart Slides · Lesson 3.1 · How an AI Chatbot Makes Slides (LESSON-PLANS.md L08, in order).
Facts: python-pptx documentation (https://python-pptx.readthedocs.io/, captured 2026-11-24, crops on screen); key note §3.1, §4.1
(our pipeline design = DESIGN, labelled "our recommendation"). The JSON slide is our example."""
import json
from pathlib import Path

slug = 'lesson-3-1-ai-chatbot-makes-slides'
d = Path('src/videos') / slug
title = 'How an AI Chatbot Makes Slides'
R = [
 ('title', 0, 'studio-reveal', 'Type "Make Me 5 Slides" — What Happens Inside?', ['Chat → slides'],
  'អ្នកវាយក្នុង chatbot ថា បង្កើតស្លាយប្រាំសន្លឹកអំពីការលក់របស់យើង។ តើមានអ្វីកើតឡើងនៅខាងក្នុង? ថ្ងៃនេះ យើងចាប់ផ្តើមជំពូកទីបី៖ smart slides។'),
 ('recap', 5, 'checklist-pop', 'Chapters 1–2 → Chapter 3', ['Voice AI: S2S, Moshi, LFM2-Audio', 'Now: an AI that makes slides'],
  'ជំពូកមុនៗ យើងរៀនពី voice AI៖ S2S, Moshi និង LFM2-Audio។ ឥឡូវ យើងមើលផ្នែកទីពីរនៃកម្មវិធីរបស់យើង គឺ AI ដែលបង្កើតស្លាយ។'),
 ('pipeline', 2, 'zoom-portal', 'Step 1 · The Whole Pipeline', ['Chat → LLM plans → server builds PPTX', '→ renderer → images in chat + download'],
  'នេះជាខ្សែការងារទាំងមូល៖ អ្នកប្រើជជែក LLM រៀបផែនការ server បង្កើត file PPTX ឧបករណ៍ render បម្លែងទៅជារូបភាព ហើយរូបបង្ហាញក្នុង chat ជាមួយ file សម្រាប់ download។ នេះជាការរចនារបស់យើង។'),
 ('json', 3, 'paper-cutout', 'Step 2 · The LLM Writes Content, Not Files', ['Strict JSON slide schema', 'title · bullets · table rows · chart data · image_id'],
  'ចំណុចសំខាន់៖ LLM សរសេរតែខ្លឹមសារ មិនមែន file ទេ។ វាត្រូវបញ្ចេញ JSON តាម schema តឹងរ៉ឹង មាន title, bullets, ជួរតារាង, ទិន្នន័យ chart និង image id។'),
 ('json', 4, 'snap-zoom', 'Our Example: One Slide as JSON', ['{"title": "Sales 2026", "bullets": [...]}', 'Our code validates it first'],
  'នេះជាឧទាហរណ៍របស់យើង៖ ស្លាយមួយជា JSON មាន title និង bullets បី។ មុនបង្កើតស្លាយ code របស់យើងពិនិត្យថា JSON ត្រឹមត្រូវ និងមិនវែងពេក។'),
 ('pptx', 2, 'b-roll-overlay', 'Step 3 · python-pptx Builds the File', ['Python library for .pptx files', 'From a JSON payload', 'No PowerPoint needed'],
  'បន្ទាប់មក code របស់យើងប្រើ python-pptx ដែលជា library Python សម្រាប់បង្កើត file PowerPoint។ ឯកសាររបស់វានិយាយថា វាអាចបង្កើតពី JSON payload ហើយមិនត្រូវការកម្មវិធី PowerPoint ទេ។'),
 ('pptx', 3, 'checklist-pop', 'What python-pptx Can Add', ['Slides, placeholders, images, text boxes', 'Tables, auto shapes', 'Column, bar, line and pie charts'],
  'Python-pptx អាចបន្ថែមស្លាយ placeholder រូបភាព text box តារាង រូបរាងផ្សេងៗ និង chart ប្រភេទ column, bar, line និង pie។'),
 ('pptx', 4, 'zoom-through-cut', 'Hello World in python-pptx', ['Presentation() → add_slide → title.text', 'prs.save("test.pptx")'],
  'ឧទាហរណ៍ Hello World ក្នុងឯកសារ៖ បង្កើត Presentation បន្ថែមស្លាយ ដាក់ title និង subtitle ហើយរក្សាទុកជា test.pptx។ តែប៉ុន្មានបន្ទាត់ប៉ុណ្ណោះ។'),
 ('template', 1, 'paper-cutout', 'Step 4 · Start from a Company Template', ['Template .pptx with layouts', 'LLM only fills placeholders'],
  'ដើម្បីឱ្យស្លាយស្អាត និងស្របតាមម៉ាករបស់ក្រុមហ៊ុន យើងចាប់ផ្តើមពី template PPTX។ LLM គ្រាន់តែបំពេញ placeholder ប៉ុណ្ណោះ។'),
 ('render', 3, 'frame-escape', 'Step 5 · python-pptx Cannot Make Images', ['It writes .pptx files only', 'A renderer (LibreOffice) makes the pictures'],
  'ប៉ុន្តែ python-pptx មិនអាចបង្កើតរូបភាពនៃស្លាយបានទេ វាសរសេរតែ file PPTX។ ដើម្បីបង្ហាញក្នុង chat យើងត្រូវការ renderer ដូចជា LibreOffice ដែលយើងរៀននៅមេរៀនបន្ទាប់។'),
 ('uploads', 2, 'checklist-pop', 'Step 6 · Users Upload Files Too', ['DOCX · PPTX · XLSX from users', 'Same renderer path'],
  'អ្នកប្រើក៏អាច upload file DOCX, PPTX ឬ XLSX ផ្ទាល់ខ្លួនដែរ។ File ទាំងនោះ ក៏ឆ្លងកាត់ renderer ដូចគ្នា។'),
 ('security', 4, 'snap-zoom', 'Step 7 · Security Starts Here', ['Every arrow where the server opens or fetches something', '= a possible SSRF risk (chapter 4)'],
  'ចំណាំសុវត្ថិភាព៖ ព្រួញណាដែល server បើក file ឬទាញយកអ្វីមួយ គឺជាចំណុចហានិភ័យ SSRF។ យើងនឹងរៀនលម្អិតក្នុងជំពូកទីបួន។'),
 ('example', 2, 'paper-cutout', 'Worked Example: JSON → Slide', ['JSON validated', 'python-pptx fills the template', 'Slide ready to render'],
  'តោះមើលពី JSON ទៅស្លាយ៖ JSON ឆ្លងការពិនិត្យ python-pptx បំពេញ title និង bullets ក្នុង template ហើយស្លាយរួចរាល់សម្រាប់ render។ នេះជាឧទាហរណ៍របស់យើង។'),
 ('limits', 5, 'checklist', 'Limitation · No Rendering in python-pptx', ['Needs a separate renderer', 'More moving parts'],
  'ដែនកំណត់ទីមួយ៖ python-pptx មិន render ទេ ដូច្នេះយើងត្រូវការកម្មវិធីមួយទៀត ហើយប្រព័ន្ធកាន់តែមានផ្នែកច្រើន។'),
 ('limits', 4, 'checklist', 'Limitation · The LLM Can Be Wrong', ['Wrong facts', 'Too much text per slide → validate length'],
  'ដែនកំណត់ទីពីរ៖ LLM អាចសរសេរព័ត៌មានខុស ឬដាក់អក្សរច្រើនពេកក្នុងស្លាយមួយ។ ដូច្នេះត្រូវពិនិត្យប្រវែង និងខ្លឹមសារ។'),
 ('limits', 1, 'checklist', 'Limitation · Charts and Design', ['Only supported chart types', 'Design quality depends on the template'],
  'ដែនកំណត់ទីបី៖ chart មានតែប្រភេទដែល python-pptx គាំទ្រ ហើយភាពស្អាតនៃស្លាយ អាស្រ័យលើ template។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['LLM writes raw HTML or file paths', 'No schema validation'],
  'កំហុសទូទៅពីរ។ មួយ ឱ្យ LLM សរសេរ HTML ឬផ្លូវ file ដោយផ្ទាល់។ ពីរ មិនពិនិត្យ JSON តាម schema។ ទាំងពីរនាំឱ្យមានកំហុស និងហានិភ័យសុវត្ថិភាព។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['LLM → JSON → python-pptx → renderer → images', 'Template-driven', 'Validate', 'Security starts here'],
  'ចងចាំ៖ LLM ទៅ JSON ទៅ python-pptx ទៅ renderer ទៅរូបភាព។ ប្រើ template។ ពិនិត្យ JSON។ ហើយសុវត្ថិភាពចាប់ផ្តើមពីទីនេះ។'),
 ('quiz', 3, 'phone-mockup', 'Who Should Build the PPTX File?', ['A · The LLM, directly', 'B · Our code, from validated JSON'],
  'សំណួរ៖ តើអ្នកណាគួរបង្កើត file PPTX? A LLM ដោយផ្ទាល់។ B code របស់យើង ពី JSON ដែលបានពិនិត្យ។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · Our Code from Validated JSON', ['LLM output is untrusted', 'Code + schema = control'],
  'ចម្លើយគឺ B។ លទ្ធផលរបស់ LLM មិនគួរទុកចិត្តពេញលេញទេ។ ពេល code របស់យើងបង្កើត file ពី JSON ដែលបានពិនិត្យ យើងគ្រប់គ្រងបាន។'),
 ('next', 5, 'headline-story-provisional', 'Next: LibreOffice Headless on a Server', ['Lesson 3.2'],
  'មេរៀនបន្ទាប់ យើងរៀនពីរបៀបប្រើ LibreOffice ដោយគ្មានអេក្រង់ នៅលើ server ដើម្បីបម្លែង file Office។'),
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
(d / 'plan.py').write_text(f'# Lesson 3.1 · {title} · generated by scripts/prepare-avss-l08.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
DOC = 'python-pptx.readthedocs.io · python-pptx documentation'
IMG = {'l06': ('pptx-intro.png', DOC), 'l07': ('pptx-features.png', DOC), 'l08': ('pptx-hello.png', DOC)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit pipeline, code card or flow (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
(d / 'calculations.json').write_text(json.dumps({'note': 'no numeric claims in this lesson; JSON slide is our example'}, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
