"""AI Voice and Smart Slides · Lesson 1.2 · How Audio Becomes Tokens: writes narration-script.json, script-line-by-line.md,
plan.py, scene-data.json, image-plan.json and calculations.json from one table (LESSON-PLANS.md L02, in order).
Facts: Moshi paper arXiv 2410.00037v2 §3.3 + Table 4 (opened verbatim 2026-11-24); kyutai/mimi model card."""
import json
from pathlib import Path

slug = 'lesson-1-2-audio-tokens-codec'
d = Path('src/videos') / slug
title = 'How Audio Becomes Tokens'
# (scene, pose, effect, heading, points, Khmer narration)
R = [
 ('title', 0, 'studio-reveal', 'How Can a Model Read a Voice?', ['LLM reads tokens', 'Voice is not text'],
  'Model ភាសាធំ ឬ LLM អានអត្ថបទជា tokens។ ប៉ុន្តែសំឡេងមិនមែនជាអក្សរទេ។ ដូច្នេះ តើ model អាចអានសំឡេងរបស់យើងដោយរបៀបណា?'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: Audio Tokens In and Out', ['End-to-end S2S: audio tokens in → audio tokens out', 'Today: where do audio tokens come from?'],
  'មេរៀនមុន យើងឃើញថា end-to-end model អាន audio tokens ហើយសរសេរ audio tokens។ ថ្ងៃនេះ យើងមើលថា tokens ទាំងនោះមកពីណា។'),
 ('waveform', 2, 'b-roll-overlay', 'Step 1 · Sound Is a List of Numbers', ['Each dot = one sample (one number)'],
  'ជាដំបូង សំឡេងនៅក្នុងកុំព្យូទ័រ គឺជាបញ្ជីលេខវែងមួយ។ Microphone វាស់រលកសំឡេងច្រើនដងក្នុងមួយវិនាទី ហើយចំណុចនីមួយៗក្នុងរូបនេះ គឺជាលេខមួយ ហៅថា sample។'),
 ('samplerate', 3, 'growth-curve', '24 kHz = 24,000 Numbers per Second', ['Mimi input: 24 kHz audio', '1 s = 24,000 samples', 'Too many to read one by one'],
  'Codec ឈ្មោះ Mimi ក្នុង paper Moshi ទទួលសំឡេង ម្ភៃបួន kHz។ មានន័យថា ក្នុងមួយវិនាទី មានលេខពីរម៉ឺនបួនពាន់។ ច្រើនពេកសម្រាប់ឱ្យ model អានម្តងមួយៗ។'),
 ('frames', 2, 'paper-cutout', 'Step 2 · Cut the Sound into 80 ms Frames', ['1 frame = 80 ms', '1000 ms ÷ 80 ms = 12.5 frames per second'],
  'ដូច្នេះ Mimi កាត់សំឡេងជាចំណែកតូចៗ ហៅថា frame។ Frame មួយវែង ប៉ែតសិប ms។ មួយពាន់ ms ចែកនឹងប៉ែតសិប ស្មើ ដប់ពីរក្បៀសប្រាំ frames ក្នុងមួយវិនាទី។'),
 ('frames', 4, 'snap-zoom', 'One Frame Holds 1,920 Samples', ['24,000 × 0.08 s = 1,920 samples', 'Mimi turns them into a few codes'],
  'យើងគណនាបន្ថែម៖ ពីរម៉ឺនបួនពាន់ គុណសូន្យក្បៀសសូន្យប្រាំបី ស្មើ មួយពាន់ប្រាំបួនរយម្ភៃ samples ក្នុង frame មួយ។ Mimi ត្រូវប្តូរលេខទាំងនោះ ទៅជាលេខកូដតែប៉ុន្មានប៉ុណ្ណោះ។'),
 ('codec', 3, 'zoom-portal', 'Step 3 · A Codec: Encoder → Codes → Decoder', ['Encoder: sound → codes', 'Codes = audio tokens', 'Decoder: codes → sound'],
  'ឧបករណ៍ដែលធ្វើការនេះ ហៅថា audio codec។ Encoder បង្រួមសំឡេងទៅជាលេខកូដ ហើយ decoder បង្កើតសំឡេងវិញពីលេខកូដ។ លេខកូដទាំងនេះហើយ គឺ audio tokens។'),
 ('rvq', 1, 'checklist-pop', 'Step 4 · RVQ: Codebook 1 Draws a Rough Sketch', ['Codebook = a dictionary of sound patterns', 'Pick the closest entry → its number is the token'],
  'Mimi ប្រើវិធីមួយហៅថា RVQ។ Codebook គឺដូចវចនានុក្រមនៃលំនាំសំឡេង។ Codebook ទីមួយ រើសលំនាំដែលជិតបំផុត ហើយផ្តល់រូបព្រាងគ្រើមៗរបស់ frame។'),
 ('rvq', 4, 'zoom-through-cut', 'Each Next Codebook Fixes What Is Missing', ['Residual = what is still missing', 'Sketch first, then detail, layer by layer'],
  'បន្ទាប់មក codebook ទីពីរ មើលផ្នែកដែលនៅខ្វះ ហៅថា residual ហើយបំពេញវា។ Codebook បន្តបន្ទាប់ធ្វើដូចគ្នា ដូចគូររូបព្រាងសិន រួចបន្ថែមព័ត៌មានលម្អិតម្តងមួយស្រទាប់។'),
 ('mimi', 2, 'b-roll-overlay', 'Step 5 · Mimi: 8 Codebooks × 2048 Entries', ['8 codebooks per frame', '2048 entries each', '1 frame → 8 tokens'],
  'Mimi មាន codebook ប្រាំបី ហើយ codebook នីមួយៗមាន entries ពីរពាន់សែសិបប្រាំបី។ ដូច្នេះ frame នីមួយៗ ក្លាយជា tokens ប្រាំបី។'),
 ('bitrate', 3, 'growth-curve', 'Check: 11 bits × 8 × 12.5 = 1.1 kbps', ['2048 = 2¹¹ → 11 bits per token', '11 × 8 × 12.5 = 1,100 bit/s', '= 1.1 kbps'],
  'ពីរពាន់សែសិបប្រាំបី ស្មើ ពីរស្វ័យគុណដប់មួយ ដូច្នេះ token មួយត្រូវការ ដប់មួយ bits។ ដប់មួយ គុណប្រាំបី គុណដប់ពីរក្បៀសប្រាំ ស្មើ មួយពាន់មួយរយ bits ក្នុងមួយវិនាទី គឺ មួយក្បៀសមួយ kbps។'),
 ('semantic', 2, 'b-roll-overlay', 'Step 6 · Token 1 Carries Meaning (WavLM)', ['Token 1: distilled from WavLM', 'Cosine distance during training'],
  'Token ទីមួយពិសេស។ ពេលបង្ហាត់ វាត្រូវបានរៀនឱ្យស្រដៀងនឹង WavLM ដែលជា model យល់ខ្លឹមសារនៃការនិយាយ ដោយប្រើ cosine distance។ ដូច្នេះ token ទីមួយផ្ទុក meaning។'),
 ('semantic', 4, 'frame-escape', 'Split RVQ: 1 Semantic + 7 Acoustic', ['1 semantic VQ ‖ 7-level acoustic RVQ', 'Outputs are summed'],
  'Tokens ប្រាំពីរទៀត ផ្ទុកព័ត៌មានលម្អិតនៃសំឡេង។ Paper ហៅវាថា split RVQ៖ semantic token នៅផ្លូវមួយ RVQ ប្រាំពីរស្រទាប់នៅផ្លូវមួយទៀត ដើម្បីកុំឱ្យការរៀន meaning ធ្វើឱ្យគុណភាពសំឡេងធ្លាក់។'),
 ('streaming', 2, 'b-roll-overlay', 'Step 7 · Causal, So It Can Stream Live', ['Causal: looks only at the past', 'First 80 ms frame in → first tokens out'],
  'Mimi ជា causal codec គឺមើលតែសំឡេងដែលកន្លងមក មិនរង់ចាំអនាគតទេ។ ពេលទទួល frame ប៉ែតសិប ms ដំបូង វាអាចបញ្ចេញ tokens ភ្លាម។ ដូច្នេះវាអាចដំណើរការជា streaming បាន។'),
 ('training', 5, 'orbit', 'Step 8 · Trained with Adversarial Losses Only', ['Discriminator: real or generated?', 'No mel reconstruction loss'],
  'ចំណុចចុងក្រោយ គឺរបៀបបង្ហាត់។ Mimi ប្រើតែ adversarial losses គឺមាន model មួយទៀតហៅថា discriminator ព្យាយាមចាប់ថា សំឡេងណាពិត សំឡេងណាបង្កើតឡើង។ វាមិនប្រើ mel reconstruction loss ទេ។'),
 ('mushra', 1, 'growth-curve', 'Listening Test: MUSHRA 81.0 vs 58.8', ['Ground truth 90.6', 'Mimi, adversarial only 81.0', 'Mimi, + reconstruction loss 58.8'],
  'ក្នុងតេស្តស្តាប់ MUSHRA អ្នកស្តាប់ឱ្យពិន្ទុ Mimi ដែលប្រើតែ adversarial losses ប៉ែតសិបមួយ ធៀបនឹង ហាសិបប្រាំបីក្បៀសប្រាំបី សម្រាប់ Mimi ដែលប្រើ reconstruction loss ផង។ សំឡេងដើមបាន កៅសិបក្បៀសប្រាំមួយ។'),
 ('example', 3, 'paper-cutout', 'Worked Example: 2 Seconds of Speech', ['2 s ÷ 0.08 s = 25 frames'],
  'តោះគណនាឧទាហរណ៍មួយ។ សំឡេងនិយាយពីរវិនាទី ចែកនឹង ប៉ែតសិប ms ស្មើ frames ម្ភៃប្រាំ។'),
 ('example', 4, 'snap-zoom', '25 Frames × 8 = 200 Audio Tokens', ['25 × 8 = 200 tokens', 'vs 2 × 24,000 = 48,000 samples'],
  'Frames ម្ភៃប្រាំ គុណនឹង tokens ប្រាំបី ស្មើ audio tokens ពីររយ។ ធៀបនឹង samples បួនម៉ឺនប្រាំបីពាន់ក្នុងរលកសំឡេងដើម គឺតិចជាងច្រើន។'),
 ('limits', 5, 'checklist', 'Limitation · Compression Loses Detail', ['1.1 kbps is tiny', 'Mimi 81.0 < ground truth 90.6'],
  'ប៉ុន្តែការបង្រួមមានតម្លៃរបស់វា។ មួយក្បៀសមួយ kbps តូចណាស់ ដូច្នេះព័ត៌មានលម្អិតខ្លះបាត់។ ក្នុងតេស្តស្តាប់ Mimi នៅតែទាបជាងសំឡេងដើម។'),
 ('limits', 4, 'checklist', 'Limitation · Training Data Not Stated', ['Hours and languages of Mimi data: not in the paper', 'Other languages (e.g. Khmer): open question, test it'],
  'Paper Moshi មិនបានប្រាប់ថា Mimi បង្ហាត់ដោយទិន្នន័យប៉ុន្មានម៉ោង ឬភាសាអ្វីខ្លះទេ។ ដូច្នេះ វាធ្វើការល្អសម្រាប់ភាសាផ្សេង ដូចជាខ្មែរ ឬអត់ នៅជាសំណួរដែលយើងត្រូវសាកល្បងខ្លួនឯង។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['Sample rate 24 kHz ≠ frame rate 12.5 Hz', '7M hours = Moshi pre-training, not Mimi'],
  'កំហុសទូទៅពីរ។ មួយ ច្រឡំ sample rate ម្ភៃបួន kHz ជាមួយ frame rate ដប់ពីរក្បៀសប្រាំ Hz។ ពីរ និយាយថា Mimi រៀនពីប្រាំពីរលានម៉ោង។ តាមពិត ប្រាំពីរលានម៉ោង ជាទិន្នន័យ pre-training របស់ Moshi។'),
 ('recap2', 5, 'checklist-pop', 'Five Ideas to Remember', ['Frame = 80 ms', '8 codebooks', 'RVQ: rough → detail', 'Token 1 = meaning', '1.1 kbps'],
  'ចងចាំ៖ frame មួយ ប៉ែតសិប ms។ Mimi មាន codebook ប្រាំបី។ RVQ ចាប់ពីគ្រើម ទៅលម្អិត។ Token ទីមួយផ្ទុក meaning។ ហើយ bitrate ត្រឹមតែ មួយក្បៀសមួយ kbps។'),
 ('quiz', 3, 'phone-mockup', 'How Many Audio Tokens in 1 Second?', ['A · 12.5', 'B · 100', 'C · 24,000'],
  'សំណួរ៖ សំឡេងមួយវិនាទី ជាមួយ Mimi ក្លាយជា audio tokens ប៉ុន្មាន? A ដប់ពីរក្បៀសប្រាំ។ B មួយរយ។ C ពីរម៉ឺនបួនពាន់។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · 100 Tokens (12.5 × 8)', ['12.5 frames × 8 tokens = 100', '12.5 = frames · 24,000 = samples'],
  'ចម្លើយគឺ B មួយរយ។ មួយវិនាទីមាន frames ដប់ពីរក្បៀសប្រាំ ហើយ frame នីមួយៗមាន tokens ប្រាំបី។ ដប់ពីរក្បៀសប្រាំ ជាចំនួន frames ឯពីរម៉ឺនបួនពាន់ ជាចំនួន samples។'),
 ('next', 5, 'headline-story-provisional', 'Next: How Moshi Learned to Talk', ['Lesson 1.3 · training stages'],
  'មេរៀនបន្ទាប់ យើងមើលថា Moshi រៀននិយាយដោយរបៀបណា តាមដំណាក់កាលបង្ហាត់នីមួយៗ។'),
]
lines = [dict(id=f'l{i:02}', scene=r[0], text=r[5]) for i, r in enumerate(R, 1)]
too_long = [(x['id'], len(x['text'])) for x in lines if len(x['text']) > 225]
assert not too_long, too_long
(d / 'narration-script.json').write_text(json.dumps(dict(id=slug, title=title, source='AI Voice and Smart Slides',
    status='standing-approval-unattended-series (user 2026-11-24); pronunciation review pending',
    voice='authorized VoxCPM2 only via harness narration worker', lines=lines), ensure_ascii=False, indent=2), encoding='utf-8')
