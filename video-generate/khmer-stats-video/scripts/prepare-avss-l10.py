"""AI Voice and Smart Slides · Lesson 3.3 · From Document to Image (LESSON-PLANS.md L10, in order).
Facts: pdftoppm manual (manpages.debian.org, poppler-utils), ONLYOFFICE Conversion API (api.onlyoffice.com),
Microsoft Graph driveItem "Convert to other formats" (learn.microsoft.com), and OUR PoC test
(knowledge/AI Voice and Smart Slides/poc-tests/RESULTS.md: LibreOffice 26.8.3 headless, Windows 11, 2026-11-24).
The display design (thumbnails, cache by hash, keep the original) is our advice (labelled)."""
import json
from pathlib import Path

slug = 'lesson-3-3-document-to-image'
d = Path('src/videos') / slug
title = 'From Document to Image'
R = [
 ('title', 0, 'studio-reveal', 'Chat Apps Show Pictures, Not PowerPoint Files', ['Document → image'],
  'កម្មវិធី chat បង្ហាញរូបភាពបាន ប៉ុន្តែមិនអាចបង្ហាញ file PowerPoint ដោយផ្ទាល់ទេ។ ថ្ងៃនេះ យើងរៀនបម្លែងស្លាយនីមួយៗ ទៅជារូបភាព។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: LibreOffice Headless', ['soffice --headless --convert-to pdf', 'Today: PDF → images'],
  'មេរៀនមុន យើងប្រើ LibreOffice ដោយគ្មានអេក្រង់ ដើម្បីបម្លែង PowerPoint ទៅជា PDF។ ថ្ងៃនេះ យើងបន្តពី PDF ទៅជារូបភាព។'),
 ('path', 2, 'checklist-pop', 'Step 1 · The Reliable Path', ['Office file → PDF (LibreOffice)', 'PDF → one image per page (pdftoppm)'],
  'ផ្លូវដែលទុកចិត្តបាន មានពីរជំហាន។ ទីមួយ បម្លែង file Office ទៅជា PDF ដោយ LibreOffice។ ទីពីរ បម្លែង PDF ទៅជារូបភាព មួយទំព័រ មួយរូប។'),
 ('pdftoppm', 3, 'b-roll-overlay', 'Step 2 · pdftoppm', ['pdftoppm -png -r 150 deck.pdf slide', '→ slide-1.png, slide-2.png …'],
  'pdftoppm ជាកម្មវិធីក្នុង poppler-utils។ វាបម្លែងទំព័រ PDF ទៅជារូបភាព។ Command គឺ pdftoppm dash png dash r មួយរយហាសិប បន្ទាប់មកឈ្មោះ PDF និងឈ្មោះខាងមុខ file។'),
 ('dpi', 4, 'zoom-portal', 'Step 3 · Resolution: -r in DPI', ['Default: 150 DPI', '13.33 in × 150 = 2000 px wide'],
  'ជម្រើស dash r កំណត់ resolution ជា DPI។ ឯកសារ pdftoppm និយាយថា លំនាំដើមគឺ មួយរយហាសិប DPI។ ស្លាយធំ ដប់បីអ៊ីញ គុណមួយរយហាសិប បានទទឹងពីរពាន់ pixel គ្រប់គ្រាន់សម្រាប់អេក្រង់។'),
 ('direct', 1, 'snap-zoom', 'Step 4 · Direct PNG from LibreOffice? Test It', ['--convert-to png on an 8-slide deck', 'Our test: 1 file only'],
  'LibreOffice ក៏អាច convert-to png ដោយផ្ទាល់ដែរ។ ប៉ុន្តែក្នុងការសាកល្បងរបស់យើង ជាមួយស្លាយប្រាំបីទំព័រ វាបង្កើតតែ file មួយប៉ុណ្ណោះ។ ដូច្នេះ កុំពឹងលើវាសម្រាប់ស្លាយច្រើន។'),
 ('onlyoffice', 2, 'b-roll-overlay', 'Step 5 · ONLYOFFICE Conversion API', ['thumbnail.first: default true', 'false → ZIP of all pages'],
  'ជម្រើសមួយទៀតគឺ ONLYOFFICE Conversion API។ Option thumbnail first មានលំនាំដើម true គឺតែទំព័រដំបូង។ បើដាក់ false វាផ្ញើ zip ដែលមានរូបភាពគ្រប់ទំព័រ។'),
 ('graph', 2, 'b-roll-overlay', 'Step 6 · Microsoft Graph: format=pdf', ['pptx → pdf', 'File stored in OneDrive or SharePoint'],
  'Microsoft Graph ក៏អាចបម្លែង file ដែលនៅក្នុង OneDrive ឬ SharePoint បានដែរ។ ដាក់ format ស្មើ pdf ហើយវាគាំទ្រ pptx, docx និង xlsx។'),
 ('graph', 4, 'checklist-pop', 'Graph: jpg Needs Width + Height · 2 MB Limit', ['format=jpg: width + height required', 'Max file size for conversion: 2 MB', 'No png option'],
  'Graph មាន format jpg ផងដែរ ប៉ុន្តែត្រូវដាក់ width និង height។ ហើយឯកសាររបស់វាបញ្ជាក់ថា file ធំបំផុតសម្រាប់ការបម្លែងគឺ ពីរ MB។ គ្មានជម្រើស png ទេ។'),
 ('design', 3, 'checklist-pop', 'Step 7 · Showing Slides in a Chat App', ['Thumbnails in the chat', 'Click → large viewer or PDF', 'Cache by file hash', 'Always offer the original file'],
  'ការរចនារបស់យើង៖ បង្ហាញរូបតូចៗក្នុង chat ចុចដើម្បីមើលធំ ឬបើក PDF។ រក្សាទុករូបភាពតាម hash របស់ file កុំបម្លែងម្តងទៀត ហើយផ្តល់ file ដើមជានិច្ច។'),
 ('example', 2, 'paper-cutout', 'Worked Example: Our 8-Slide Test Deck', ['PPTX → PDF → pdftoppm -r 150', '8 slides → 8 PNG files, 2000×1125'],
  'ឧទាហរណ៍ពីការសាកល្បងរបស់យើង៖ ស្លាយប្រាំបីទំព័រ បម្លែងទៅ PDF ហើយ pdftoppm មួយរយហាសិប DPI។ លទ្ធផល file PNG ប្រាំបី ទំហំពីរពាន់ គុណ មួយពាន់មួយរយម្ភៃប្រាំ។'),
 ('limits', 5, 'checklist', 'Limitation · Each Path Has a Catch', ['Direct PNG: one file in our test', 'Graph: 2 MB, file must be in OneDrive or SharePoint', 'ONLYOFFICE: check its licence'],
  'ដែនកំណត់៖ PNG ផ្ទាល់ពី LibreOffice ឱ្យតែ file មួយ ក្នុងការសាកល្បងរបស់យើង។ Graph កំណត់ត្រឹមពីរ MB ហើយ file ត្រូវនៅក្នុង OneDrive ឬ SharePoint។ ONLYOFFICE ត្រូវពិនិត្យ licence មុនប្រើ។'),
 ('limits', 4, 'checklist', 'Limitation · Images Are Static', ['No animations or transitions', 'Big decks = many files → cache them'],
  'ដែនកំណត់ទីពីរ៖ រូបភាពមិនមានចលនា ឬ transition ទេ។ ហើយស្លាយច្រើនទំព័រ បង្កើត file ច្រើន ដូច្នេះត្រូវមាន cache។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['Trusting direct PNG export without a test', 'Re-rendering the same file every time'],
  'កំហុសទូទៅពីរ។ មួយ ជឿលើ PNG ផ្ទាល់ ដោយមិនបានសាកល្បង។ ពីរ បម្លែង file ដដែលម្តងហើយម្តងទៀត ជំនួសឱ្យការប្រើ cache។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['PDF first, then pdftoppm', '-r 150 for screens', 'Alternatives: ONLYOFFICE, Graph', 'Cache, and keep the original'],
  'ចងចាំ៖ PDF មុន បន្ទាប់មក pdftoppm។ មួយរយហាសិប DPI សម្រាប់អេក្រង់។ មានជម្រើសផ្សេងដូចជា ONLYOFFICE និង Graph។ ប្រើ cache ហើយរក្សា file ដើម។'),
 ('quiz', 3, 'phone-mockup', 'Every Slide as PNG: Most Reliable Way?', ['A · --convert-to png', 'B · PDF, then pdftoppm', 'C · Graph format=png'],
  'សំណួរ៖ វិធីណាទុកចិត្តបំផុត ដើម្បីបានស្លាយគ្រប់ទំព័រជា PNG? A convert-to png ផ្ទាល់។ B PDF សិន បន្ទាប់មក pdftoppm។ C Graph format png។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · PDF, Then pdftoppm', ['One PNG per page', 'Direct PNG gave 1 file · Graph has no png'],
  'ចម្លើយគឺ B។ PDF សិន បន្ទាប់មក pdftoppm ឱ្យ PNG មួយក្នុងមួយទំព័រ។ PNG ផ្ទាល់ឱ្យតែ file មួយក្នុងការសាកល្បងរបស់យើង ហើយ Graph គ្មាន png ទេ។'),
 ('next', 5, 'headline-story-provisional', 'Next: What Breaks When LibreOffice Renders', ['Lesson 3.4'],
  'មេរៀនបន្ទាប់ យើងប្រៀបធៀប PowerPoint និង LibreOffice ដើម្បីមើលថា អ្វីខ្លះបង្ហាញខុសគ្នា។'),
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
(d / 'plan.py').write_text(f'# Lesson 3.3 · {title} · generated by scripts/prepare-avss-l10.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
PM, OO, MG, OUR = ('manpages.debian.org · pdftoppm(1), poppler-utils', 'api.onlyoffice.com · Conversion API',
                   'learn.microsoft.com · Microsoft Graph', 'Our test · LibreOffice 26.8.3 · Windows 11')
IMG = {'l04': ('pdftoppm-intro.png', PM), 'l05': ('pdftoppm-r.png', PM), 'l06': ('poc-direct.png', OUR), 'l07': ('oo-thumb.png', OO),
       'l08': ('graph-pdf.png', MG), 'l09': ('graph-2mb.png', MG), 'l11': ('poc-pages.png', OUR)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit code card, table or flow (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
w_in, h_in, dpi = 13.333, 7.5, 150
calc = {'slide_inches': [w_in, h_in], 'dpi': dpi, 'pixels': [round(w_in * dpi), round(h_in * dpi)],
        'measured_png_size': [2000, 1125], 'poc_slides': 8, 'poc_pngs_via_pdf': 8, 'poc_files_direct_png': 1,
        'graph_conversion_max_MB': 2, 'onlyoffice_thumbnail_first_default': True, 'pdftoppm_default_dpi': 150}
assert calc['pixels'] == calc['measured_png_size']
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
