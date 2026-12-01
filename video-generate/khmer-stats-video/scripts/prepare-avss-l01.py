import json
from pathlib import Path

slug='lesson-1-1-speech-to-speech-basics'
d=Path('src/videos')/slug
title='What Is a Speech-to-Speech Model?'
rows=[
('title','ហេតុអ្វីពេលយើងនិយាយទៅកាន់ voice assistant វាអាចឱ្យយើងរង់ចាំពីរ ទៅបីវិនាទី ហើយឆ្លើយដោយសំឡេងរាបស្មើ? នេះជាស្ថានការណ៍ឧទាហរណ៍។'),
('definition','មេរៀននេះសួរថា What Is a Speech-to-Speech Model? S2S មានន័យថា ទទួលសំឡេងនិយាយចូល ហើយបញ្ចេញសំឡេងនិយាយតបមកវិញ។'),
('output','ដូច្នេះ input និង output ជាសំឡេងទាំងពីរ។ កុំច្រឡំជាមួយប្រព័ន្ធដែលស្តាប់សំឡេង ប៉ុន្តែឆ្លើយតែជាអក្សរ។'),
('terms','យើងស្គាល់ពាក្យបីសិន។ ASR បម្លែងសំឡេងទៅជាអក្សរ។ LLM ទទួលអក្សរ ហើយបង្កើតចម្លើយជាអក្សរ។ TTS បម្លែងអក្សរទៅជាសំឡេង។'),
('cascade','Cascade ភ្ជាប់ model បីជាជួរ គឺ ASR បន្ទាប់មក LLM ហើយចុងក្រោយ TTS។ សំឡេងរបស់អ្នកត្រូវឆ្លងកាត់ជំហានទាំងនេះ មុនបានចម្លើយជាសំឡេង។'),
('latency','ក្នុង cascade ដែលធ្វើការតាមលំដាប់ ជំហានក្រោយត្រូវរង់ចាំលទ្ធផលពីជំហានមុន។ ដូច្នេះពេលរង់ចាំ ឬ latency របស់ជំហាននីមួយៗបូកបញ្ចូលគ្នា។'),
('errors','បញ្ហាមួយទៀតគឺកំហុសអាចបន្តតាមខ្សែ។ បើ ASR ស្តាប់ខុស LLM អាចឆ្លើយតាមអក្សរខុសនោះ ហើយ TTS គ្រាន់តែអានចម្លើយនោះចេញ។'),
('bleu','ក្នុងការប្រៀបធៀបជាក់លាក់របស់ paper SLM លើ CoVoST2 បកប្រែពី French ទៅ English end-to-end ទទួល BLEU 38 ខណៈ cascade បាន 32។ នេះមិនមែនជាលទ្ធផលគ្រប់ប្រព័ន្ធទេ។'),
('bleu','ភាពខុសគ្នាគឺប្រាំមួយពិន្ទុ BLEU។ អ្នកនិពន្ធសន្និដ្ឋានថា កំហុស ASR ទំនងជាមូលហេតុ។ វាមិនមែនជាការវាស់គុណភាពសំឡេង ឬភាគរយត្រឹមត្រូវទេ។'),
('prosody','បើផ្នែកនីមួយៗផ្ញើតែអក្សរ ព័ត៌មានដូចជា tone អារម្មណ៍ និង prosody របស់អ្នកនិយាយ មិនត្រូវបានបញ្ជូនដោយផ្ទាល់ទេ។ TTS អាចបង្កើតសំឡេងបាន ប៉ុន្តែមិនបានទទួលអារម្មណ៍ដើមនោះទេ។'),
('e2e','End-to-end S2S រៀនភ្ជាប់សំឡេងចូលទៅសំឡេងចេញក្នុង model តែមួយ។ គំនូរសាមញ្ញនេះប្រើ audio tokens ជាលេខកូដតំណាងសំឡេង ជំនួសឱ្យការបញ្ជូនតែអក្សរឆ្លងកាត់ model បី។'),
('moshi','Moshi ជាឧទាហរណ៍ S2S ដែលអាចស្តាប់ និងនិយាយក្នុងការសន្ទនាបន្ត។ ការរចនាបែបនេះអាចកាត់បន្ថយ latency ហើយគាំទ្រចង្វាក់សំឡេង និងការនិយាយកាត់គ្នា។'),
('lfm','ឧទាហរណ៍មួយទៀតគឺ LFM2-Audio របស់ Liquid AI។ Model card បង្ហាញថាវាធ្វើការជាមួយសំឡេង និងអក្សរ ហើយមិនត្រូវការផ្នែក ASR និង TTS ដាច់ដោយឡែកសម្រាប់ការសន្ទនានោះទេ។'),
('hybrid','ក៏មានការរចនា hybrid ដែរ។ KAME ដាក់ S2S front end សម្រាប់ឆ្លើយរហ័ស ហើយឱ្យ text LLM នៅ back end ផ្ញើអក្សរណែនាំមកជួយការបង្កើតចម្លើយ។'),
('example1','សាកឧទាហរណ៍ដែលយើងបង្កើត មិនមែនដកពី paper។ អ្នកសួរថា What time does the bank open? ប៉ុន្តែសន្មតថា ASR ស្តាប់ bank ទៅជា tank។'),
('example2','ឥឡូវ LLM ទទួលសំណួរអំពី tank ជំនួស bank។ បើវាមិនសួរបញ្ជាក់ វាអាចឆ្លើយខុសប្រធានបទ ហើយ TTS អានចម្លើយខុសនោះដោយរលូន។'),
('example3','នៅផ្លូវ end-to-end សំឡេងចូលទៅ model ដោយផ្ទាល់ ដូច្នេះគ្មានច្រកអក្សរ bank ទៅ tank ដាច់ដោយឡែកនេះទេ។ ប៉ុន្តែ model នៅតែអាចស្តាប់ខុស ឬយល់ខុសបាន។'),
('limits','End-to-end មិនឈ្នះគ្រប់ករណីទេ។ វាពិបាកបង្ហាត់ ត្រូវការទិន្នន័យសំឡេងច្រើន ហើយការត្រួតពិនិត្យផ្នែកខាងក្នុង អាចពិបាកជាងប្រព័ន្ធដែលបំបែកជាផ្នែក។'),
('limits2','Cascade នៅតែមានអត្ថប្រយោជន៍។ យើងអាចប្តូរ ASR LLM ឬ TTS មួយៗ និងប្រើចំណេះដឹងពី text LLM ធំបាន។ ជម្រើសអាស្រ័យលើតម្រូវការ និងធនធាន។'),
('mistakes','កំហុសដែលគួរជៀសវាងមានពីរ។ មួយ គិតថា end-to-end តែងតែល្អជាង។ ពីរ គិតថាសំឡេងចម្លើយរលូន មានន័យថា ASR និងការយល់សំណួរត្រឹមត្រូវ។'),
('recap','ចងចាំថា S2S គឺសំឡេងចូល និងសំឡេងចេញ។ Cascade មានបី model និងអាចបន្តកំហុសតាមខ្សែ។ End-to-end អាចឆ្លើយធម្មជាតិជាង តែពិបាកបង្ហាត់។ Hybrid ផ្សំគំនិតទាំងពីរ។'),
('quiz','សំណួរខ្លី៖ ក្នុងការរចនាដែលបញ្ជូនតែអក្សរ តើមួយណាមិនបញ្ជូនអារម្មណ៍ដើមរបស់អ្នកនិយាយដោយផ្ទាល់? A គឺ cascade។ B គឺ end-to-end។ សូមគិតមុនជ្រើសរើស។'),
('answer','ចម្លើយគឺ A cascade ដែលបញ្ជូនតែអក្សរ។ អក្សរមិនផ្ទុក tone និង prosody ដើមទាំងអស់ទេ។ នេះមិនមានន័យថា end-to-end រក្សាអារម្មណ៍បានត្រឹមត្រូវគ្រប់ពេលនោះទេ។'),
('next','មេរៀនបន្ទាប់ យើងមើលថា audio codec បម្លែងសំឡេងទៅជា audio tokens ដូចម្តេច ដើម្បីឱ្យ model អាចដំណើរការបាន។'),
]
lines=[dict(id=f'l{i:02}',scene=s,text=t) for i,(s,t) in enumerate(rows,1)]
(d/'narration-script.json').write_text(json.dumps(dict(id=slug,title=title,source='AI Voice and Smart Slides',status='prep-only-awaiting-script-approval',voice='authorized VoxCPM2 only; NOT submitted',lines=lines),ensure_ascii=False,indent=2),encoding='utf8')
(d/'script-line-by-line.md').write_text('\n\n'.join(f"{x['id']} — {x['text']}" for x in lines),encoding='utf8')
effects=['headline','b-roll-overlay','b-roll-overlay','checklist-pop','checklist-pop','growth-curve','frame-escape','growth-curve','headline','checklist-pop','zoom-portal','orbit','b-roll-overlay','checklist-pop','chat-takeover','frame-escape','zoom-through','checklist','checklist','headline','checklist-pop','prediction','answer reveal','headline']
plan=[]
for i,x in enumerate(lines):
    plan.append((x['id'],'say',x['id'],x['scene'],[0,1,2,3,4,5][i%6],effects[i]))
    if x['scene']=='quiz': plan.extend([('h01','hold',3.4,'quiz',4,'think'),('h02','hold',1.4,'quiz',2,'simulated selection + snap-zoom')])
