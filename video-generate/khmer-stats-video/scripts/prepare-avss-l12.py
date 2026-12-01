"""AI Voice and Smart Slides · Lesson 4.1 · What Is SSRF? A Real Converter Attack (LESSON-PLANS.md L12, in order).
Facts: GitHub advisories GHSA-rm4c-xj6x-49mw (CVE-2026-42591) and GHSA-2mrg-35hw-x3x9 (CVE-2026-55229) for gotenberg/gotenberg,
OSV entries for both CVEs (CVSS, fixed versions), Intigriti PDF-generator guide (HTML injection → SSRF). Opened 2026-11-24/25.
Defensive lesson: no payloads on screen or in narration. Say "blind SSRF" and "limited, image-only file disclosure"; never "read any file".
Advisory dates differ between GitHub and OSV: dates are not narrated. Receptionist analogy is ours (labelled)."""
import json
from pathlib import Path

slug = 'lesson-4-1-what-is-ssrf'
d = Path('src/videos') / slug
title = 'What Is SSRF? A Real Converter Attack'
R = [
 ('title', 0, 'studio-reveal', 'One Uploaded File, Your Server Makes the Request', ['SSRF'],
  'តើការ upload file មួយ អាចធ្វើឱ្យ server របស់យើង ផ្ញើសំណើទៅកន្លែងដែលមនុស្សចម្លែកជ្រើសរើសបានទេ? ថ្ងៃនេះ យើងរៀនពី SSRF និងករណីពិតមួយ។'),
 ('recap', 5, 'checklist-pop', 'Chapter 3 Recap: The Converter', ['Upload → LibreOffice → PDF → PNG', 'Today: how a converter is attacked'],
  'ជំពូកមុន យើងបង្កើត converter ដែលបម្លែង file ទៅជា PDF និងរូបភាព។ ជំពូកនេះ យើងរៀនពីរបៀបដែលគេវាយប្រហារ converter ហើយការពារវា។'),
 ('define', 2, 'zoom-portal', 'Step 1 · What Is SSRF?', ['Server-Side Request Forgery', 'The attacker chooses the address', 'YOUR server sends the request'],
  'SSRF មកពី Server-Side Request Forgery។ អ្នកវាយប្រហារជ្រើសរើសអាសយដ្ឋាន ប៉ុន្តែ server របស់យើង ជាអ្នកផ្ញើសំណើទៅកាន់អាសយដ្ឋាននោះ។'),
 ('why', 2, 'b-roll-overlay', 'Step 2 · Why a Server Is Special', ['Internal services: localhost, 10.x, 192.168.x', 'Cloud metadata: 169.254.169.254', 'Things the internet cannot reach'],
  'ហេតុអ្វី server ពិសេស? វាអាចចូលទៅ service ខាងក្នុង ដូចជា localhost និងបណ្តាញឯកជន ព្រមទាំង cloud metadata នៅ 169.254.169.254 ដែលមនុស្សខាងក្រៅចូលមិនបាន។'),
 ('analogy', 3, 'paper-cutout', 'Step 3 · An Analogy', ['A visitor cannot open the locked office', 'The receptionist can', 'SSRF = tricking the receptionist'],
  'ឧបមាថា ភ្ញៀវម្នាក់មិនអាចចូលបន្ទប់ការិយាល័យដែលចាក់សោបានទេ ប៉ុន្តែអ្នកទទួលភ្ញៀវអាចចូលបាន។ SSRF គឺបោកអ្នកទទួលភ្ញៀវ ឱ្យបើកទ្វារជំនួស។ នេះជាការប្រៀបធៀបរបស់យើង។'),
 ('links', 2, 'checklist-pop', 'Step 4 · Documents Can Point Outside', ['A document can link an image by URL', 'LibreOffice loads it during conversion'],
  'ឯកសារ Office អាចភ្ជាប់រូបភាពតាម link ជំនួសឱ្យការដាក់រូបភាពក្នុង file។ ពេលបម្លែង LibreOffice ទៅយករូបភាពនោះដោយខ្លួនឯង។'),
 ('case1', 2, 'b-roll-overlay', 'Case 1 · CVE-2026-42591 (Gotenberg)', ['SSRF filters covered only Gotenberg\'s Go code', 'LibreOffice fetched URLs on its own', 'CVSS 8.2 · fixed in 8.32.0'],
  'ករណីទីមួយ CVE-2026-42591 ក្នុង Gotenberg។ តម្រង SSRF ការពារតែសំណើរបស់ Go code ប៉ុណ្ណោះ។ ឯ LibreOffice ទៅយក URL ដោយខ្លួនឯង ហើយរំលងតម្រងទាំងស្រុង។'),
 ('case2', 2, 'b-roll-overlay', 'Case 2 · CVE-2026-55229, Default Configuration', ['Crafted DOCX → /forms/libreoffice/convert', 'Gotenberg 8.33.0, default settings', 'CVSS 7.5 · fixed in 8.34.0'],
  'ករណីទីពីរ CVE-2026-55229។ អ្នកស្រាវជ្រាវបានរកឃើញថា file DOCX ពិសេស អាចធ្វើឱ្យ Gotenberg កំណែ 8.33.0 ផ្ញើសំណើចេញក្រៅ ទោះបីប្រើ settings លំនាំដើមក៏ដោយ។'),
 ('case2', 4, 'zoom-portal', 'Blind SSRF: No Response Comes Back', ['The attacker does not see the reply', 'Still useful to map the internal network'],
  'វាជា blind SSRF មានន័យថា អ្នកវាយប្រហារមិនឃើញចម្លើយទេ។ ប៉ុន្តែវានៅតែអាចប្រើស្វែងរក service ក្នុងបណ្តាញខាងក្នុងបាន។'),
 ('case2', 1, 'snap-zoom', 'Limited, Image-Only File Disclosure', ['Only files LibreOffice can load as images', 'Not "read any file"'],
  'ម្យ៉ាងទៀត វាអាចបង្ហាញ file ក្នុងម៉ាស៊ីនបានតិចតួច គឺតែ file ដែល LibreOffice អាចបើកជារូបភាពបានប៉ុណ្ណោះ មិនមែនអាន file ណាក៏បាននោះទេ។'),
 ('filters', 3, 'checklist-pop', 'Step 7 · Why the App Filter Failed', ['The app checked ITS OWN requests', 'LibreOffice made separate requests', 'Nobody checked those'],
  'ហេតុអ្វីតម្រងបរាជ័យ? កម្មវិធីពិនិត្យតែសំណើរបស់ខ្លួនឯង ប៉ុន្តែ LibreOffice ផ្ញើសំណើដាច់ដោយឡែក ដែលគ្មាននរណាពិនិត្យ។'),
 ('network', 1, 'headline-story-provisional', 'Step 8 · Protect at the Network Level', ['Block the converter\'s outbound traffic', 'Details: Lesson 4.3'],
  'មេរៀនសំខាន់៖ ត្រូវការពារនៅកម្រិតបណ្តាញ គឺបិទមិនឱ្យ converter ផ្ញើសំណើចេញក្រៅ មិនមែនពឹងលើ code តែមួយមុខទេ។ យើងនឹងរៀនលម្អិតក្នុងមេរៀន 4.3។'),
 ('html', 2, 'b-roll-overlay', 'Step 9 · HTML-to-PDF Renderers Too', ['User input in an HTML template', '→ HTML injection → SSRF, local file disclosure'],
  'មិនមែនតែ LibreOffice ទេ។ កម្មវិធីបម្លែង HTML ទៅ PDF ក៏ងាយរងគ្រោះដែរ បើយកអក្សររបស់អ្នកប្រើដាក់ក្នុង HTML ដោយមិនសម្អាត វាអាចក្លាយជា SSRF។'),
 ('example', 2, 'paper-cutout', 'Worked Example: The Request Path', ['1 · Upload a document', '2 · Converter opens it', '3 · LibreOffice requests an internal address', '4 · The server, not the attacker, made the call'],
  'ឧទាហរណ៍៖ មួយ អ្នកវាយប្រហារ upload ឯកសារ។ ពីរ converter បើកវា។ បី LibreOffice ផ្ញើសំណើទៅអាសយដ្ឋានខាងក្នុង។ បួន គឺ server ជាអ្នកផ្ញើ មិនមែនអ្នកវាយប្រហារទេ។'),
 ('limits', 5, 'checklist', 'Limitation · What We Can and Cannot Say', ['Facts from GitHub advisories + OSV', 'Dates differ between sources: not used', 'Only image-loadable files leak'],
  'ដែនកំណត់៖ ព័ត៌មានទាំងនេះមកពី GitHub advisories និង OSV។ កាលបរិច្ឆេទខុសគ្នារវាងប្រភព ដូច្នេះយើងមិននិយាយ។ ហើយ file ដែលលេចធ្លាយ មានតែប្រភេទរូបភាពប៉ុណ្ណោះ។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['"A private-IP check in my code is enough"', 'Trusting uploaded files'],
  'កំហុសទូទៅពីរ។ មួយ គិតថាការពិនិត្យ IP ក្នុង code គឺគ្រប់គ្រាន់។ ពីរ ទុកចិត្ត file ដែលអ្នកប្រើ upload មក។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['SSRF: your server makes the request', 'Documents can fetch URLs', 'Two real Gotenberg CVEs', 'Fix at the network level'],
  'ចងចាំ៖ SSRF គឺ server របស់យើងជាអ្នកផ្ញើសំណើ។ ឯកសារអាចទៅយក URL បាន។ Gotenberg មាន CVE ពិតពីរ។ ហើយត្រូវការពារនៅកម្រិតបណ្តាញ។'),
 ('quiz', 3, 'phone-mockup', 'Why Did the First Filter Fail?', ['A · LibreOffice made its own requests', 'B · A weak password', 'C · The server was too slow'],
  'សំណួរ៖ ហេតុអ្វីតម្រង SSRF ដំបូងរបស់ Gotenberg បរាជ័យ? A LibreOffice ផ្ញើសំណើដោយខ្លួនឯង។ B ពាក្យសម្ងាត់ខ្សោយ។ C server យឺតពេក។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'A · LibreOffice Made Its Own Requests', ['The filter covered only the Go code', '"completely bypassing the SSRF filters"'],
  'ចម្លើយគឺ A។ តម្រងការពារតែ Go code ប៉ុណ្ណោះ ឯ LibreOffice ទៅយក URL ដោយខ្លួនឯង ដូច្នេះវារំលងតម្រងទាំងស្រុង។'),
 ('next', 5, 'headline-story-provisional', 'Next: SSRF in an AI Slide Chatbot', ['Lesson 4.2'],
  'មេរៀនបន្ទាប់ យើងមើលថា SSRF អាចកើតឡើងយ៉ាងដូចម្តេច នៅក្នុង chatbot AI ដែលបង្កើតស្លាយ។'),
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
(d / 'plan.py').write_text(f'# Lesson 4.1 · {title} · generated by scripts/prepare-avss-l12.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
G1, G2, IG = ('github.com/gotenberg · GHSA-rm4c-xj6x-49mw (CVE-2026-42591)', 'github.com/gotenberg · GHSA-2mrg-35hw-x3x9 (CVE-2026-55229)',
              'intigriti.com · Exploiting PDF generators (SSRF guide)')
IMG = {'l04': ('ghsa-impact.png', G1), 'l07': ('ghsa-bypass.png', G1), 'l08': ('ghsa-default.png', G2), 'l09': ('ghsa-blind.png', G2),
       'l10': ('ghsa-limited.png', G2), 'l13': ('intigriti-html.png', IG)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit flow, comparison or key-point card (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'CVE-2026-42591': {'ghsa': 'GHSA-rm4c-xj6x-49mw', 'cvss': 8.2, 'affected': '<= 8.31.0', 'fixed': '8.32.0', 'cwe': 'CWE-918'},
        'CVE-2026-55229': {'ghsa': 'GHSA-2mrg-35hw-x3x9', 'cvss': 7.5, 'reproduced_on': '8.33.0 default configuration', 'fixed': '8.34.0', 'cwe': 'CWE-918',
                           'cvss_vector': 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N'},
        'imds_address': '169.254.169.254', 'dates': 'not narrated (GitHub and OSV differ)'}
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
