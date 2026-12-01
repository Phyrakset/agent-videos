"""AI Voice and Smart Slides · Lesson 2.3 · Fine-Tuning a Small Audio Model (LESSON-PLANS.md L07, in order).
Facts: liquid-audio examples/train.py + README "Finetuning" (captured 2026-11-24, crops on screen); trainer.py + preprocess_jenny_tts.py
(opened 2026-11-23, research.md); community card matbee/lfm2.5-audio-tool-aware-v2 (captured 2026-11-24; NOT official)."""
import json
from pathlib import Path

slug = 'lesson-2-3-audio-model-fine-tuning'
d = Path('src/videos') / slug
title = 'Fine-Tuning a Small Audio Model'
R = [
 ('title', 0, 'studio-reveal', 'The Model Speaks, but Not About Our Product', ['How do we teach it?'],
  'Model និយាយបានហើយ ប៉ុន្តែវាមិនស្គាល់ផលិតផលរបស់យើងទេ។ តើយើងបង្រៀនវាដោយរបៀបណា? ថ្ងៃនេះ យើងរៀនពី fine-tuning audio model តូចមួយ។'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: Three Generations', ['LFM2 → LFM2.5 → LFM3', 'Always name the card'],
  'មេរៀនមុន យើងប្រៀបធៀប LFM2, LFM2.5 និង LFM3 ហើយរៀនអានលេខ benchmark ដោយស្មោះត្រង់។ ថ្ងៃនេះ យើងកែ model ឱ្យសមនឹងការងាររបស់យើង។'),
 ('what', 1, 'checklist-pop', 'Step 1 · What Fine-Tuning Is', ['Keep training on a small, focused dataset', 'Full fine-tune: all weights · LoRA: small add-on'],
  'Fine-tuning គឺបន្តបង្ហាត់ model ដែលមានស្រាប់ លើទិន្នន័យតូច និងជាក់លាក់។ Full fine-tune កែ weights ទាំងអស់ ឯ LoRA បង្ហាត់តែផ្នែកបន្ថែមតូចមួយ។'),
 ('prompt', 3, 'paper-cutout', 'Step 2 · Try a System Prompt First', ['Voice and task by prompt: free', '"Perform TTS. Use the UK female voice."'],
  'មុននឹង fine-tune សូមសាក system prompt សិន។ ការជ្រើសសំឡេង ឬការងារ តាម prompt មិនចំណាយអ្វីទេ។ Fine-tune តែពេល prompt មិនគ្រប់គ្រាន់។'),
 ('data', 2, 'b-roll-overlay', 'Step 3 · Data Format: ChatMessage', ['TextSegment · AudioSegment · InterleavedSegment', 'Rows → list[ChatMessage] → LFM2AudioChatMapper'],
  'ទិន្នន័យត្រូវរៀបជា ChatMessage។ សារនីមួយៗមាន segment អត្ថបទ segment សំឡេង ឬ segment លាយទាំងពីរ។ README ពន្យល់ជំហានបី៖ map ទៅ ChatMessage, ប្រើ ChatMapper និងបង្ហាត់។'),
 ('jenny', 4, 'frame-escape', 'Step 4 · The Repo Example: Jenny TTS', ['system: "Perform TTS. Use the Irish female voice."', 'user: transcript · assistant: audio', 'rows > 256 tokens skipped (163)'],
  'ឧទាហរណ៍ក្នុង repo ប្រើ Jenny TTS dataset៖ system prompt សុំសំឡេងស្ត្រីអៀរឡង់ user ផ្តល់អត្ថបទ ហើយ assistant ជាសំឡេង។ ជួរដែលវែងជាង ពីររយហាសិបប្រាំមួយ tokens ត្រូវរំលង មួយរយហុកសិបបីជួរ។'),
 ('commands', 2, 'b-roll-overlay', 'Step 5 · Two Commands', ['python examples/preprocess_jenny_tts.py', 'python examples/train.py'],
  'ដំណើរការមានតែពីរ command៖ ទីមួយ preprocess_jenny_tts ដើម្បីរៀបចំទិន្នន័យ ទីពីរ train ដើម្បីបង្ហាត់។'),
 ('settings', 3, 'paper-cutout', 'Step 6 · train.py Defaults', ['context 256 · batch 64 · 5000 steps', 'warmup 250 · lr 1e-4', 'model: LFM2.5-Audio-1.5B'],
  'នេះជា settings លំនាំដើមក្នុង train.py៖ context ពីររយហាសិបប្រាំមួយ, batch ហុកសិបបួន, ប្រាំពាន់ steps, warmup ពីររយហាសិប និង learning rate មួយ គុណដប់ស្វ័យគុណដកបួន។'),
 ('settings', 4, 'checklist-pop', 'Inside the Trainer', ['AdamW (0.9, 0.95), weight decay 0.1', 'Warmup + cosine schedule', 'bf16 · multi-GPU (DDP)'],
  'នៅក្នុង trainer ប្រើ optimizer AdamW, learning rate ឡើងបន្តិចម្តងៗ ហើយធ្លាក់តាម cosine, គណនាជា bf16 និងអាចប្រើ GPU ច្រើនជាមួយ DDP។'),
 ('full', 1, 'snap-zoom', 'Step 7 · It Is a Full Fine-Tune', ['All weights are trained', 'No LoRA in the official trainer'],
  'ចំណុចសំខាន់៖ trainer ផ្លូវការនេះ ជា full fine-tune គឺកែ weights ទាំងអស់។ វាមិនមាន LoRA ទេ។'),
 ('community', 2, 'b-roll-overlay', 'Step 8 · A Real Example (Community, Not Official)', ['3,000 train + 400 eval examples', '2× RTX 4090 · ~21 minutes', 'Official liquid_audio Trainer, full fine-tune'],
  'ឧទាហរណ៍ពិតមួយពីសហគមន៍ មិនមែនពី Liquid AI ទេ៖ គេប្រើឧទាហរណ៍ បីពាន់សម្រាប់បង្ហាត់ និងបួនរយសម្រាប់វាយតម្លៃ លើ GPU RTX 4090 ពីរ ប្រហែលម្ភៃមួយនាទី ជាមួយ trainer ផ្លូវការ។'),
 ('community', 4, 'growth-curve', 'Result: ~97 % on Its Own Eval', ['Overall ~97 % across 5 classes', 'Measured on the author\'s own eval set'],
  'លទ្ធផល៖ ប្រហែលកៅសិបប្រាំពីរភាគរយ លើថ្នាក់ទាំងប្រាំ ក្នុង eval set របស់អ្នកនិពន្ធផ្ទាល់។ នេះបង្ហាញថា fine-tune តូចមួយ អាចធ្វើបាន ក្នុងពេលខ្លី។'),
 ('khmer', 3, 'zoom-portal', 'Step 9 · A New Language Is a Big Project', ['Khmer: far more data needed', 'Check tokenizer, encoder and codec first'],
  'ប៉ុន្តែការបង្រៀនភាសាថ្មី ដូចជាខ្មែរ ជាគម្រោងធំ។ វាត្រូវការទិន្នន័យច្រើនជាងនេះឆ្ងាយ ហើយត្រូវពិនិត្យ tokenizer, encoder និង codec ជាមុនសិន។ យើងនឹងរៀនរឿងនេះក្នុងជំពូកទីប្រាំមួយ។'),
 ('example', 2, 'paper-cutout', 'Worked Example: Check the Card\'s Math', ['700 steps × 8 = 5,600 examples seen', '5,600 ÷ 3,000 ≈ 1.9 passes', 'Card says "~3.5 epochs" → inconsistent'],
  'តោះគណនាពិនិត្យ card។ ប្រាំពីររយ steps គុណ batch ប្រាំបី ស្មើ ប្រាំពាន់ប្រាំមួយរយ ឧទាហរណ៍។ ចែកនឹងបីពាន់ ប្រហែល មួយក្បៀសប្រាំបួនជុំ ប៉ុន្តែ card សរសេរថា ប្រហែលបីក្បៀសប្រាំ epochs។ លេខនេះមិនស៊ីគ្នាទេ។'),
 ('limits', 5, 'checklist', 'Limitation · Memory Needs Not Documented', ['GPU memory for training: not stated', 'Full fine-tune needs more memory than LoRA'],
  'ដែនកំណត់ទីមួយ៖ ឯកសារមិនបានប្រាប់ថា ត្រូវការ GPU memory ប៉ុន្មានទេ។ ហើយ full fine-tune ត្រូវការ memory ច្រើនជាង LoRA។'),
 ('limits', 4, 'checklist', 'Limitation · Synthetic, English-Only Result', ['All training audio synthetic (Kokoro)', 'Real human speech untested · English only'],
  'ដែនកំណត់ទីពីរ៖ ក្នុងឧទាហរណ៍សហគមន៍ សំឡេងបង្ហាត់ទាំងអស់ ជាសំឡេងសំយោគ ហើយមិនទាន់សាកលើសំឡេងមនុស្សពិត។ វាជាភាសាអង់គ្លេសតែប៉ុណ្ណោះ។'),
 ('limits', 1, 'checklist', 'Limitation · Tuning and License', ['Hyper-parameters may need tuning', 'License inherited: LFM Open License v1.0'],
  'ដែនកំណត់ទីបី៖ settings អាចត្រូវកែសម្រាប់ទិន្នន័យរបស់យើង ហើយ model ដែល fine-tune ទទួលអាជ្ញាប័ណ្ណ LFM Open License ពី model ដើម។'),
 ('mistakes', 1, 'headline-story-provisional', 'Three Common Mistakes', ['Fine-tuning before trying prompts', 'Examples longer than 256 tokens (skipped)', 'Trusting one eval number'],
  'កំហុសទូទៅបី។ មួយ fine-tune មុនសាក prompt។ ពីរ ដាក់ឧទាហរណ៍វែងពេក ដែលត្រូវរំលង។ បី ជឿលើលេខវាយតម្លៃតែមួយ ដោយមិនពិនិត្យ។'),
 ('recap2', 5, 'checklist-pop', 'Six Ideas to Remember', ['Prompt first', 'ChatMessage data', 'Two commands', 'Full fine-tune', '21-minute example', 'Khmer = big project'],
  'ចងចាំ៖ សាក prompt មុន។ ទិន្នន័យជា ChatMessage។ Command ពីរ។ Full fine-tune។ ឧទាហរណ៍ម្ភៃមួយនាទី។ ហើយភាសាខ្មែរជាគម្រោងធំ។'),
 ('quiz', 3, 'phone-mockup', 'Does the Official Trainer Use LoRA?', ['A · Yes', 'B · No, full fine-tune'],
  'សំណួរ៖ តើ trainer ផ្លូវការរបស់ liquid-audio ប្រើ LoRA ឬទេ? A ប្រើ។ B មិនប្រើទេ វាជា full fine-tune។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · Full Fine-Tune', ['All weights are trained', 'More memory than LoRA'],
  'ចម្លើយគឺ B។ Trainer ផ្លូវការ បង្ហាត់ weights ទាំងអស់ ដូច្នេះវាត្រូវការ memory ច្រើនជាង LoRA។'),
 ('next', 5, 'headline-story-provisional', 'Next: How an AI Chatbot Makes Slides', ['Chapter 3 · Smart slides'],
  'មេរៀនបន្ទាប់ យើងចូលជំពូកទីបី៖ chatbot AI បង្កើតស្លាយ PowerPoint ដោយរបៀបណា។'),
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
(d / 'plan.py').write_text(f'# Lesson 2.3 · {title} · generated by scripts/prepare-avss-l07.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
REPO, MB = 'github.com/Liquid4All/liquid-audio · Liquid AI', 'huggingface.co/matbee/lfm2.5-audio-tool-aware-v2 · community (not official)'
IMG = {'l05': ('repo-finetune.png', REPO), 'l07': ('repo-commands.png', REPO), 'l08': ('train-args.png', REPO), 'l10': ('train-call.png', REPO),
       'l11': ('matbee-training-lines.png', MB), 'l16': ('matbee-limits.png', MB)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit card, code card or flow (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'source': 'train.py + README (2026-11-24), trainer.py + preprocess_jenny_tts.py (2026-11-23), matbee card (2026-11-24)',
        'train_py_defaults': {'context_length': 256, 'batch_size': 64, 'max_steps': 5000, 'warmup_steps': 250, 'lr': 1e-4},
        'jenny_rows_skipped_over_256_tokens': 163,
        'matbee': {'train': 3000, 'eval': 400, 'gpus': '2x RTX 4090', 'minutes': 21, 'steps': 700, 'effective_batch': 8, 'lr': 5e-5,
                   'examples_seen': 700 * 8, 'passes': round(700 * 8 / 3000, 2), 'card_epochs_claim': 3.5, 'overall_pct': 97}}
assert calc['matbee']['examples_seen'] == 5600 and calc['matbee']['passes'] == 1.87
(d / 'calculations.json').write_text(json.dumps(calc, ensure_ascii=False, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