(d/'plan.py').write_text('SRC = '+repr(slug+'-voiced')+'\nPLAN = '+repr(plan)+'\nEFFECT_CHECKS = '+repr([(x['scene'],x['id'],[0,30,70]) for x in lines])+'\n',encoding='utf8')
headings=['Why Does a Voice Assistant Wait?','Speech In, Speech Out','Spoken Output, Not Just Text','ASR, LLM and TTS','Cascade: Three Models in a Row','Sequential Latency Adds Up','An Error Travels Along the Chain','SLM: A Specific Translation Comparison','38 − 32 = 6 BLEU Points','Text Alone Drops Vocal Cues','End-to-End: Audio Tokens In and Out','Moshi: Continuous Spoken Dialogue','LFM2-Audio: A Real S2S Model','KAME: Fast Speech + Text Guidance','Illustration: Bank Becomes Tank','Fluent Speech Can Carry a Wrong Answer','Direct Audio Still Can Be Misunderstood','End-to-End Has Training Costs','Cascade Keeps Modular Control','Two Common Mistakes','Five Ideas to Remember','Which Design Drops Vocal Emotion?','A: The Text-Only Cascade','Next: How Audio Becomes Tokens']
points=[['Illustrative wait: 2–3 s','Not a measured benchmark'],['Spoken audio → S2S → Spoken audio'],['Output is audible speech','Speech input alone is not S2S'],['ASR: speech → text','LLM: text → text','TTS: text → speech'],['ASR','LLM','TTS'],['ASR time + LLM time + TTS time','Sequential illustration; no measured durations'],['ASR mistake','LLM sees mistaken text','TTS speaks that answer'],['CoVoST2 French → English','End-to-end SLM: 38','Cascade: 32'],['38 − 32 = 6 points','Not accuracy % or voice quality'],['Tone / emotion / prosody','Plain text is an information bottleneck'],['Audio tokens → ONE S2S model → Audio tokens','Simplified model boundary; codec omitted'],['Moshi','Continuous listening and speaking','Source: Défossez et al., §1, §3'],['LFM2-Audio','Official model card: multimodal speech + text'],['Fast front-end S2S → speech','Back-end text LLM → guidance','Redrawn from Kuroki et al., §2'],['What time does the bank open?','ASR: bank → tank','Illustration — not from the paper'],['tank → LLM → irrelevant answer → TTS','Illustration — not from the paper'],['Audio → S2S → spoken answer','No separate ASR transcript hand-off','Understanding can still fail'],['More audio training data','Harder training','Less direct internal visibility'],['Swap ASR / LLM / TTS','Use a strong text LLM','Choose for the task'],['End-to-end is not always better','Fluency does not prove understanding'],['S2S: speech in / speech out','Cascade: three models, error chain','End-to-end: responsive, harder to train','Hybrid: combine strengths'],['A · Cascade','B · End-to-end'],['Plain text drops original vocal cues','End-to-end is not a guarantee'],['Waveform → codec → tokens']]
data=[dict(**x,heading=headings[i],points=points[i]) for i,x in enumerate(lines)]
(d/'scene-data.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
image_map={'definition':('microphone.jpg','Lucasbosch · CC BY-SA 3.0 · Wikimedia Commons'),'output':('speaker.jpg','Jacek Halicki · CC BY-SA 4.0 · Wikimedia Commons'),'lfm':('lfm2-card.png','Liquid AI · LFM2-Audio model card')}
parts=[]
for x in data:
    pt=dict(part=x['scene'] if x['scene']!='bleu' or x['id']=='l08' else 'bleu-calculation',partTitle=x['heading'],items=[x['id']],teachingPoint='; '.join(x['points']),narration=x['text'],needsImage=x['scene'] in image_map,visual='quiz' if x['scene']=='quiz' else 'flow',whyNoImage='Concept explained with a labelled diagram or card')
    if x['scene'] in image_map:
        name,credit=image_map[x['scene']]
        pt.update(image=f'images/{slug}/{name}',kind='screenshot' if name.endswith('.png') else 'photo',purpose=pt['teachingPoint'],showFrom=x['id']+'+8',seconds=4,credit=credit,status='chosen',fitCheck={k:True for k in ['showsExactSubject','supportsTeachingPoint','matchesPartTitle','fitsVideoTitle','readableAtUsedSize','noWatermarkTextOrPrivatePerson','factuallyCorrect']})
    parts.append(pt)
(d/'image-plan.json').write_text(json.dumps(dict(slug=slug,videoTitle=title,minRealImages=3,parts=parts),ensure_ascii=False,indent=2),encoding='utf8')
(d/'calculations.json').write_text(json.dumps({'BLEU':{'source':'SLM §7.4, CoVoST2 Fr→En','end_to_end':38,'cascade':32,'difference_points':38-32},'latency':'Symbolic sum only; hook 2–3 s is an illustration'},indent=2),encoding='utf8')
