"""AI Voice and Smart Slides · Lesson 3.2 · LibreOffice Headless on a Server (LESSON-PLANS.md L09, in order).
Facts: LibreOffice Help start parameters + PDF export options (help.libreoffice.org), unoserver README (github.com/unoconv/unoserver),
Gotenberg docs (LibreOffice convert route, configuration). Captured / re-read 2026-11-24; exact passages on screen.
"Keep unoserver on localhost", "one profile per worker" and the comparison table are our advice (labelled)."""
import json
from pathlib import Path

slug = 'lesson-3-2-libreoffice-headless'
d = Path('src/videos') / slug
title = 'LibreOffice Headless on a Server'
R = [
 ('title', 0, 'studio-reveal', 'No Screen, No Mouse — Can a Server Open PowerPoint?', ['LibreOffice headless'],
  'Server គ្មានអេក្រង់ គ្មាន mouse។ តើវាអាចបើក file PowerPoint ហើយបម្លែងវាបានដែរឬទេ? ថ្ងៃនេះ យើងរៀនប្រើ LibreOffice ដោយគ្មានអេក្រង់។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: The Slide Pipeline', ['LLM → JSON → python-pptx → renderer', 'Today: the renderer'],
  'មេរៀនមុន យើងឃើញខ្សែការងារ LLM ទៅ JSON ទៅ python-pptx។ ប៉ុន្តែ python-pptx មិនបង្កើតរូបភាពទេ។ ថ្ងៃនេះ យើងរៀនពី renderer គឺ LibreOffice។'),
 ('headless', 2, 'b-roll-overlay', 'Step 1 · Headless Mode', ['"without user interface"', 'Controlled by other programs'],
  'ឯកសារជំនួយ LibreOffice ពន្យល់ថា headless mode ដំណើរការកម្មវិធី ដោយគ្មាន user interface។ វាសមសម្រាប់ពេលកម្មវិធីផ្សេង បញ្ជាវា ដូចជា server របស់យើង។'),
 ('command', 3, 'paper-cutout', 'Step 2 · One Command', ['soffice --headless --convert-to pdf', '--outdir /out deck.pptx'],
  'Command សំខាន់មានតែមួយ៖ soffice dash dash headless dash dash convert-to pdf បន្ទាប់មកដាក់ dash dash outdir និងឈ្មោះ file។ LibreOffice បើក file បម្លែងជា PDF ហើយបិទវិញ។'),
 ('command', 2, 'b-roll-overlay', 'Step 3 · The Syntax', ['--convert-to Extension[:Filter[:Params]]', 'No --outdir → current folder'],
  'ទម្រង់ពេញគឺ convert-to បន្តដោយ extension ហើយអាចបន្ថែម filter និង parameters ក្រោយសញ្ញា colon។ បើគ្មាន outdir ទេ file ចេញនឹងនៅក្នុង folder ដែលយើងកំពុងនៅ។'),
 ('options', 4, 'zoom-portal', 'Step 4 · Filter + JSON Options for PDF', ['impress_pdf_Export', 'PageRange "2-5" · Quality · MaxImageResolution', 'ExportNotes · PDF/A'],
  'សម្រាប់ស្លាយ filter គឺ impress_pdf_Export។ យើងអាចផ្ញើ options ជា JSON ដូចជា PageRange ពីរដល់ប្រាំ គុណភាពរូបភាព resolution អតិបរមា ការនាំ notes ចេញ និង PDF/A។'),
 ('profile', 1, 'checklist-pop', 'Step 5 · Many Jobs at Once: One Profile Each', ['-env:UserInstallation=file:///tmp/lo-1', 'Common practice, not in the official docs'],
  'ពេលដំណើរការការងារច្រើនព្រមគ្នា worker នីមួយៗគួរមាន profile ផ្ទាល់ខ្លួន តាម option UserInstallation។ នេះជាការអនុវត្តទូទៅ មិនមែនក្នុងឯកសារផ្លូវការទេ។'),
 ('optA', 3, 'snap-zoom', 'Option a · soffice per File', ['Simplest: one command per file', 'Slow: LibreOffice starts every time'],
  'ជម្រើសទីមួយ៖ ហៅ soffice សម្រាប់ file នីមួយៗ។ ងាយស្រួលបំផុត ប៉ុន្តែយឺត ព្រោះ LibreOffice ត្រូវបើកឡើងវិញរាល់ដង។'),
 ('optB', 2, 'b-roll-overlay', 'Option b · unoserver: Keep LibreOffice Warm', ['Listener mode, no reload', 'CPU load lower by 50–75 %', '2–4× as many documents'],
  'ជម្រើសទីពីរ៖ unoserver រក្សា LibreOffice ឱ្យបើកជានិច្ច ហើយទទួលការងារតាម port។ README របស់វានិយាយថា វាបន្ថយ CPU ពីហាសិប ទៅចិតសិបប្រាំភាគរយ ពោលគឺបម្លែងបានពីរ ទៅបួនដងច្រើនជាង។'),
 ('optB', 4, 'frame-escape', 'unoserver Listens on Local Ports', ['XML-RPC: 127.0.0.1 port 2003', 'LibreOffice: 127.0.0.1 port 2002', 'Our advice: keep it on localhost'],
  'តាមលំនាំដើម unoserver ស្តាប់លើ 127.0.0.1 ប៉ោត ពីរពាន់បី និង LibreOffice ប៉ោត ពីរពាន់ពីរ។ ដំបូន្មានរបស់យើង៖ រក្សាវានៅលើ localhost កុំបើកឱ្យ internet ចូលបាន។'),
 ('optC', 2, 'b-roll-overlay', 'Option c · Gotenberg: An HTTP API in Docker', ['POST /forms/libreoffice/convert', 'Send the file, get a PDF back'],
  'ជម្រើសទីបី៖ Gotenberg ជា service ក្នុង Docker ដែលមាន HTTP API។ យើងផ្ញើ file ទៅ forms libreoffice convert ដោយ POST ហើយទទួល PDF មកវិញ។'),
 ('optC', 4, 'checklist-pop', 'Gotenberg Restarts LibreOffice Every 10 Conversions', ['libreoffice-restart-after: default 10', 'Plus queue, timeout and memory settings'],
  'Gotenberg ចាប់ផ្តើម LibreOffice ឡើងវិញ បន្ទាប់ពីការបម្លែងដប់ដង តាមលំនាំដើម ដើម្បីកុំឱ្យ memory កើនឡើង។ វាក៏មាន settings សម្រាប់ queue និង timeout ផងដែរ។'),
 ('optC', 1, 'snap-zoom', 'Use a Patched Gotenberg (≥ 8.34.0)', ['Two SSRF CVEs on the LibreOffice route', 'Chapter 4'],
  'ចំណាំ៖ Gotenberg ធ្លាប់មានចំណុចខ្សោយ SSRF ពីរ នៅលើ route LibreOffice។ ត្រូវប្រើកំណែ ប្រាំបីក្បៀសសាមសិបបួន ឬថ្មីជាង។ យើងនឹងរៀនលម្អិតក្នុងជំពូកទីបួន។'),
 ('deps', 3, 'checklist-pop', 'Step 6 · Dependencies', ['LibreOffice · poppler-utils · Python', 'Fonts: Carlito, Caladea, Noto, emoji, Khmer'],
  'អ្វីដែល server ត្រូវការ៖ LibreOffice, poppler-utils សម្រាប់បម្លែង PDF ទៅរូបភាព, Python និង fonts ដូចជា Carlito, Caladea, Noto, emoji និង font ខ្មែរ។ Font ក៏ជា dependency ដែរ។'),
 ('example', 2, 'paper-cutout', 'Worked Example: Choose a, b or c', ['a: simple, slow start', 'b: fast, you run it', 'c: HTTP API, Docker'],
  'តោះប្រៀបធៀប៖ ជម្រើស a ងាយ តែយឺត។ ជម្រើស b លឿន តែយើងត្រូវថែទាំ listener ខ្លួនឯង។ ជម្រើស c ជា HTTP API ក្នុង Docker ស្រួលដាក់ក្នុងប្រព័ន្ធធំ។ នេះជាការវាយតម្លៃរបស់យើង។'),
 ('limits', 5, 'checklist', 'Limitation · Cold Start and Upkeep', ['soffice per file starts slowly', 'A warm listener must be watched and restarted'],
  'ដែនកំណត់ទីមួយ៖ ការបើក soffice ម្តងៗ យឺត។ ចំណែក listener ដែលបើកជានិច្ច ត្រូវការការតាមដាន និងចាប់ផ្តើមឡើងវិញពេលខ្លះ។'),
 ('limits', 4, 'checklist', 'Limitation · Gaps in the Docs', ['One-profile-per-worker: practice, not official', 'Package names differ per Linux distro'],
  'ដែនកំណត់ទីពីរ៖ ច្បាប់ profile មួយក្នុង worker មួយ ជាការអនុវត្ត មិនមែនឯកសារផ្លូវការទេ ហើយឈ្មោះ package ខុសគ្នាតាម Linux នីមួយៗ។'),
 ('mistakes', 1, 'headline-story-provisional', 'Three Common Mistakes', ['Sharing one profile across parallel jobs', 'Exposing listener ports to the network', 'Forgetting fonts'],
  'កំហុសទូទៅបី។ មួយ ប្រើ profile តែមួយសម្រាប់ការងារព្រមគ្នា។ ពីរ បើក port របស់ listener ឱ្យ network ចូលបាន។ បី ភ្លេចដំឡើង fonts។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['One command: --headless --convert-to', 'JSON options for PDF', 'Three integrations: a · b · c', 'Fonts are dependencies too'],
  'ចងចាំ៖ command តែមួយ headless និង convert-to។ Options ជា JSON សម្រាប់ PDF។ ជម្រើសបី a, b, c។ ហើយ fonts ក៏ជា dependency ដែរ។'),
 ('quiz', 3, 'phone-mockup', 'Which Option Keeps LibreOffice Warm?', ['A · soffice per file', 'B · unoserver', 'C · pdftoppm'],
  'សំណួរ៖ ជម្រើសណា រក្សា LibreOffice ឱ្យបើកជានិច្ច? A soffice ម្តងមួយ file។ B unoserver។ C pdftoppm។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · unoserver', ['Listener mode: no reload per file', 'pdftoppm only turns PDF into images'],
  'ចម្លើយគឺ B unoserver។ វាប្រើ listener mode មិនបាច់បើក LibreOffice ឡើងវិញរាល់ file។ ឯ pdftoppm គ្រាន់តែបម្លែង PDF ទៅជារូបភាព ដែលយើងនឹងរៀនមេរៀនបន្ទាប់។'),
 ('next', 5, 'headline-story-provisional', 'Next: From Document to Image', ['Lesson 3.3'],
  'មេរៀនបន្ទាប់ យើងបម្លែងឯកសារ ទៅជារូបភាពសម្រាប់បង្ហាញក្នុង chat។'),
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
(d / 'plan.py').write_text(f'# Lesson 3.2 · {title} · generated by scripts/prepare-avss-l09.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
LO, UNO, GB = 'help.libreoffice.org · LibreOffice Help', 'github.com/unoconv/unoserver · README', 'gotenberg.dev · Gotenberg docs'
IMG = {'l03': ('lo-headless.png', LO), 'l04': ('lo-convert.png', LO), 'l09': ('uno-cpu.png', UNO), 'l10': ('uno-ports.png', UNO),
       'l11': ('gb-curl.png', GB), 'l12': ('gb-restart.png', GB)}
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
calc = {'unoserver_cpu_reduction_pct': [50, 75], 'unoserver_throughput_x': [2, 4], 'check': '1/(1-0.5)=2, 1/(1-0.75)=4',
        'unoserver_ports': {'xmlrpc': 2003, 'libreoffice': 2002, 'interface': '127.0.0.1'},
        'gotenberg_libreoffice_restart_after_default': 10, 'gotenberg_min_version': '8.34.0'}
assert 1 / (1 - 0.5) == 2 and 1 / (1 - 0.75) == 4
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
