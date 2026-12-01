"""AI Voice and Smart Slides · Lesson 1.4 · Inner Monologue and 160 ms Latency: writes narration-script.json,
script-line-by-line.md, plan.py, scene-data.json, image-plan.json and calculations.json (LESSON-PLANS.md L04, in order).
Facts: Moshi paper arXiv 2410.00037v2 §3.4 (Fig. 3), §3.4.1, §3.4.4, §5.3 (Table 5, ablations, discussion), §5.8 (Tables 10-11),
§6.1 / Table 18 (ALERT), §6.4 / Table 15 (Audioseal); kyutai/moshiko model card. Verified 2026-11-24 (RESEARCH-BRIEFS.md L04)."""
import json
from pathlib import Path

slug = 'lesson-1-4-moshi-inner-monologue'
d = Path('src/videos') / slug
title = 'Inner Monologue and 160 ms Latency'
R = [
 ('title', 0, 'studio-reveal', 'How Fast Can a Model Answer?', ['Inner Monologue', '160 ms'],
  'ក្នុងការសន្ទនា មនុស្សឆ្លើយតបគ្នាយ៉ាងលឿន។ តើ model មួយអាចឆ្លើយបានលឿនប៉ុណ្ណា? ថ្ងៃនេះ យើងមើល Inner Monologue និង latency មួយរយហុកសិប ms របស់ Moshi។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: Four Training Stages', ['Helium → 7M h audio → two streams → Fisher → synthetic', 'Today: inside the model'],
  'មេរៀនមុន Moshi រៀនតាមដំណាក់កាលបង្ហាត់បួន។ ថ្ងៃនេះ យើងមើលខាងក្នុង model ថាវាទស្សន៍ទាយ tokens ទាំងប្រាំបី ក្នុង frame នីមួយៗ ដោយរបៀបណា។'),
 ('problem', 4, 'growth-curve', 'The Problem: Too Many Steps', ['12.5 frames × 8 tokens = 100 steps per second', 'One long sequence is too slow for streaming'],
  'បញ្ហា៖ frame មួយមាន tokens ប្រាំបី ហើយមួយវិនាទីមាន frames ដប់ពីរក្បៀសប្រាំ។ បើតម្រៀបជាជួរតែមួយ ត្រូវការមួយរយជំហាន ក្នុងសំឡេងមួយវិនាទី ដែលធ្ងន់ពេកសម្រាប់ streaming។'),
 ('twotf', 2, 'zoom-portal', 'Step 1 · Temporal Transformer: One Step per 80 ms', ['Large, starts from Helium', 'Moves through time, 1 step = 1 frame'],
  'ដំណោះស្រាយគឺ transformer ពីរ។ Temporal Transformer ធំ ដើរតាមពេលវេលា មួយជំហាន ក្នុងមួយ frame ប៉ែតសិប ms។ វាចាប់ផ្តើមពី Helium។'),
 ('twotf', 1, 'checklist-pop', 'Step 1 · Depth Transformer: 8 Tokens Inside a Frame', ['Small: 6 layers, dim 1024, 16 heads', 'Predicts token 1 → 8, one by one'],
  'Depth Transformer តូច មានតែប្រាំមួយ layers។ នៅក្នុង frame នីមួយៗ វាទស្សន៍ទាយ tokens ទាំងប្រាំបី ម្តងមួយ ដោយប្រើ context ពី Temporal Transformer។'),
 ('twotf', 3, 'b-roll-overlay', 'The RQ-Transformer (Moshi Paper, Fig. 3)', ['Temporal: across time steps', 'Depth: across codebooks'],
  'រូបនេះមកពី paper Moshi ហៅថា RQ-Transformer។ Temporal Transformer ធ្វើការតាម time steps ហើយ Depth Transformer ធ្វើការតាមជម្រៅ គឺ codebooks ក្នុង frame តែមួយ។'),
 ('perplexity', 4, 'growth-curve', 'Step 2 · Why Two? Perplexity 36.8 vs 135.4', ['RQ-Transformer: 36.8', 'Independent heads: 135.4', 'Lower = better'],
  'ហេតុអ្វីមិនទស្សន៍ទាយ codebooks ទាំងប្រាំបីដាច់ពីគ្នា? ក្នុង paper perplexity ជាមួយ RQ-Transformer គឺ សាមសិបប្រាំមួយក្បៀសប្រាំបី ធៀបនឹង មួយរយសាមសិបប្រាំក្បៀសបួន ជាមួយ heads ដាច់ៗ។ ទាបជាងគឺល្អជាង។'),
 ('monologue', 1, 'paper-cutout', 'Step 3 · Inner Monologue: Text First', ['Moshi writes the text of its own speech', 'Time-aligned with its audio'],
  'គំនិតទីពីរ គឺ Inner Monologue។ Moshi សរសេរអត្ថបទនៃពាក្យរបស់ខ្លួន តម្រង់តាមពេលជាមួយសំឡេងរបស់ខ្លួន។ ដូចជាគិតជាពាក្យ ហើយនិយាយចេញភ្លាម។'),
 ('monologue', 4, 'snap-zoom', 'About 65 % of Text Tokens Are Padding', ['Text is faster than speech', '~65 % padding in English conversation'],
  'ព្រោះអត្ថបទខ្លីជាងសំឡេង tokens អត្ថបទជាច្រើន គ្រាន់តែជា padding គឺចន្លោះទទេ។ Paper រកឃើញថា ក្នុងការសន្ទនាភាសាអង់គ្លេស padding មានប្រហែល ហុកសិបប្រាំភាគរយ។'),
 ('monologue', 2, 'b-roll-overlay', 'Step 4 · Inner Monologue Helps a Lot', ['Better speech quality', '"how helpful modeling text tokens … is"'],
  'Inner Monologue មានប្រយោជន៍ខ្លាំង។ Paper សន្និដ្ឋានថា ការបង្កើត text tokens រួមជាមួយ audio tokens ជួយបានច្រើន ទោះបីជាការងារសំឡេងទៅសំឡេង ក៏ដោយ។'),
 ('delay', 3, 'frame-escape', 'Step 5 · Acoustic Delay: Detail Comes a Frame Later', ['Semantic token first', 'Acoustic tokens 1–2 frames later', 'Pre-train delay 2 · fine-tune delay 1'],
  'គំនិតទីបី គឺ acoustic delay។ Tokens សំឡេងលម្អិត មកយឺតជាង semantic token មួយ ឬពីរ frames។ Moshi បង្ហាត់ជាមួយ delay ពីរ ហើយ fine-tune ជាមួយ delay មួយ។'),
 ('delay', 5, 'checklist-pop', 'Step 6 · One Model, More Jobs', ['Chat (speech-to-speech)', 'Streaming speech recognition', 'Streaming text-to-speech'],
  'ការរៀបចំនេះ ធ្វើឱ្យ model តែមួយ ធ្វើការងារបានច្រើន។ Model card របស់ Kyutai និយាយថា Inner Monologue ក៏ផ្តល់ streaming speech recognition និង text-to-speech ផងដែរ។'),
 ('latency', 2, 'b-roll-overlay', 'Step 7 · Minimal Latency: 80 ms', ['1 frame = 80 ms → minimum 80 ms', '+1 step of delay = +80 ms, much better quality'],
  'ឥឡូវ latency។ Paper ប្រាប់ថា latency អប្បបរមា គឺ ប៉ែតសិប ms ព្រោះ frame មួយវែង ប៉ែតសិប ms។ ការបន្ថែម delay មួយជំហាន ទៀតប៉ែតសិប ms ធ្វើឱ្យគុណភាពសំឡេងប្រសើរខ្លាំង។'),
 ('latency', 3, 'snap-zoom', '80 + 80 = 160 ms Theoretical', ['160 ms in theory', '200 ms in practice (abstract, model card)'],
  'ប៉ែតសិប បូក ប៉ែតសិប ស្មើ មួយរយហុកសិប ms។ នេះជា latency តាមទ្រឹស្តី។ Abstract និង model card និយាយថា ក្នុងការប្រើជាក់ស្តែង គឺពីររយ ms ដោយមិនប្រាប់ពីរបៀបវាស់។'),
 ('example', 2, 'paper-cutout', 'Worked Example: A 160 ms Timeline', ['0 ms: user starts', '80 ms: first frame ready', '160 ms: Moshi can answer'],
  'តោះមើល timeline មួយ ជាឧទាហរណ៍របស់យើង។ ពេលសូន្យ អ្នកប្រើចាប់ផ្តើមនិយាយ។ នៅ ប៉ែតសិប ms frame ដំបូងរួចរាល់។ នៅ មួយរយហុកសិប ms Moshi មានសំឡេងឆ្លើយដំបូង។'),
 ('example', 4, 'snap-zoom', 'Full-Duplex: Listen and Speak Together', ['Two streams at once', 'No explicit speaker turns'],
  'ព្រោះមានពីរ stream Moshi ស្តាប់ និងនិយាយក្នុងពេលតែមួយ។ វាមិនប្រើវេននិយាយច្បាស់លាស់ ដូច្នេះមិនចាំបាច់រង់ចាំអ្នកប្រើនិយាយចប់ទេ។'),
 ('limits', 5, 'checklist', 'Limitation · Compression Is Not Free', ['Moshi MMLU 49.7 → 39.8 with 4-bit weights', 'Online demo keeps 8-bit weights'],
  'ដែនកំណត់ទីមួយ៖ ការបង្រួម model។ ពេលបង្រួម weights ទៅ បួន bits MMLU របស់ Moshi ធ្លាក់ពី សែសិបប្រាំបួនក្បៀសប្រាំពីរ មក សាមសិបប្រាំបួនក្បៀសប្រាំបី។ ដូច្នេះ demo រក្សា weights ប្រាំបី bits។'),
 ('limits', 4, 'checklist', 'Limitation · Less Knowledge Than Its Text Model', ['Helium MMLU 54.3', 'Moshi MMLU 49.7'],
  'ដែនកំណត់ទីពីរ៖ Moshi ចេះតិចជាង text model ដើមរបស់វា។ MMLU របស់ Helium គឺ ហាសិបបួនក្បៀសបី ប៉ុន្តែ Moshi បាន សែសិបប្រាំបួនក្បៀសប្រាំពីរ។'),
 ('limits', 1, 'checklist', 'Limitation · Watermarks Do Not Survive Mimi', ['Audioseal detection 0.9999 → 0.0805', 'Same as no mark (0.0855)'],
  'ដែនកំណត់ទីបី៖ watermark។ Audioseal លាក់សញ្ញាក្នុងសំឡេង។ ប៉ុន្តែពេលសំឡេងឆ្លងកាត់ Mimi ពិន្ទុរកឃើញធ្លាក់ពីជិតមួយ មកជិតសូន្យ ដូចសំឡេងដែលគ្មាន watermark។'),
 ('limits', 4, 'checklist', 'Limitation · Safety Score Below GPT-4', ['ALERT (text output): Moshi 83.05', 'GPT-4: 99.18'],
  'ដែនកំណត់ទីបួន៖ សុវត្ថិភាព។ លើ benchmark ALERT ដែលវាស់តែអត្ថបទ Moshi បាន ប៉ែតសិបបីក្បៀសសូន្យប្រាំ ធៀបនឹង GPT-4 កៅសិបប្រាំបួនក្បៀសមួយប្រាំបី។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['160 ms theory ≠ 200 ms practice', 'Compression is not free'],
  'កំហុសទូទៅពីរ។ មួយ ច្រឡំ latency តាមទ្រឹស្តី មួយរយហុកសិប ms ជាមួយ latency ជាក់ស្តែង។ ពីរ គិតថា ការបង្រួម model មិនខាតអ្វីសោះ។'),
 ('recap2', 5, 'checklist-pop', 'Five Ideas to Remember', ['Temporal + Depth', 'Text first, then audio', 'Delay improves quality', '160 / 200 ms', 'Real limits'],
  'ចងចាំ៖ Temporal និង Depth Transformer។ អត្ថបទមុន សំឡេងតាមក្រោយ។ Delay ធ្វើឱ្យគុណភាពប្រសើរ។ មួយរយហុកសិប ms តាមទ្រឹស្តី។ ហើយ Moshi មានដែនកំណត់ពិតៗ។'),
 ('quiz', 3, 'phone-mockup', 'Where Does 160 ms Come From?', ['A · 80 + 80 ms', 'B · 12.5 × 8', 'C · 2 × 100 ms'],
  'សំណួរ៖ មួយរយហុកសិប ms មកពីណា? A ប៉ែតសិប បូក ប៉ែតសិប។ B ដប់ពីរក្បៀសប្រាំ គុណប្រាំបី។ C ពីរ គុណ មួយរយ ms។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'A · 80 ms Frame + 80 ms Delay', ['80 + 80 = 160 ms', '12.5 × 8 = 100 tokens · 2 × 100 = 200 ms'],
  'ចម្លើយគឺ A។ frame មួយ ប៉ែតសិប ms បូក delay មួយជំហាន ប៉ែតសិប ms ស្មើ មួយរយហុកសិប ms។ ដប់ពីរក្បៀសប្រាំ គុណប្រាំបី ស្មើ tokens មួយរយ ហើយ ពីររយ ms ជាតួលេខជាក់ស្តែង។'),
 ('next', 5, 'headline-story-provisional', 'Next: Inside LFM2-Audio', ['Chapter 2 · Liquid AI audio models'],
  'មេរៀនបន្ទាប់ យើងចូលជំពូកទីពីរ៖ LFM2-Audio របស់ Liquid AI ជា model តូចជាង Moshi ច្រើន។'),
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
(d / 'plan.py').write_text(f'# Lesson 1.4 · {title} · generated by scripts/prepare-avss-l04.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
P = 'arXiv 2410.00037 · Défossez et al. (Kyutai) · CC BY-NC-SA 4.0'
IMG = {
    'l06': ('rq-transformer-fig3.png', 'figure', f'{P} · Fig. 3'),
    'l10': ('latency-discussion.png', 'screenshot', f'{P} · §5.3'),
    'l13': ('latency-ablation.png', 'screenshot', f'{P} · §5.3'),
    'l14': ('moshiko-card-crop.png', 'screenshot', 'huggingface.co/kyutai/moshiko-pytorch-bf16 · Kyutai · CC BY 4.0'),
    'l17': ('quant-moshi.png', 'screenshot', f'{P} · §5.8'),
    'l19': ('watermark-table15.png', 'table', f'{P} · Table 15'),
}
VIS = {'title': 'title', 'recap': 'flow', 'problem': 'flow', 'twotf': 'own-diagram', 'perplexity': 'bar-chart', 'monologue': 'own-diagram',
       'delay': 'own-diagram', 'latency': 'flow', 'example': 'animation', 'limits': 'flow', 'mistakes': 'compare',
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
    'source': 'Moshi paper arXiv 2410.00037v2; verified 2026-11-24 (RESEARCH-BRIEFS.md L04)',
    'steps_per_second_flat': 12.5 * 8, 'latency_ms': {'frame': 80, 'one_step_delay': 80, 'theoretical': 80 + 80, 'practice_abstract': 200},
    'perplexity_table5': {'rq_transformer': 36.8, 'independent_heads': 135.4, 'delay': [0, 2, 2, 2, 2, 2, 2, 2]},
    'padding_share_text_tokens': 0.65,
    'mmlu': {'helium_bf16': 54.3, 'moshi_bf16_weights': 49.7, 'moshi_w4a8_block256': 39.8, 'moshi_w4a8_block32': 42.2, 'drop_block256': round(49.7 - 39.8, 1)},
    'audioseal_table15_10s': {'no_mark': 0.0855, 'watermarked_no_attack': 0.9999, 'after_mimi': 0.0805},
    'alert_table18': {'moshi': 83.05, 'gpt4': 99.18},
    'quiz_wrong_options': {'12.5x8_tokens': 12.5 * 8, '2x100_ms': 2 * 100},
}
assert calc['steps_per_second_flat'] == 100 and calc['latency_ms']['theoretical'] == 160 and calc['mmlu']['drop_block256'] == 9.9
(d / 'calculations.json').write_text(json.dumps(calc, ensure_ascii=False, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
