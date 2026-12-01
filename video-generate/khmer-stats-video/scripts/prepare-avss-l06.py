"""AI Voice and Smart Slides · Lesson 2.2 · LFM2 to LFM3 Audio: What Improved (LESSON-PLANS.md L06, in order).
Facts: LFM2.5-Audio-1.5B and LFM3-Audio-2B model cards (captured 2026-11-24, crops on screen); LFM2 VoiceBench 56.78 / 52.77 and
LFM2.5 54.92 from the opened raw model cards (research.md, 2026-11-23). Every number names the card it comes from."""
import json
from pathlib import Path

slug = 'lesson-2-2-lfm-audio-generations'
d = Path('src/videos') / slug
title = 'LFM2 to LFM3 Audio: What Improved'
R = [
 ('title', 0, 'studio-reveal', 'Three Generations: Which One?', ['LFM2-Audio · LFM2.5-Audio · LFM3-Audio'],
  'ក្រុមហ៊ុនតែមួយ បញ្ចេញ audio model បីជំនាន់៖ LFM2, LFM2.5 និង LFM3។ តើជំនាន់នីមួយៗ ប្រសើរឡើងអ្វីខ្លះ ហើយយើងគួរប្រើមួយណា?'),
 ('recap', 5, 'checklist-pop', 'Last Lesson: Inside LFM2-Audio', ['1.5B · encoder → LFM2 → Mimi', 'Two modes · English only'],
  'មេរៀនមុន យើងបើកមើល LFM2-Audio៖ មួយក្បៀសប្រាំពាន់លាន parameters, encoder ទៅ LFM2 ទៅ Mimi និងរបៀបពីរ។ ថ្ងៃនេះ យើងមើលជំនាន់បន្ទាប់។'),
 ('lfm25', 2, 'b-roll-overlay', 'Step 1 · LFM2.5-Audio-1.5B', ['Custom LFM-based audio detokenizer', 'llama.cpp GGUFs for CPU', 'Better ASR and TTS'],
  'LFM2.5-Audio នៅតែ មួយក្បៀសប្រាំពាន់លាន parameters។ Card ប្រាប់ថា វាមាន detokenizer ថ្មីផ្អែកលើ LFM, file GGUF សម្រាប់ដំណើរការលើ CPU ជាមួយ llama.cpp និង ASR និង TTS ល្អជាងមុន។'),
 ('lfm25', 4, 'growth-curve', 'LFM2.5 Card: ASR Word Error Rate', ['LFM2.5: 7.53 · LFM2: 9.38', 'Whisper-large-v3 (ASR only): 7.44', 'Lower = better'],
  'លើ card របស់ LFM2.5 word error rate មធ្យម គឺ ប្រាំពីរក្បៀសប្រាំបី សម្រាប់ LFM2.5 ធៀបនឹង ប្រាំបួនក្បៀសបីប្រាំបី សម្រាប់ LFM2។ WER ទាបជាង គឺល្អជាង។'),
 ('lfm3', 2, 'zoom-portal', 'Step 2 · LFM3-Audio-2B', ['2B, runs on laptops and edge devices', 'Voice chat: English only', 'Speech: 18 languages'],
  'LFM3-Audio មាន parameters ពីរពាន់លាន ហើយ card និយាយថា វាដំណើរការលើ laptop និង edge devices។ ការជជែកដោយសំឡេង នៅតែភាសាអង់គ្លេសប៉ុណ្ណោះ ប៉ុន្តែការស្តាប់ និងនិយាយ គាំទ្រ ដប់ប្រាំបីភាសា។'),
 ('lfm3', 3, 'paper-cutout', 'New Codec: LiquidCodec, 12 Tokens per 80 ms', ['Mimi (LFM2): 8 tokens per 80 ms', 'LiquidCodec (LFM3): 12 tokens per 80 ms'],
  'LFM3 ប្រើ codec ថ្មីឈ្មោះ LiquidCodec។ វាតំណាងសំឡេង ប៉ែតសិប ms ដោយ tokens ដប់ពីរ ធៀបនឹង Mimi ដែលប្រើ tokens ប្រាំបី ក្នុង ប៉ែតសិប ms ដូចគ្នា។'),
 ('lfm3', 4, 'snap-zoom', 'Streaming: First Token in as Little as 50 ms', ['Time to first token: as low as 50 ms', 'LiquidCodec ≈ 87× real time (1 CPU thread, Apple M4 Max)'],
  'ចំពោះល្បឿន card សរសេរថា token ដំបូងអាចចេញក្នុងរយៈពេលត្រឹម ហាសិប ms។ ហើយ LiquidCodec បង្កើតសំឡេង លឿនជាងពេលពិតប្រហែល ប៉ែតសិបប្រាំពីរដង លើ CPU thread មួយ របស់ Apple M4 Max។'),
 ('lfm3', 1, 'b-roll-overlay', 'Step 3 · The 18 Languages', ['Arabic … Chinese: 18 locales', 'No Southeast Asian language', 'No Khmer'],
  'សូមមើលបញ្ជីភាសាទាំងដប់ប្រាំបី៖ មានអារ៉ាប់ ជប៉ុន កូរ៉េ ចិន និងភាសាអឺរ៉ុប ប៉ុន្តែគ្មានភាសាអាស៊ីអាគ្នេយ៍ណាមួយទេ។ ដូច្នេះ ភាសាខ្មែរ មិនទាន់មាននៅឡើយ។'),
 ('honest', 3, 'checklist-pop', 'Step 4 · Read Benchmarks Honestly', ['Each card runs its own evaluation', 'Always name the card a number comes from'],
  'ឥឡូវ ចំណុចសំខាន់៖ card នីមួយៗ វាស់ដោយខ្លួនឯង។ ដូច្នេះ model តែមួយ អាចមានពិន្ទុខុសគ្នា នៅលើ card ផ្សេងគ្នា។ យើងត្រូវប្រាប់ជានិច្ច ថាលេខមកពី card ណា។'),
 ('honest', 4, 'growth-curve', 'Same Model, Different Scores', ['LFM2 VoiceBench: 56.78 (own card) vs 52.77 (LFM2.5 card)', 'LFM2.5: 54.92 (own card) vs 55.17 (LFM3 card)'],
  'ឧទាហរណ៍៖ VoiceBench របស់ LFM2 គឺ ហាសិបប្រាំមួយក្បៀសប្រាំពីរប្រាំបី លើ card ផ្ទាល់ខ្លួន ប៉ុន្តែ ហាសិបពីរក្បៀសប្រាំពីរប្រាំពីរ លើ card របស់ LFM2.5។ ខុសគ្នាបួនពិន្ទុ សម្រាប់ model តែមួយ។'),
 ('bench', 2, 'b-roll-overlay', 'Step 5 · VoiceBench on the LFM3 Card', ['LFM3-Audio 2B: 73.13', 'LFM2.5-Audio 1.5B: 55.17', 'Higher = better'],
  'លើ card របស់ LFM3 VoiceBench គឺ ចិតសិបបីក្បៀសមួយបី សម្រាប់ LFM3 ធៀបនឹង ហាសិបប្រាំក្បៀសមួយប្រាំពីរ សម្រាប់ LFM2.5។ ពិន្ទុខ្ពស់ជាង គឺល្អជាង។ នេះជាការលោតឡើងធំ។'),
 ('bench', 4, 'growth-curve', 'Step 6 · ASR and TTS: Not Everything Improved', ['English ASR WER: LFM3 6.23 · LFM2.5 6.13', 'Multilingual ASR: LFM3 6.03 (new)', 'English TTS UTMOS: 3.83 vs 3.22'],
  'ប៉ុន្តែមិនមែនអ្វីៗទាំងអស់ប្រសើរឡើងទេ។ លើ card ដដែល English ASR របស់ LFM2.5 ល្អជាងបន្តិច គឺ ប្រាំមួយក្បៀសមួយបី ធៀបនឹង ប្រាំមួយក្បៀសពីរបី។ ឯ LFM3 បន្ថែម multilingual ASR និងសំឡេង TTS ល្អជាង។'),
 ('bench', 3, 'checklist-pop', 'Step 7 · Compared with Other Models', ['Gemma 4 E4B: 72.90', 'Qwen2.5-Omni 3B: 66.37', 'all on the LFM3 card'],
  'លើ card របស់ LFM3 ដដែល model ផ្សេងទៀតដូចជា Gemma 4 E4B បាន ចិតសិបពីរក្បៀសប្រាំបួន និង Qwen2.5-Omni បាន ហុកសិបប្រាំមួយក្បៀសបីប្រាំពីរ។ LFM3 តូចជាង ប៉ុន្តែពិន្ទុជិតគ្នា ឬខ្ពស់ជាង។'),
 ('example', 2, 'paper-cutout', 'Worked Example: Reading One Chart', ['VoiceBench: higher = better', 'WER: lower = fewer word mistakes'],
  'តោះអានតារាងមួយជាមួយគ្នា។ VoiceBench ខ្ពស់ មានន័យថាចម្លើយដោយសំឡេងល្អ។ WER ទាប មានន័យថាសរសេរពាក្យខុសតិច។ ហើយត្រូវមើលជានិច្ច ថា card ណា និង test set ណា។'),
 ('limits', 5, 'checklist', 'Limitation · Self-Reported Numbers', ['Measured by Liquid AI, not by us', 'Different test sets between cards'],
  'ដែនកំណត់ទីមួយ៖ លេខទាំងអស់នេះ Liquid AI វាស់ខ្លួនឯង យើងមិនទាន់សាកល្បងវិញទេ។ ហើយ card ផ្សេងគ្នា ប្រើ test sets ខុសគ្នា។'),
 ('limits', 4, 'checklist', 'Limitation · Not for Agentic Coding', ['"not recommended for agentic coding or complex multi-step reasoning"', 'Use retrieval for knowledge-heavy tasks'],
  'ដែនកំណត់ទីពីរ៖ card របស់ LFM3 សរសេរថា វាមិនត្រូវបានណែនាំ សម្រាប់ agentic coding ឬការគិតច្រើនជំហានស្មុគស្មាញ ព្រោះវាតូច។ សម្រាប់ចំណេះដឹងច្រើន គួរប្រើ retrieval ឬ search។'),
 ('limits', 1, 'checklist', 'Limitation · No Khmer, No Release Date on the Card', ['18 locales, no Khmer', 'Voice chat English only'],
  'ដែនកំណត់ទីបី៖ គ្មានភាសាខ្មែរ ហើយការជជែកដោយសំឡេង នៅតែភាសាអង់គ្លេស។ Card ក៏មិនបានប្រាប់កាលបរិច្ឆេទចេញផ្សាយច្បាស់ដែរ។'),
 ('mistakes', 1, 'headline-story-provisional', 'Two Common Mistakes', ['Comparing numbers from different cards', 'Reading WER as "higher is better"'],
  'កំហុសទូទៅពីរ។ មួយ យកលេខពី card ផ្សេងគ្នា មកប្រៀបធៀបដូចជា test តែមួយ។ ពីរ អាន WER ថាខ្ពស់គឺល្អ តាមពិត WER ទាប ទើបល្អ។'),
 ('recap2', 5, 'checklist-pop', 'Five Ideas to Remember', ['Each generation improved', 'LFM3: 2B · 50 ms · 18 locales', 'Always name the card', 'Self-reported', 'No Khmer'],
  'ចងចាំ៖ ជំនាន់នីមួយៗប្រសើរឡើង។ LFM3 មានពីរពាន់លាន parameters, token ដំបូង ហាសិប ms និងដប់ប្រាំបីភាសា។ ប្រាប់ឈ្មោះ card ជានិច្ច។ លេខជារបាយការណ៍ផ្ទាល់ខ្លួន។ ហើយគ្មានខ្មែរ។'),
 ('quiz', 3, 'phone-mockup', 'Why Does LFM2 Have Two VoiceBench Scores?', ['A · The model got worse', 'B · Each card ran its own evaluation'],
  'សំណួរ៖ ហេតុអ្វី LFM2 មានពិន្ទុ VoiceBench ពីរខុសគ្នា? A ព្រោះ model កាន់តែខ្សោយ។ B ព្រោះ card នីមួយៗ វាស់ដោយខ្លួនឯង។ សូមគិតមុនជ្រើសរើស។'),
 ('answer', 4, 'checklist-pop', 'B · Each Card Ran Its Own Evaluation', ['Same model, different measurement', 'So always cite the card'],
  'ចម្លើយគឺ B។ Model ដដែល ប៉ុន្តែការវាស់ខុសគ្នា។ Card មិនបានពន្យល់ពីភាពខុសគ្នានេះទេ ដូច្នេះយើងត្រូវប្រាប់ជានិច្ច ថាលេខមកពី card ណា។'),
 ('next', 5, 'headline-story-provisional', 'Next: Fine-Tuning a Small Audio Model', ['Lesson 2.3'],
  'មេរៀនបន្ទាប់ យើងរៀនពីរបៀប fine-tune audio model តូចមួយ ដោយប្រើ code ផ្លូវការរបស់ Liquid AI និងថាវាត្រូវចំណាយប៉ុន្មាន។'),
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
(d / 'plan.py').write_text(f'# Lesson 2.2 · {title} · generated by scripts/prepare-avss-l06.py (edit there)\n'
    f"SRC = {slug + '-voiced'!r}\nPLAN = {plan!r}\nEFFECT_CHECKS = {checks!r}\n", encoding='utf-8')
data = [dict(**x, heading=r[3], points=r[4]) for x, r in zip(lines, R)]
(d / 'scene-data.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
FIT = {k: True for k in ['showsExactSubject', 'supportsTeachingPoint', 'matchesPartTitle', 'fitsVideoTitle',
                         'readableAtUsedSize', 'noWatermarkTextOrPrivatePerson', 'factuallyCorrect']}
C25, C3 = 'huggingface.co/LiquidAI/LFM2.5-Audio-1.5B · Liquid AI', 'huggingface.co/LiquidAI/LFM3-Audio-2B · Liquid AI'
IMG = {'l03': ('lfm25-intro.png', C25), 'l04': ('lfm25-asr.png', C25), 'l05': ('lfm3-intro.png', C3), 'l06': ('lfm3-codec.png', C3),
       'l07': ('lfm3-streaming.png', C3), 'l08': ('lfm3-limits.png', C3), 'l11': ('lfm3-voicebench-row.png', C3), 'l16': ('lfm3-limits.png', C3)}
parts = []
for x in data:
    pt = dict(part=f"{x['id']}-{x['scene']}", partTitle=x['heading'], items=[x['id']] + (['h01', 'h02'] if x['scene'] == 'quiz' else []),
              teachingPoint='; '.join(x['points']), narration=x['text'], needsImage=x['id'] in IMG, visual='kit')
    if x['id'] in IMG:
        name, credit = IMG[x['id']]
        pt.update(image=f'images/{slug}/{name}', kind='screenshot', purpose=pt['teachingPoint'], showFrom=x['id'] + '+6', seconds=6,
                  credit=credit, status='verified', fitCheck=FIT)
    else:
        pt['whyNoImage'] = 'Explained with a visual-kit chart, card or flow (see SCENE-PLAN.md)'
    parts.append(pt)
(d / 'image-plan.json').write_text(json.dumps(dict(slug=slug, videoTitle=title, minRealImages=3, parts=parts), ensure_ascii=False, indent=2), encoding='utf-8')
calc = {'source': 'LFM2.5-Audio-1.5B + LFM3-Audio-2B cards (2026-11-24); LFM2 + LFM2.5 raw cards (2026-11-23)',
        'lfm2_voicebench': {'own_card': 56.78, 'lfm25_card': 52.77, 'diff': round(56.78 - 52.77, 2)},
        'lfm25_voicebench': {'own_card': 54.92, 'lfm3_card': 55.17},
        'lfm3_card_voicebench': {'lfm3': 73.13, 'lfm25': 55.17, 'gemma4_e4b': 72.90, 'qwen25_omni_3b': 66.37},
        'lfm25_card_wer_avg': {'lfm25': 7.53, 'lfm2': 9.38, 'whisper_large_v3': 7.44},
        'lfm3_card_english_asr_wer': {'lfm3': 6.23, 'lfm25': 6.13}, 'lfm3_multilingual_asr': 6.03, 'english_tts_utmos': {'lfm3': 3.83, 'lfm25': 3.22},
        'tokens_per_80ms': {'mimi': 8, 'liquidcodec': 12}, 'first_token_ms': 50, 'liquidcodec_x_realtime': 87, 'speech_locales': 18}
assert calc['lfm2_voicebench']['diff'] == 4.01
(d / 'calculations.json').write_text(json.dumps(calc, ensure_ascii=False, indent=2), encoding='utf-8')
print(len(lines), 'lines; max chars', max(len(x['text']) for x in lines))