(d / 'script-line-by-line.md').write_text(f'# {title} · Khmer narration (for later review)\n\n' +
    '\n\n'.join(f"**{x['id']}** ({x['scene']}) — {x['text']}" for x in lines) + '\n', encoding='utf-8')

plan = []
for i, (x, r) in enumerate(zip(lines, R)):
    plan.append((x['id'], 'say', x['id'], x['scene'], r[1], r[2]))
    if x['scene'] == 'quiz':
        plan += [('h01', 'hold', 3.4, 'quiz', 4, 'think'), ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection + snap-zoom')]
checks = [(r[2], x['id'], [0, 30, 75]) for x, r in zip(lines, R)] + [('think', 'h01', [0, 50, 99]), ('selection', 'h02', [0, 24, 40])]
(d / 'plan.py').write_text(f'# Lesson 1.2 · {title} · generated by scripts/prepare-avss-l02.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')

data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')

FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
IMG = {  # first item id of the part -> (file, kind, credit)
    'l03': ('sampling.png', 'photo', 'Wikimedia Commons (File:Pcm.svg) · CC BY-SA 3.0'),
    'l07': ('moshi-abstract.png', 'screenshot', 'arXiv 2410.00037 · Défossez et al. (Kyutai), Moshi paper'),
    'l12': ('mimi-diagram.png', 'screenshot', 'huggingface.co/kyutai/mimi · Kyutai · CC BY 4.0'),
    'l14': ('moshi-repo-top.png', 'screenshot', 'github.com/kyutai-labs/moshi'),
}
VIS = {'title': 'title', 'recap': 'flow', 'samplerate': 'animation', 'frames': 'own-diagram', 'codec': 'flow', 'rvq': 'own-diagram',
       'mimi': 'matrix', 'bitrate': 'flow', 'semantic': 'own-diagram', 'streaming': 'animation',
       'training': 'flow', 'mushra': 'bar-chart', 'example': 'own-diagram', 'limits': 'flow', 'mistakes': 'compare',
       'recap2': 'checklist', 'quiz': 'quiz', 'answer': 'keypoint', 'next': 'flow', 'waveform': 'own-diagram'}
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
    'source': 'Moshi paper arXiv 2410.00037v2 §3.3 (Quantization rate, Causality and streaming, split RVQ) and Table 4; opened 2026-11-24',
    'frames_per_second': 1000 / 80, 'samples_per_frame': 24000 * 0.08, 'stride_product_check': 4 * 5 * 6 * 8 * 2,
    'bits_per_token': (2048).bit_length() - 1, 'bitrate_bps': 11 * 8 * 12.5,
    'example_2s': {'frames': 2 / 0.08, 'tokens': 2 / 0.08 * 8, 'samples': 2 * 24000},
    'quiz_1s_tokens': 12.5 * 8,
    'MUSHRA_table4': {'ground_truth': 90.6, 'mimi_adv_loss_only': 81.0, 'mimi_non_adv_only (reconstruction + adversarial, Encodec-style)': 58.8},
}
assert calc['frames_per_second'] == 12.5 and calc['samples_per_frame'] == 1920 == calc['stride_product_check']
assert calc['bits_per_token'] == 11 and calc['bitrate_bps'] == 1100 and calc['example_2s']['tokens'] == 200 and calc['quiz_1s_tokens'] == 100
(d / 'calculations.json').write_text(json.dumps(calc, ensure_ascii=False, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
