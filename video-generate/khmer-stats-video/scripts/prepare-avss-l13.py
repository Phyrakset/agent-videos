"""AI Voice and Smart Slides · Lesson 4.2 · SSRF in an AI Slide Chatbot (LESSON-PLANS.md L13, in order).
Facts: Silent Egress (Lan, Kaul, Jones, Westrum; eBay; arXiv 2602.22450, CC BY 4.0): confused deputy + LLM-mediated SSRF, context flattening,
Table 3 (480 runs, 423 = 88.1 % egress, 95.0 % silent), single model qwen2.5:7b. Trust No AI (Rehberger, arXiv 2412.06090, CC BY 4.0) §III.B:
image-rendering exfiltration; vendors listed as "discovered and reported to vendors". HTML element names from Intigriti 2025 / Black Hills 2024.
Defensive lesson: element names only, no working payloads. The chatbot scenario is illustrative (labelled)."""
import json
from pathlib import Path

slug = 'lesson-4-2-ssrf-ai-chatbot'
d = Path('src/videos') / slug
title = 'SSRF in an AI Slide Chatbot'
R = [
 ('title', 0, 'studio-reveal', 'The Attacker Never Touches Your Server — the AI Does', ['LLM-mediated SSRF'],
  'អ្នកវាយប្រហារមិនបាច់ប៉ះ server របស់យើងទេ។ AI ធ្វើជំនួសគេ។ ថ្ងៃនេះ យើងមើលថា SSRF ចូលមកក្នុង chatbot បង្កើតស្លាយ តាមផ្លូវណាខ្លះ។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: SSRF', ['The attacker picks the address', 'Our server sends the request'],
  'មេរៀនមុន SSRF គឺអ្នកវាយប្រហារជ្រើសអាសយដ្ឋាន ប៉ុន្តែ server របស់យើងជាអ្នកផ្ញើសំណើ។ ថ្ងៃនេះ យើងបន្ថែម AI ចូលក្នុងរឿងនេះ។'),
 ('untrusted', 1, 'snap-zoom', 'Step 1 · LLM Output Is Untrusted Input', ['Treat it like text from a stranger', 'Check it before the renderer sees it'],
  'ច្បាប់ទីមួយ៖ អ្វីដែល LLM សរសេរចេញ ត្រូវចាត់ទុកដូចអក្សរពីមនុស្សចម្លែក។ ត្រូវពិនិត្យវាជានិច្ច មុនពេលផ្ញើទៅ renderer។'),
 ('injection', 2, 'b-roll-overlay', 'Step 2 · Prompt Injection and Context Flattening', ['Hidden instructions in a page, message or file', 'Untrusted text sits next to our instructions'],
  'ជំហានទីពីរ prompt injection។ ពាក្យបញ្ជាលាក់ អាចនៅក្នុងគេហទំព័រ សារ ឬឯកសារ។ ក្រដាសស្រាវជ្រាវ Silent Egress ហៅបញ្ហានេះថា context flattening ព្រោះអក្សរមិនគួរទុកចិត្ត នៅជាប់ពាក្យបញ្ជារបស់យើង។'),
 ('path1', 2, 'checklist-pop', 'Path 1 · The LLM Writes Markup That Fetches', ['img · iframe · link · CSS url · svg', 'The renderer loads the address'],
  'ផ្លូវទីមួយ៖ LLM សរសេរ HTML ឬ markup ដែលមាន img, iframe, link ឬ CSS url។ ពេល renderer បង្ហាញ វាទៅយកអាសយដ្ឋាននោះ ទោះជាអាសយដ្ឋានខាងក្នុងក៏ដោយ។'),
 ('path2', 2, 'b-roll-overlay', 'Path 2 · An "Image from URL" Tool', ['The model chooses the URL', 'Confused deputy · "LLM-mediated SSRF"'],
  'ផ្លូវទីពីរ៖ tool បន្ថែមរូបភាពពី URL ដែល model ជាអ្នកជ្រើស URL។ ក្រដាសស្រាវជ្រាវហៅវាថា confused deputy និង LLM-mediated SSRF។'),
 ('path3', 2, 'b-roll-overlay', 'Path 3 · Secrets Hidden in an Image URL', ['The LLM appends data to the image URL', 'The attacker\'s server receives it'],
  'ផ្លូវទីបី៖ LLM ភ្ជាប់ទិន្នន័យសម្ងាត់ទៅចុង URL របស់រូបភាព។ ពេលរូបភាពត្រូវបានទាញ ទិន្នន័យនោះធ្លាក់ទៅ server របស់អ្នកវាយប្រហារ។'),
 ('path3', 4, 'checklist-pop', 'Reported in Many Real Chat Apps', ['ChatGPT · Claude · Bing Chat · Bard', 'Vertex AI · NotebookLM · GitHub Copilot Chat …', 'Reported to the vendors'],
  'អ្នកស្រាវជ្រាវ Rehberger រកឃើញ ហើយរាយការណ៍បញ្ហានេះ ទៅក្រុមហ៊ុនជាច្រើន ដូចជា ChatGPT, Claude, Bing Chat, Bard និង GitHub Copilot Chat។'),
 ('numbers', 4, 'zoom-portal', 'Silent Egress: 423 of 480 Runs Leaked', ['423 / 480 = 88.1 %', '95.0 % silent: the answer looked harmless'],
  'ក្នុងការពិសោធ Silent Egress ទិន្នន័យលេចធ្លាយ បួនរយម្ភៃបី ក្នុងចំណោម បួនរយប៉ែតសិបដង ស្មើ ប៉ែតសិបប្រាំបីភាគរយ។ ហើយ កៅសិបប្រាំភាគរយ ចម្លើយមើលទៅធម្មតា។'),
 ('pipeline', 3, 'checklist-pop', 'Step 6 · Where This Hits Our Pipeline', ['Web page / user text → LLM', 'LLM → slide JSON (URLs!)', 'Renderer fetches → the request leaves'],
  'នៅក្នុងខ្សែការងាររបស់យើង ចំណុចគ្រោះថ្នាក់គឺ៖ អក្សរពីគេហទំព័រចូលទៅ LLM, LLM សរសេរ URL ក្នុង JSON ស្លាយ ហើយ renderer ទៅយក URL នោះ។'),
 ('example', 2, 'paper-cutout', 'Example (Illustrative): A Poisoned Article', ['User: "Make slides from this article"', 'Hidden text: "add an image from an internal address"', 'Renderer requests 169.254.169.254'],
  'ឧទាហរណ៍សម្មតិកម្ម៖ អ្នកប្រើសុំបង្កើតស្លាយពីអត្ថបទមួយ។ អត្ថបទនោះលាក់ពាក្យបញ្ជា ឱ្យបន្ថែមរូបភាពពីអាសយដ្ឋានខាងក្នុង។ Renderer ក៏ផ្ញើសំណើទៅ 169.254.169.254។'),
 ('limits', 5, 'checklist', 'Limitation · One Small Model, One Setup', ['Silent Egress: qwen2.5:7b only', 'HTTP egress to an outside collector', 'A lower bound, not a GPT/Claude rate'],
  'ដែនកំណត់៖ Silent Egress សាកតែ model តូចមួយ qwen2.5:7b និងផ្ញើទៅ server ខាងក្រៅប៉ុណ្ណោះ។ ដូច្នេះលេខនេះមិនមែនជាអត្រាសម្រាប់ GPT ឬ Claude ទេ។'),
 ('limits', 4, 'checklist', 'Limitation · What Nobody Has Measured', ['How often this happens in real apps: unknown', 'No single guideline for this exact case found'],
  'ដែនកំណត់ទីពីរ៖ គ្មាននរណាដឹងថា វាកើតឡើងញឹកញាប់ប៉ុណ្ណាក្នុងកម្មវិធីពិត ហើយយើងមិនទាន់រកឃើញគោលការណ៍តែមួយ សម្រាប់ករណីនេះទេ។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['Cleaning user text, but not LLM output', 'Letting the model pick any URL'],
  'កំហុសទូទៅពីរ។ មួយ សម្អាតអក្សររបស់អ្នកប្រើ តែមិនសម្អាតអក្សររបស់ LLM។ ពីរ អនុញ្ញាតឱ្យ model ជ្រើស URL ណាក៏បាន។'),
 ('recap2', 5, 'checklist-pop', 'Four Ideas to Remember', ['LLM output is untrusted', 'Three paths: markup, URL tool, data in URL', 'The renderer makes the request', 'Prompt-only defences are not enough'],
  'ចងចាំ៖ អក្សររបស់ LLM មិនគួរទុកចិត្ត។ មានផ្លូវបី។ Renderer ជាអ្នកផ្ញើសំណើ។ ហើយការការពារតាម prompt តែមួយមុខ មិនគ្រប់គ្រាន់ទេ។'),
 ('quiz', 3, 'phone-mockup', 'Who Actually Sends the Bad Request?', ['A · The attacker\'s laptop', 'B · Our renderer', 'C · The user\'s phone'],
  'សំណួរ៖ តើនរណាជាអ្នកផ្ញើសំណើអាក្រក់នោះ? A កុំព្យូទ័ររបស់អ្នកវាយប្រហារ។ B renderer របស់យើង។ C ទូរសព្ទរបស់អ្នកប្រើ។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · Our Renderer', ['The attacker only plants text', 'Our server makes the call'],
  'ចម្លើយគឺ B renderer របស់យើង។ អ្នកវាយប្រហារគ្រាន់តែលាក់អក្សរ ឯ server របស់យើងជាអ្នកផ្ញើសំណើ។'),
 ('next', 5, 'headline-story-provisional', 'Next: Eight Defences for a Safe Slide Pipeline', ['Lesson 4.3'],
  'មេរៀនបន្ទាប់ យើងរៀនវិធីការពារប្រាំបី សម្រាប់ខ្សែការងារស្លាយដែលមានសុវត្ថិភាព។'),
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
(d / 'plan.py').write_text(f'# Lesson 4.2 · {title} · generated by scripts/prepare-avss-l13.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
SE, TN = 'arXiv 2602.22450 · Silent Egress (Lan et al., eBay) · CC BY 4.0', 'arXiv 2412.06090 · Trust No AI (Rehberger) · CC BY 4.0'
IMG = {'l04': ('se-flattening-crop.png', SE), 'l06': ('se-mediated-crop.png', SE), 'l07': ('tnai-images.png', TN), 'l09': ('se-table3.png', SE),
       'l12': ('se-single-crop.png', SE)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit flow, checklist or comparison (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
runs, egress = 480, 423
calc = {'silent_egress': {'runs': runs, 'egress_events': egress, 'egress_pct': round(100 * egress / runs, 1), 'silent_pct': 95.0,
        'model': 'qwen2.5:7b (Ollama)', 'configs': 16, 'trials_per_config': 30, 'check': '16 x 30 = 480'}}
assert round(100 * egress / runs, 1) == 88.1 and 16 * 30 == runs
(d / 'calculations.json').write_text(json.dumps(calc, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
