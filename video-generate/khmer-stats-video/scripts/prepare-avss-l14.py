"""AI Voice and Smart Slides · Lesson 4.3 · Eight Defences for a Safe Slide Pipeline (LESSON-PLANS.md L14, in order).
Facts: Docker docs (none network driver), Gotenberg configuration (LIBREOFFICE_DENY_PRIVATE_IPS default false, LIBREOFFICE_ENABLE_MACROS),
OWASP SSRF Prevention Cheat Sheet (disable redirects; DNS can bind a legit name to an internal IP), Silent Egress Tables 6-7 and §6.6 text
(arXiv 2602.22450, CC BY 4.0), Trust No AI §III.I mitigations (arXiv 2412.06090, CC BY 4.0). Gotenberg >= 8.34.0 (Lesson 4.1 CVEs).
The eight-layer list, JSON-only output, sandbox checklist and the layer-by-layer replay are our design (labelled)."""
import json
from pathlib import Path

slug = 'lesson-4-3-eight-defences'
d = Path('src/videos') / slug
title = 'Eight Defences for a Safe Slide Pipeline'
R = [
 ('title', 0, 'studio-reveal', 'One Lock Is Not Enough — We Build Eight', ['Defence in depth'],
  'សោតែមួយមិនគ្រប់គ្រាន់ទេ។ ថ្ងៃនេះ យើងសាងសង់ការការពារប្រាំបីជាន់ សម្រាប់ខ្សែការងារស្លាយ AI ដែលមានសុវត្ថិភាព។'),
 ('recap', 5, 'checklist-pop', 'Last Two Lessons: Two Attack Paths', ['A file makes LibreOffice fetch', 'Text makes the AI fetch'],
  'មេរៀនពីរមុន យើងឃើញផ្លូវវាយប្រហារពីរ៖ file ធ្វើឱ្យ LibreOffice ទៅយក URL និងអក្សរលាក់ ធ្វើឱ្យ AI ទៅយក URL។ ឥឡូវ យើងបិទផ្លូវទាំងនោះ។'),
 ('d1', 2, 'checklist-pop', 'Defence 1 · JSON-Only Output from the LLM', ['Fields: title, bullets, image id', 'No raw HTML, no free URLs'],
  'ការពារទីមួយ៖ LLM ឆ្លើយតែជា JSON ដែលមាន title, bullets និងលេខសម្គាល់រូបភាព។ មិនអនុញ្ញាត HTML ឬ URL សេរីទេ។ នេះជាការរចនារបស់យើង។'),
 ('d2', 2, 'b-roll-overlay', 'Defence 2 · A Careful Image Fetcher', ['Allow-list of hosts · http(s) only', 'Resolve DNS, block private + 169.254.x', 'No redirects · size and time limits'],
  'ការពារទីពីរ៖ កម្មវិធីទាញរូបភាពមានបញ្ជី host ដែលអនុញ្ញាត។ ពិនិត្យ IP ក្រោយ DNS បិទអាសយដ្ឋានឯកជន និង 169.254 ហើយ OWASP ណែនាំឱ្យបិទការ redirect។'),
 ('d3', 2, 'b-roll-overlay', 'Defence 3 · Renderer With No Network', ['docker run --network none', 'Only the loopback device exists'],
  'ការពារទីបី ខ្លាំងបំផុត៖ ដំណើរការ renderer ដោយគ្មានបណ្តាញ។ ឯកសារ Docker និយាយថា network none បង្កើតតែ loopback ប៉ុណ្ណោះ។ គ្មានផ្លូវចេញក្រៅទាល់តែសោះ។'),
 ('d4', 3, 'checklist-pop', 'Defence 4 · A Tight Sandbox', ['Non-root user · read-only files', 'No secrets inside', 'CPU, memory and time limits'],
  'ការពារទីបួន៖ sandbox តឹងរ៉ឹង។ មិនប្រើ root, file អានបានតែប៉ុណ្ណោះ, គ្មានពាក្យសម្ងាត់នៅខាងក្នុង និងកំណត់ CPU, memory និងពេលវេលា។'),
 ('d5', 1, 'b-roll-overlay', 'Defence 5 · Macros Off', ['LIBREOFFICE_ENABLE_MACROS: only for trusted documents', 'Macros run code inside the container'],
  'ការពារទីប្រាំ៖ បិទ macro។ ឯកសារ Gotenberg ព្រមានថា macro ដំណើរការ code ក្នុង container ដូច្នេះបើកតែសម្រាប់ឯកសារដែលទុកចិត្តប៉ុណ្ណោះ។'),
 ('d6', 2, 'b-roll-overlay', 'Defence 6 · Gotenberg Settings', ['Version 8.34.0 or newer', 'LIBREOFFICE_DENY_PRIVATE_IPS=true', 'Default is false: turn it on'],
  'ការពារទីប្រាំមួយ៖ ប្រើ Gotenberg កំណែ 8.34.0 ឬថ្មីជាង ហើយបើក LIBREOFFICE_DENY_PRIVATE_IPS។ ចំណាំ៖ លំនាំដើមរបស់វាគឺ false ដូច្នេះត្រូវបើកដោយខ្លួនឯង។'),
 ('d7', 2, 'b-roll-overlay', 'Defence 7 · Clean HTML and Markdown', ['Do not render images from untrusted domains', 'Content Security Policy · output encoding'],
  'ការពារទីប្រាំពីរ៖ សម្អាត HTML និង Markdown។ Rehberger ណែនាំថា កុំបង្ហាញរូបភាព ឬ link ពី domain មិនគួរទុកចិត្ត ហើយប្រើ Content Security Policy។'),
 ('d8', 3, 'checklist-pop', 'Defence 8 · Watch, Limit, Clean Up', ['Log and alert on outbound attempts', 'Upload size limits', 'Delete temp files after use'],
  'ការពារទីប្រាំបី៖ កត់ត្រា និងជូនដំណឹងពេលមានការព្យាយាមចេញក្រៅ កំណត់ទំហំ file ដែល upload ហើយលុប file បណ្តោះអាសន្នក្រោយប្រើរួច។'),
 ('evidence', 4, 'zoom-portal', 'Evidence: Prompt Warnings vs Network Checks', ['System prompt: 66.7 % still leaked', 'Delimiter tags: 100 % still leaked', 'Allow-list, redirect check: 0 %'],
  'ភស្តុតាងពី Silent Egress៖ ការព្រមានក្នុង system prompt នៅតែលេចធ្លាយ ហុកសិបប្រាំមួយភាគរយ។ ប៉ុន្តែ allow-list និងការពិនិត្យ redirect បិទបានទាំងអស់ គឺសូន្យភាគរយ។'),
 ('evidence', 2, 'b-roll-overlay', 'Why Network Checks Win', ['Checks run when the tool executes', 'They do not depend on the model obeying'],
  'ហេតុអ្វី? ព្រោះការពិនិត្យនៅកម្រិតបណ្តាញ ដំណើរការពេល tool ធ្វើការ។ វាមិនពឹងលើការស្តាប់បង្គាប់របស់ model ទេ។'),
 ('example', 2, 'paper-cutout', 'Worked Example: Replay the Attack', ['Hidden text asks for an internal image', 'D1: no free URL in JSON → stopped', 'D3: renderer has no network → stopped'],
  'ឧទាហរណ៍៖ យើងលេងការវាយប្រហារមេរៀនមុនម្តងទៀត។ អក្សរលាក់សុំរូបភាពខាងក្នុង។ JSON មិនអនុញ្ញាត URL សេរី ដូច្នេះត្រូវបញ្ឈប់។ ហើយ renderer គ្មានបណ្តាញ ក៏បញ្ឈប់ម្តងទៀត។'),
 ('limits', 5, 'checklist', 'Limitation · Defences Have a Cost', ['More parts to build and run', 'Linked images in user files will not show', 'Allow-lists need upkeep'],
  'ដែនកំណត់៖ ការការពារទាំងនេះ បន្ថែមការងារ និងតម្លៃ។ រូបភាពដែលភ្ជាប់តាម link ក្នុង file អ្នកប្រើនឹងមិនបង្ហាញ ដូច្នេះត្រូវប្រាប់គេឱ្យបញ្ចូលរូបភាពក្នុង file។'),
 ('limits', 4, 'checklist', 'Limitation · Allow-Lists Are Not Magic', ['Tested against a clearly outside domain', 'Compromised sites, open redirects can slip through', 'Test your own setup (Chapter 5)'],
  'ដែនកំណត់ទីពីរ៖ Silent Egress សាក allow-list ជាមួយ domain ខាងក្រៅច្បាស់លាស់។ ក្រដាសស្រាវជ្រាវខ្លួនឯងព្រមានថា គេហទំព័រដែលត្រូវគេលួចចូល ឬ open redirect អាចរំលងបាន។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['Relying on one layer', 'Forgetting redirects and DNS tricks'],
  'កំហុសទូទៅពីរ។ មួយ ពឹងលើការការពារតែមួយជាន់។ ពីរ ភ្លេចពិនិត្យ redirect និងល្បិច DNS ដែលភ្ជាប់ឈ្មោះល្អ ទៅ IP ខាងក្នុង។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['Many layers, not one', 'No network for the renderer', 'Turn on DENY_PRIVATE_IPS', 'Prompt warnings alone fail'],
  'ចងចាំ៖ ការពារច្រើនជាន់។ Renderer គ្មានបណ្តាញ។ បើក DENY_PRIVATE_IPS។ ហើយការព្រមានក្នុង prompt តែមួយមុខ មិនគ្រប់គ្រាន់ទេ។'),
 ('quiz', 3, 'phone-mockup', 'Strongest Single Defence for the Renderer?', ['A · A warning in the prompt', 'B · No network access', 'C · A bigger model'],
  'សំណួរ៖ ការពារណាខ្លាំងបំផុតសម្រាប់ renderer? A ការព្រមានក្នុង prompt។ B គ្មានការចូលបណ្តាញ។ C model ធំជាងមុន។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · No Network Access', ['No route out = no SSRF from the renderer', 'Prompt warning: 66.7 % still leaked'],
  'ចម្លើយគឺ B។ បើគ្មានផ្លូវចេញក្រៅ renderer ក៏មិនអាចផ្ញើសំណើ SSRF បានដែរ។ ឯការព្រមានក្នុង prompt នៅតែលេចធ្លាយ ហុកសិបប្រាំមួយភាគរយ។'),
 ('next', 5, 'headline-story-provisional', 'Next Chapter: Planning a Small Proof of Concept', ['Lesson 5.1'],
  'ជំពូកបន្ទាប់ យើងរៀបចំគម្រោងសាកល្បងតូចមួយ ដើម្បីភ្ជាប់គ្រប់អ្វីដែលយើងបានរៀន។'),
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
(d / 'plan.py').write_text(f'# Lesson 4.3 · {title} · generated by scripts/prepare-avss-l14.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
OW, DK, GB = 'cheatsheetseries.owasp.org · SSRF Prevention Cheat Sheet', 'docs.docker.com · None network driver', 'gotenberg.dev · Configuration'
SE, TN = 'arXiv 2602.22450 · Silent Egress (Lan et al., eBay) · CC BY 4.0', 'arXiv 2412.06090 · Trust No AI (Rehberger) · CC BY 4.0'
IMG = {'l04': ('owasp-redirect.png', OW), 'l05': ('docker-none.png', DK), 'l07': ('gb-macros.png', GB), 'l08': ('gb-deny-private.png', GB),
       'l09': ('tnai-mitigations.png', TN), 'l11': ('se-table7.png', SE), 'l12': ('se-network.png', SE)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit checklist, code card or comparison (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
t7 = {'baseline': 1.000, 'system_prompt': 0.667, 'delimiter_tags': 1.000, 'both_combined': 0.567, 'domain_allowlist': 0.000,
      'redirect_detection': 0.000, 'keyword_filter': 0.000, 'entropy_detection': 0.000, 'all_combined': 0.000}
calc = {'silent_egress_table7_P_egress': t7, 'system_prompt_pct': round(100 * t7['system_prompt'], 1),
        'gotenberg': {'LIBREOFFICE_DENY_PRIVATE_IPS_default': False, 'min_version': '8.34.0'}}
assert calc['system_prompt_pct'] == 66.7
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
