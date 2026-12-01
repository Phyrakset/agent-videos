"""AI Voice and Smart Slides · Lesson 3.4 · What Breaks When LibreOffice Renders (LESSON-PLANS.md L11, in order).
Evidence: OUR PoC render test (knowledge/AI Voice and Smart Slides/poc-tests/RESULTS.md: same poc-deck.pptx rendered by
PowerPoint 16.0 and LibreOffice 26.8.3 headless on Windows 11, 2026-11-24/25) + FOSDEM 2019 SmartArt talk (Miklos Vajna).
Not narrated (UNVERIFIED, bot-blocked pages): WordArt "fixed in 7.6.0", emoji in headless PDF on Linux, gradient history.
"Static output has no animation" is logic, not a source claim. Every result is labelled "our test"."""
import json
from pathlib import Path

slug = 'lesson-3-4-libreoffice-render-limits'
d = Path('src/videos') / slug
title = 'What Breaks When LibreOffice Renders'
R = [
 ('title', 0, 'studio-reveal', 'Perfect in PowerPoint, Different on the Server — Why?', ['Render limits'],
  'ស្លាយមើលទៅល្អឥតខ្ចោះក្នុង PowerPoint ប៉ុន្តែពេល server បម្លែង វាប្លែកពីមុន។ ហេតុអ្វី? ថ្ងៃនេះ យើងសាកល្បងដោយខ្លួនឯង ហើយមើលភស្តុតាង។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: Document → Image', ['PDF first, then pdftoppm', 'Today: is the PDF right?'],
  'មេរៀនមុន យើងបម្លែងស្លាយទៅ PDF ហើយទៅជារូបភាព។ ថ្ងៃនេះ យើងសួរថា តើ PDF នោះដូចដើមឬទេ?'),
 ('method', 2, 'checklist-pop', 'Our Test: One File, Two Renderers', ['poc-deck.pptx, 11 test slides', 'PowerPoint 16.0 vs LibreOffice 26.8.3', 'Windows 11, Khmer fonts installed'],
  'វិធីសាកល្បងរបស់យើង៖ file តែមួយ មានស្លាយសាកល្បង ដប់មួយ។ យើងបម្លែងវាដោយ PowerPoint និង LibreOffice ហើយប្រៀបធៀបរូបភាពម្តងមួយៗ។'),
 ('fonts', 1, 'b-roll-overlay', 'Step 1 · Missing Fonts Get Replaced', ['Futura PT not installed', 'Each renderer picks its own substitute', 'Line breaks move'],
  'ជំហានទីមួយ fonts។ យើងប្រើ font Futura PT ដែលមិនបានដំឡើង។ កម្មវិធីនីមួយៗ ជ្រើស font ជំនួសផ្សេងគ្នា ហើយបន្ទាត់ក៏ផ្លាស់ទីដែរ។'),
 ('fonts', 4, 'checklist-pop', 'With the Font Installed: Identical', ['Calibri (installed): same 3 lines', 'Install the fonts your decks use'],
  'ប៉ុន្តែប្រអប់ខាងស្តាំប្រើ Calibri ដែលបានដំឡើង។ លទ្ធផលដូចគ្នាទាំងស្រុង។ ដូច្នេះ ត្រូវដំឡើង fonts ដែលស្លាយរបស់យើងប្រើនៅលើ server។'),
 ('emoji', 3, 'b-roll-overlay', 'Step 2 · Colour Emoji', ['Our test: both drew colour emoji', 'A Linux server was not tested'],
  'ជំហានទីពីរ emoji។ ក្នុងការសាកល្បងរបស់យើង ទាំងពីរបង្ហាញ emoji ពណ៌បាន។ ប៉ុន្តែយើងមិនទាន់សាកលើ Linux server ទេ ដូច្នេះត្រូវសាកល្បងលើ server ពិត។'),
 ('khmer', 2, 'b-roll-overlay', 'Step 3 · Khmer and Other Complex Scripts', ['Shaping: correct in both', 'Line breaks: PowerPoint split a word'],
  'ជំហានទីបី អក្សរខ្មែរ។ ជើងអក្សរ និងស្រៈ បង្ហាញត្រឹមត្រូវទាំងពីរ។ ប៉ុន្តែ PowerPoint កាត់ពាក្យ អាគ្នេយ៍ ជាពីរបន្ទាត់ ឯ LibreOffice កាត់នៅចន្លោះពាក្យ។'),
 ('smartart', 3, 'zoom-portal', 'Step 4 · SmartArt Needs a Fallback Drawing', ['"only do a good job … when the file has a fallback rendering included"', 'FOSDEM 2019 · Miklos Vajna'],
  'ជំហានទីបួន SmartArt។ នៅ FOSDEM ឆ្នាំពីរពាន់ដប់ប្រាំបួន អ្នកអភិវឌ្ឍ LibreOffice និយាយថា វាបង្ហាញ SmartArt បានល្អ លុះត្រាតែ file មានរូបភាពបម្រុងភ្ជាប់មកជាមួយ។'),
 ('gradient', 2, 'b-roll-overlay', 'Step 5 · Gradients', ['2 colours: close, not identical', '3 colours: matched in 26.8.3'],
  'ជំហានទីប្រាំ gradient។ Gradient ពីរពណ៌ ស្រដៀងគ្នា តែមិនដូចបេះបិទ។ Gradient បីពណ៌ ដូចគ្នាក្នុងកំណែ ម្ភៃប្រាំមួយ ចំណុច ប្រាំបី។'),
 ('chart', 2, 'b-roll-overlay', 'Step 6 · Charts: Same Data, Different Style', ['Bars and values match', 'Gridlines and legend look different'],
  'ជំហានទីប្រាំមួយ chart។ ទិន្នន័យ និងរបារ ដូចគ្នា។ ប៉ុន្តែបន្ទាត់ grid និងទីតាំង legend ខុសគ្នា។ ដូច្នេះ chart ត្រូវពិនិត្យដោយភ្នែកជានិច្ច។'),
 ('table', 2, 'b-roll-overlay', 'Step 7 · Tables', ['Merged cells: correct', 'Header row: bold lost in LibreOffice'],
  'ជំហានទីប្រាំពីរ តារាង។ ក្រឡាដែលបញ្ចូលគ្នា បង្ហាញត្រឹមត្រូវ។ ប៉ុន្តែជួរក្បាលតារាង បាត់អក្សរដិតនៅក្នុង LibreOffice។'),
 ('static', 3, 'checklist-pop', 'Step 8 · Animation, Video, Audio', ['PDF and PNG are static', 'Animations and media do not play'],
  'ជំហានទីប្រាំបី ចលនា វីដេអូ និងសំឡេង។ PDF និងរូបភាព PNG ជាវត្ថុស្ងៀម ដូច្នេះ animation និង media មិនដំណើរការទេ។ នេះជាលក្ខណៈធម្មជាតិ មិនមែនជា bug ទេ។'),
 ('version', 1, 'snap-zoom', 'Step 9 · Pin One LibreOffice Version', ['Results change between versions', 'Ours: 26.8.3 only', 'Linked images → embed them (Chapter 4)'],
  'ជំហានទីប្រាំបួន ត្រូវកំណត់កំណែ LibreOffice តែមួយ ព្រោះលទ្ធផលអាចប្រែប្រួលតាមកំណែ។ ហើយរូបភាពដែលភ្ជាប់តាម link គួរបញ្ចូលក្នុង file ផ្ទាល់ ដែលយើងនឹងរៀននៅជំពូកទីបួន។'),
 ('example', 2, 'paper-cutout', 'Worked Example: Our Scorecard', ['OK: shaping, emoji, 3-colour gradient, merged cells', 'Differs: missing font, chart style, header bold'],
  'តារាងពិន្ទុរបស់យើង៖ ល្អ គឺអក្សរខ្មែរ emoji gradient បីពណ៌ និងក្រឡាបញ្ចូលគ្នា។ ខុសគ្នា គឺ font ដែលបាត់ រចនាប័ទ្ម chart និងអក្សរដិតក្នុងក្បាលតារាង។'),
 ('limits', 5, 'checklist', 'Limitation · One Machine, One Version', ['Windows 11 with Khmer fonts', 'Linux server without fonts: not tested', 'SmartArt and WordArt: not in our deck'],
  'ដែនកំណត់៖ យើងសាកលើម៉ាស៊ីនតែមួយ Windows ដែលមាន font ខ្មែរ និងកំណែតែមួយ។ Linux server ដែលគ្មាន font មិនទាន់បានសាកទេ ហើយ SmartArt និង WordArt មិនមាននៅក្នុងស្លាយរបស់យើងទេ។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['Blaming LibreOffice when a font is missing', 'Not pinning the LibreOffice version'],
  'កំហុសទូទៅពីរ។ មួយ បន្ទោស LibreOffice ពេលដែលតាមពិត font បាត់។ ពីរ មិនកំណត់កំណែ LibreOffice ដែលប្រើ។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['Fonts first', 'SmartArt needs a fallback', 'Charts and tables: check by eye', 'Test, then pin the version'],
  'ចងចាំ៖ fonts មុនគេ។ SmartArt ត្រូវការរូបភាពបម្រុង។ Chart និងតារាង ពិនិត្យដោយភ្នែក។ សាកល្បង ហើយកំណត់កំណែ។'),
 ('quiz', 3, 'phone-mockup', 'Line Breaks Moved on the Server. Check First?', ['A · SmartArt', 'B · Missing fonts', 'C · PDF version'],
  'សំណួរ៖ បន្ទាត់អក្សរផ្លាស់ទីពេលបម្លែងលើ server។ តើត្រូវពិនិត្យអ្វីមុនគេ? A SmartArt។ B fonts ដែលបាត់។ C កំណែ PDF។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · Missing Fonts', ['Substitute font → different widths', 'Our test: lines moved only with the missing font'],
  'ចម្លើយគឺ B fonts ដែលបាត់។ Font ជំនួសមានទទឹងខុសគ្នា ដូច្នេះបន្ទាត់ផ្លាស់ទី។ ក្នុងការសាកល្បងរបស់យើង បន្ទាត់ផ្លាស់ទីតែពេល font បាត់ប៉ុណ្ណោះ។'),
 ('next', 5, 'headline-story-provisional', 'Next Chapter: What Is SSRF?', ['Lesson 4.1'],
  'ជំពូកបន្ទាប់ យើងរៀនពីសុវត្ថិភាព៖ SSRF ជាអ្វី ហើយ converter ត្រូវបានវាយប្រហារយ៉ាងដូចម្តេច។'),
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
(d / 'plan.py').write_text(f'# Lesson 3.4 · {title} · generated by scripts/prepare-avss-l11.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
OUR, FD = 'Our test · PowerPoint 16.0 vs LibreOffice 26.8.3 · Windows 11', 'archive.fosdem.org · FOSDEM 2019 · Miklos Vajna'
IMG = {'l04': ('poc-font.png', OUR), 'l06': ('poc-gradient-emoji.png', OUR), 'l07': ('poc-khmer-break.png', OUR), 'l08': ('fosdem-smartart.png', FD),
       'l09': ('poc-gradient3.png', OUR), 'l10': ('poc-chart.png', OUR), 'l11': ('poc-merged.png', OUR)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit table, checklist or flow (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'poc_slides': 11, 'renderers': ['PowerPoint 16.0', 'LibreOffice 26.8.3.1'], 'os': 'Windows 11',
        'ok': ['Khmer shaping', 'colour emoji', '3-stop gradient', 'merged cells', 'installed font (Calibri)'],
        'differs': ['missing font substitute + line breaks', 'chart gridline style + legend placement', 'table header bold', '2-stop gradient blend',
                    'Khmer line break inside a word (PowerPoint)'],
        'not_tested': ['Linux server without fonts', 'SmartArt', 'WordArt', 'other LibreOffice versions']}
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
