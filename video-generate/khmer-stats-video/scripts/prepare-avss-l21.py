"""AI Voice and Smart Slides · Lesson 6.5 · Khmer Slides That Render Correctly (LESSON-PLANS.md L21, in order).
Facts: key note PART 2 KHMER §K7 (Unicode ch.16, Microsoft OpenType Khmer spec, LibreOffice HarfBuzz since 5.3, CTL slot, TDF bugs
72079/59448/45381, python-pptx writes only <a:latin>, fonts + licences, Gotenberg "lines break elsewhere").
Captures: Microsoft Learn "Developing OpenType fonts for Khmer script" (dotted circle; ZWSP for word boundaries).
OUR TESTS (poc-tests/RESULTS.md, Windows 11 with Khmer fonts, LibreOffice 26.8.3 + PowerPoint 16.0): slides 5-7 all render correctly
here; PowerPoint split a word even with ZWSP, LibreOffice broke between words; wrong character order -> dotted circle in both;
pdffonts: all fonts embedded (KhmerUI) - this deck only. NOT tested: a Linux server without Khmer fonts."""
import json
from pathlib import Path

slug = 'lesson-6-5-khmer-slides-render'
d = Path('src/videos') / slug
title = 'Khmer Slides That Render Correctly'
R = [
 ('title', 0, 'studio-reveal', 'Boxes and Broken Letters on a Khmer Slide — Why?', ['Khmer slides'],
  'ស្លាយខ្មែរបង្ហាញប្រអប់ និងអក្សរខូច។ LibreOffice គាំទ្រខ្មែរ ដូច្នេះតើមានបញ្ហាអ្វី? ថ្ងៃនេះ យើងរៀនធ្វើឱ្យស្លាយខ្មែរបង្ហាញត្រឹមត្រូវ ដោយភស្តុតាងពីការសាកល្បងរបស់យើង។'),
 ('recap', 5, 'checklist-pop', 'Recap: Render Limits and Khmer Tokens', ['Lesson 3.4: fonts change line breaks', 'Lesson 6.1: Khmer is a complex script'],
  'រំលឹក៖ មេរៀន 3.4 យើងឃើញថា font ដែលបាត់ ធ្វើឱ្យបន្ទាត់ផ្លាស់ទី។ ថ្ងៃនេះ យើងផ្តោតលើអក្សរខ្មែរ ដែលជាអក្សរស្មុគស្មាញ។'),
 ('script', 3, 'checklist-pop', 'Step 1 · How Khmer Is Stored', ['Subscript = COENG (U+17D2) + consonant', 'Some vowels drawn left, stored after', 'A shaping engine reorders them'],
  'ជំហានទីមួយ៖ ជើងអក្សរ ត្រូវបានរក្សាទុកជា COENG បូកព្យញ្ជនៈ។ ស្រៈខ្លះគូរនៅខាងឆ្វេង តែរក្សាទុកនៅខាងក្រោយ។ ដូច្នេះត្រូវការ shaping engine ដើម្បីតម្រៀបឡើងវិញ។'),
 ('engine', 2, 'checklist-pop', 'Step 2 · LibreOffice Already Shapes Khmer', ['HarfBuzz since LibreOffice 5.3', 'Khmer uses the complex-script (CTL) font slot'],
  'ជំហានទីពីរ៖ LibreOffice ប្រើ HarfBuzz តាំងពីកំណែ 5.3 ដើម្បីតម្រៀបអក្សរ។ វាចាត់ទុកខ្មែរជាអក្សរស្មុគស្មាញ ហើយប្រើ font ក្នុងរន្ធ CTL។'),
 ('font', 1, 'snap-zoom', 'Step 3 · Problem 1: No Khmer Font on the Server', ['LibreOffice ships no Khmer font', 'Install fonts-noto-core or fonts-khmeros', 'Check: fc-list :lang=km'],
  'ជំហានទីបី បញ្ហាទីមួយ៖ LibreOffice មិនភ្ជាប់ font ខ្មែរមកជាមួយទេ។ បើ server គ្មាន font ខ្មែរ វានឹងជំនួស ហើយបន្ទាត់ផ្លាស់ទី។ ត្រូវដំឡើង font ហើយពិនិត្យដោយ fc-list។'),
 ('font', 4, 'b-roll-overlay', 'Our Test: All Three Variants Rendered Fine — Here', ['With <a:cs>, without it, with a missing font', 'Windows has Khmer fonts → fallback worked', 'A server without fonts: not tested'],
  'ក្នុងការសាកល្បងរបស់យើង ស្លាយខ្មែរទាំងបី បង្ហាញត្រឹមត្រូវ ព្រោះ Windows មាន font ខ្មែរស្រាប់។ ហានិភ័យពិត គឺ server ដែលគ្មាន font ដែលយើងមិនទាន់បានសាក។'),
 ('cs', 2, 'zoom-portal', 'Step 4 · Problem 2: python-pptx Sets Only the Latin Font', ['font.name writes <a:latin> only', 'Add <a:cs typeface="Noto Sans Khmer"/> to every run'],
  'ជំហានទីបួន បញ្ហាទីពីរ៖ python-pptx ពេលកំណត់ font.name វាសរសេរតែ font ឡាតាំង។ សម្រាប់ខ្មែរ ត្រូវបន្ថែម a:cs ជាមួយឈ្មោះ font ខ្មែរ លើគ្រប់ run។'),
 ('breaks', 2, 'b-roll-overlay', 'Step 5 · Problem 3: Line Breaks', ['No spaces between Khmer words', 'Our test: PowerPoint split a word, even with ZWSP', 'LibreOffice broke between words'],
  'ជំហានទីប្រាំ បញ្ហាទីបី៖ ការកាត់បន្ទាត់។ ខ្មែរគ្មានដកឃ្លា។ ក្នុងការសាកល្បងរបស់យើង PowerPoint កាត់ពាក្យ អាគ្នេយ៍ ជាពីរ ទោះមាន ZWSP ក៏ដោយ ឯ LibreOffice កាត់នៅចន្លោះពាក្យ។'),
 ('breaks', 4, 'checklist-pop', 'ZWSP Marks Word Boundaries', ['U+200B ZERO WIDTH SPACE', 'Insert it between words (khmer-nltk or ICU)', 'Then check the result by eye'],
  'Microsoft ណែនាំ ZWSP គឺដកឃ្លាមើលមិនឃើញ ដើម្បីសម្គាល់ព្រំដែនពាក្យ។ បញ្ចូលវារវាងពាក្យ ដោយ khmer-nltk ឬ ICU ហើយពិនិត្យលទ្ធផលដោយភ្នែក។'),
 ('dotted', 1, 'zoom-portal', 'Step 6 · Problem 4: The Dotted Circle', ['Our test: wrong order → dotted circle', 'In PowerPoint and in LibreOffice', 'Not a font problem'],
  'ជំហានទីប្រាំមួយ បញ្ហាទីបួន៖ រង្វង់ចុច។ ក្នុងការសាកល្បងរបស់យើង ពេលស្រៈ ឬ COENG នៅមុនព្យញ្ជនៈ ទាំង PowerPoint និង LibreOffice គូររង្វង់ចុច។ នេះមិនមែនបញ្ហា font ទេ។'),
 ('dotted', 4, 'b-roll-overlay', 'The Spec: Invalid Order Gets a Dotted Circle', ['"a new cluster … has the dotted circle as the base glyph"', 'Validate LLM-generated Khmer before rendering'],
  'ឯកសារ Microsoft ពន្យល់ថា បើលំដាប់មិនត្រឹមត្រូវ វាបង្កើត cluster ថ្មីដែលមានរង្វង់ចុចជាមូលដ្ឋាន។ ដូច្នេះ ត្រូវពិនិត្យអក្សរខ្មែរដែល LLM សរសេរ មុនពេល render។'),
 ('punct', 3, 'checklist-pop', 'Step 7 · Punctuation Next to Khmer', ['May take the Western font', 'Set font.name to the Khmer font too'],
  'ជំហានទីប្រាំពីរ៖ វណ្ណយុត្តិនៅជាប់អក្សរខ្មែរ អាចប្រើ font ឡាតាំង។ ដូច្នេះ កំណត់ font.name ជា font ខ្មែរផងដែរ។'),
 ('pdf', 2, 'b-roll-overlay', 'Step 8 · Check the PDF, Then Make PNGs', ['pdffonts: emb = yes for every font', 'Then pdftoppm -r 150 -png'],
  'ជំហានទីប្រាំបី៖ ពិនិត្យ PDF ដោយ pdffonts ថា font ទាំងអស់ត្រូវបានបង្កប់។ ក្នុងការសាកល្បងរបស់យើង Khmer UI ត្រូវបានបង្កប់។ បន្ទាប់មក ប្រើ pdftoppm បង្កើតរូបភាព។'),
 ('licence', 3, 'checklist-pop', 'Step 9 · Fonts and Licences', ['Noto Sans Khmer · Kantumruy Pro · Battambang · Hanuman: OFL', 'Khmer OS: LGPL-2.1+'],
  'ជំហានទីប្រាំបួន font និង licence៖ Noto Sans Khmer, Kantumruy Pro, Battambang និង Hanuman ប្រើ licence OFL។ Khmer OS ប្រើ LGPL។'),
 ('limits', 5, 'checklist', 'Limitation · One Machine With Fonts', ['Tested on Windows 11 with Khmer fonts', 'Linux without fonts: not tested', 'Pin one LibreOffice version · ZWSP adds tokens'],
  'ដែនកំណត់៖ យើងសាកលើ Windows ដែលមាន font ខ្មែរ មិនទាន់សាកលើ Linux គ្មាន font ទេ។ ត្រូវកំណត់កំណែ LibreOffice ហើយចំណាំថា ZWSP បន្ថែម token។'),
 ('mistakes', 1, 'headline-story-provisional', 'Three Common Mistakes', ['Setting only font.name', 'Trusting LLM Khmer without checking', 'Assuming the server has your fonts'],
  'កំហុសទូទៅបី។ មួយ កំណត់តែ font.name។ ពីរ ជឿអក្សរខ្មែររបស់ LLM ដោយមិនពិនិត្យ។ បី គិតថា server មាន font ដូចកុំព្យូទ័ររបស់យើង។'),
 ('recap2', 5, 'checklist-pop', 'Six Checks for Khmer Slides', ['Install a Khmer font · set <a:cs>', 'Add ZWSP between words', 'Dotted circle = bad order', 'Check embedding with pdffonts'],
  'ចងចាំ៖ ដំឡើង font ខ្មែរ។ កំណត់ a:cs។ បញ្ចូល ZWSP។ រង្វង់ចុចមានន័យថាលំដាប់ខុស។ ហើយពិនិត្យការបង្កប់ font ដោយ pdffonts។'),
 ('quiz', 3, 'phone-mockup', 'A Dotted Circle Appears in a Khmer Word. Why?', ['A · Wrong character order in the text', 'B · A slow server', 'C · The PDF version'],
  'សំណួរ៖ រង្វង់ចុចលេចឡើងក្នុងពាក្យខ្មែរនៅលើស្លាយ។ មូលហេតុទំនងបំផុតជាអ្វី? A លំដាប់តួអក្សរខុស។ B server យឺត។ C កំណែ PDF។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'A · Wrong Character Order', ['Both renderers drew it in our test', 'Fix the text, not the font'],
  'ចម្លើយគឺ A លំដាប់តួអក្សរខុស។ ក្នុងការសាកល្បងរបស់យើង កម្មវិធីទាំងពីរគូររង្វង់ចុច។ ត្រូវជួសជុលអក្សរ មិនមែនប្តូរ font ទេ។'),
 ('next', 5, 'headline-story-provisional', 'Next: Khmer AI — What Works Now, What Cambodia Needs', ['Lesson 6.6'],
  'មេរៀនចុងក្រោយ យើងសង្ខេបថា AI ខ្មែរ អ្វីអាចធ្វើបានឥឡូវ ហើយកម្ពុជានៅត្រូវការអ្វីខ្លះ។'),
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
(d / 'plan.py').write_text(f'# Lesson 6.5 · {title} · generated by scripts/prepare-avss-l21.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
OUR, OUR2, MS = ('Our test · LibreOffice 26.8.3 · Windows 11', 'Our test · PowerPoint 16.0 vs LibreOffice 26.8.3 · Windows 11',
                 'learn.microsoft.com · OpenType fonts for Khmer script')
IMG = {'l06': ('poc-khmer-variants.png', OUR), 'l08': ('poc-khmer-break.png', OUR2), 'l09': ('ms-zwsp.png', MS),
       'l10': ('poc-order.png', OUR2), 'l11': ('ms-dotted-crop.png', MS), 'l13': ('poc-pdffonts.png', OUR)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit code card, checklist or flow (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'coeng': 'U+17D2', 'zwsp': 'U+200B', 'dotted_circle': 'U+25CC', 'khmer_block': 'U+1780-U+17FF', 'libreoffice_harfbuzz_since': '5.3',
        'our_tests': {'variants_ok_on_windows': 3, 'dotted_circle_in': ['PowerPoint 16.0', 'LibreOffice 26.8.3'], 'pdffonts_khmerui_embedded': True}}
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
