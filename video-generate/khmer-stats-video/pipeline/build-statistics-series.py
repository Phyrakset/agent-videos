"""Author the new complete lesson; previous editions are immutable."""
from pathlib import Path
import json,hashlib
ROOT=Path(__file__).resolve().parents[1]
ID='statistics-complete-series'
slides=[]
def slide(part,title,english,kind,beats,values=None):
    slides.append(dict(id=f's{len(slides)+1:02}',part=part,title=title,english=english,kind=kind,beats=[dict(speech=b[0],label=b[1],detail=b[2]) for b in beats],values=values or []))

slide(1,'តើស្ថិតិជាអ្វី?','Statistics • Part 1: From questions to evidence','process',[
('តើស្ថិតិជាអ្វី? នៅផ្នែកទីមួយ យើងចាប់ផ្ដើមពីសំណួរងាយមួយ។ បណ្ណាល័យមួយចង់ដឹងថា គួរទិញកាសែតប្រភេទណាច្រើនជាងគេ។','សំណួរជាក់ស្ដែង','Which newspaper categories should a library stock?'),
('បើស្មានតាមចំណូលចិត្តរបស់យើងផ្ទាល់ ចម្លើយអាចមិនត្រូវនឹងអ្នកអានផ្សេងទៀត។ យើងត្រូវការទិន្នន័យ ដើម្បីមានភស្តុតាង។','ពីការស្មាន → ភស្តុតាង','Personal preference alone does not describe everyone.'),
('ស្ថិតិ គឺជាវិទ្យាសាស្ត្រនៃការប្រមូល ការរៀបចំ ការវិភាគ ការបកស្រាយ និងការបង្ហាញទិន្នន័យ ដើម្បីឆ្លើយសំណួរ។','Statistics','Collect → organize → analyze → interpret → present')])
slide(1,'កំណត់ថា យើងចង់ដឹងអំពីអ្នកណា','Population, sample and variable','population',[
('ដំបូង កំណត់ប្រជាជនគោលដៅ ឬ Population។ ក្នុងឧទាហរណ៍សន្មតនេះ គឺមនុស្សពេញវ័យទាំងអស់ ដែលរស់នៅក្នុងស្រុកមួយ។','Population','All adult residents of one fictional district'),
('យើងមិនបានសួរគ្រប់គ្នាទេ។ យើងជ្រើសមនុស្សមួយរយនាក់មកសួរ។ មនុស្សមួយរយនាក់នេះ ហៅថាគំរូ ឬ Sample។','Sample','100 selected adult residents'),
('អ្វីដែលយើងកត់ត្រាសម្រាប់មនុស្សម្នាក់ៗ គឺប្រភេទកាសែតដែលគាត់ចូលចិត្ត។ នេះហៅថា អថេរ ឬ Variable។ ម្នាក់ជ្រើសតែមួយប្រភេទ។','Variable','One preferred newspaper category per respondent')])
slide(1,'ពីចម្លើយទៅការបកស្រាយ','Collect → check → summarize → explain','process',[
('ពេលប្រមូលចម្លើយ យើងប្រើសំណួរដូចគ្នាសម្រាប់គ្រប់គ្នា ហើយពិនិត្យថា មិនមានចម្លើយស្ទួន ឬចម្លើយបាត់ដែលត្រូវមើលរំលង។','១ • ប្រមូល និងពិនិត្យ','Same question • check duplicates and missing responses'),
('បន្ទាប់មក រាប់ចម្លើយតាមប្រភេទ គណនាភាគរយ ហើយបង្ហាញជាតារាង ឬក្រាហ្វ។ វាជួយបម្លែងចម្លើយរាយប៉ាយ ទៅជាព័ត៌មានដែលអានបានងាយ។','២ • វិភាគ និងបង្ហាញ','Responses → counts → percentages → chart'),
('ចុងក្រោយ បកស្រាយថា លទ្ធផលប្រាប់អ្វី និងមានដែនកំណត់អ្វី។ ក្រាហ្វស្អាតមួយ មិនអាចធ្វើឱ្យគំរូដែលលំអៀង ក្លាយជាគំរូល្អបានទេ។','៣ • បកស្រាយដោយប្រុងប្រយ័ត្ន','A polished chart cannot repair biased sampling.')])
slide(1,'សំណួរ ២ ប្រភេទ','Descriptive vs Inferential','compare',[
('ស្ថិតិមានពីរផ្នែកសំខាន់។ សំណួរថា មនុស្សមួយរយនាក់ដែលយើងបានសួរ ឆ្លើយយ៉ាងដូចម្តេច គឺការពិពណ៌នាទិន្នន័យដែលយើងមាន។','Descriptive Statistics','What did the observed respondents say?'),
('សំណួរថា តើចម្លើយរបស់ពួកគេអាចជួយប៉ាន់ប្រមាណចំណូលចិត្តរបស់មនុស្សពេញវ័យក្នុងស្រុកទាំងមូលឬទេ គឺស្ថិតិអនុមាន។','Inferential Statistics','What can the sample tell us about the target population?'),
('ចំណុចខុសគ្នា គឺវិសាលភាពនៃសេចក្តីសន្និដ្ឋាន។ ផ្នែកបន្ទាប់ យើងនឹងរៀនសង្ខេបទិន្នន័យ ដោយគណនាផ្ទាល់មួយជំហានម្តង។','ចងចាំ','Describe observed data • infer beyond it with uncertainty')])

slide(2,'មធ្យមភាគ គណនាយ៉ាងដូចម្តេច?','Part 2: Mean, median and mode','numbers',[
('ផ្នែកទីពីរ យើងរៀនមធ្យមភាគ មេដ្យាន និងម៉ូដ។ សន្មតថា មនុស្សប្រាំនាក់ អានកាសែតក្នុងមួយថ្ងៃ ចំនួនពីរ បី បី បួន និងប្រាំបីនាទី។','ទិន្នន័យសន្មត • នាទី','Daily reading time for five people'),
('មធ្យមភាគ ឬ Mean គឺយកតម្លៃទាំងអស់បូកចូលគ្នា។ ពីរ បូកបី បូកបី បូកបួន បូកប្រាំបី ស្មើម្ភៃនាទី។','១ • បូកតម្លៃ','2 + 3 + 3 + 4 + 8 = 20 minutes'),
('មានមនុស្សប្រាំនាក់ ដូច្នេះ យកម្ភៃចែកនឹងប្រាំ បានបួននាទី។ មធ្យមភាគស្មើបួន មិនមានន័យថា មនុស្សគ្រប់គ្នាអានបួននាទីនោះទេ។','២ • ចែកនឹងចំនួនតម្លៃ','Mean = 20 ÷ 5 = 4 minutes')],[2,3,3,4,8])
slide(2,'មេដ្យាន៖ តម្លៃនៅកណ្ដាល','Median: sort first, then find the middle','numbers',[
('មេដ្យាន ឬ Median ជាតម្លៃនៅកណ្ដាល ក្រោយរៀបតម្លៃពីតូចទៅធំ។ ក្នុងទិន្នន័យនេះ លំដាប់គឺពីរ បី បី បួន និងប្រាំបី។','១ • រៀបពីតូចទៅធំ','2, 3, 3, 4, 8'),
('មានប្រាំតម្លៃ ដូច្នេះតម្លៃទីបីនៅកណ្ដាល។ មានពីរតម្លៃនៅខាងឆ្វេង និងពីរតម្លៃនៅខាងស្ដាំ។ មេដ្យានស្មើបីនាទី។','២ • រកកណ្ដាល','Median = third ordered value = 3 minutes'),
('បើមានចំនួនតម្លៃគូ ត្រូវយកតម្លៃកណ្ដាលពីរ មកគណនាមធ្យមភាគ។ ឧទាហរណ៍ ពីរ បី បួន ប្រាំបី មានមេដ្យាន បីបូកបួន ចែកពីរ ស្មើបីក្បៀសប្រាំ។','បើចំនួនតម្លៃគូ','For [2, 3, 4, 8]: median = (3 + 4) ÷ 2 = 3.5')],[2,3,3,4,8])
slide(2,'ម៉ូដ៖ អ្វីលេចឡើងញឹកញាប់ជាងគេ?','Mode: most frequent value or category','frequency',[
('ម៉ូដ ឬ Mode ជាតម្លៃដែលលេចឡើងញឹកញាប់ជាងគេ។ ក្នុងទិន្នន័យពីរ បី បី បួន ប្រាំបី លេខបីមានពីរដង ហើយលេខផ្សេងទៀតមានតែមួយដង។','រាប់ចំនួនដង','2: once • 3: twice • 4: once • 8: once'),
('ដូច្នេះ ម៉ូដស្មើបីនាទី។ ម៉ូដក៏ប្រើសម្រាប់ទិន្នន័យជាប្រភេទ ដូចជាប្រភេទកាសែតបានដែរ។ គ្រាន់តែរកប្រភេទដែលមានអ្នកជ្រើសច្រើនជាងគេ។','Mode = 3 minutes','For categories: choose the category with the highest count.'),
('ប៉ុន្តែយើងមិនយកឈ្មោះកាសែតទៅបូក ហើយចែក ដើម្បីរកមធ្យមភាគទេ។ ត្រូវជ្រើសរើសវិធីសង្ខេប ឱ្យសមនឹងប្រភេទទិន្នន័យ។','ជ្រើសឧបករណ៍ឱ្យសម','Category labels have a mode, but no arithmetic mean.')],[2,3,3,4,8])
slide(2,'ហេតុអ្វីត្រូវការលើសពីមធ្យមភាគ?','An extreme value can change the mean','compare',[
('ឥឡូវ ប្ដូរតម្លៃប្រាំបី ទៅជាម្ភៃប្រាំបី។ ទិន្នន័យក្លាយជាពីរ បី បី បួន ម្ភៃប្រាំបី។ ផលបូកថ្មីស្មើសែសិប ចែកប្រាំ បានមធ្យមភាគប្រាំបី។','ការប្រៀបធៀបសន្មត','[2, 3, 3, 4, 28] → sum 40 → mean 8'),
('ប៉ុន្តែមេដ្យាននៅតែបី ព្រោះតម្លៃនៅកណ្ដាលមិនប្ដូរ។ នេះបង្ហាញថា មធ្យមភាគងាយប្រែប្រួលតាមតម្លៃខ្ពស់ ឬទាបខ្លាំង ជាងមេដ្យាន។','មេដ្យាននៅតែ 3','Mean: 4 → 8 • Median: 3 → 3'),
('យើងមិនគួរលុបតម្លៃខ្ពស់ ដោយគ្រាន់តែវាខុសពីគេនោះទេ។ ត្រូវពិនិត្យបរិបទ។ ចងចាំ Mean ជាការចែកស្មើ Median ជាកណ្ដាល និង Mode ជាអ្វីញឹកញាប់បំផុត។','ជ្រើសតាមបរិបទ','Mean = share equally • Median = middle • Mode = most frequent')])

slide(3,'មធ្យមភាគដូចគ្នា តែទិន្នន័យខុសគ្នា','Part 3: Spread, standard deviation and frequency','spread',[
('ផ្នែកទីបី សួរថា ទិន្នន័យរាយប៉ាយកម្រិតណា។ ក្រុមទីមួយមានបួន បួន បួន បួន បួន។ ក្រុមទីពីរមានសូន្យ ពីរ បួន ប្រាំមួយ ប្រាំបី។','ពីរក្រុមសន្មត • នាទី','A: [4,4,4,4,4]   B: [0,2,4,6,8]'),
('ក្រុមទាំងពីរមានផលបូកម្ភៃ និងមធ្យមភាគបួនដូចគ្នា។ តែក្រុមទីមួយ គ្រប់តម្លៃដូចគ្នា។ ក្រុមទីពីរ មានតម្លៃឆ្ងាយពីមធ្យមភាគច្រើនជាង។','Mean A = Mean B = 4','Same center does not imply the same spread.'),
('ដូច្នេះ របាយការណ៍តែមធ្យមភាគ មិនគ្រប់គ្រាន់ទេ។ គម្លាតស្តង់ដារ ឬ Standard Deviation ជួយសង្ខេបការរាយប៉ាយជុំវិញមធ្យមភាគ ជាឯកតាដូចទិន្នន័យដើម។','Standard Deviation','Spread around the mean • measured in minutes')])
slide(3,'គណនា Sample Standard Deviation','Step 1: deviations, then squared deviations','deviations',[
('យើងត្រឡប់មកគំរូពីរ បី បី បួន ប្រាំបី ដែលមានមធ្យមភាគបួន។ ដកបួនចេញពីតម្លៃនីមួយៗ បានដកពីរ ដកមួយ ដកមួយ សូន្យ និងបួន។','១ • ដកមធ្យមភាគ','x − 4:  −2, −1, −1, 0, 4'),
('ដើម្បីមិនឱ្យគម្លាតវិជ្ជមាន និងអវិជ្ជមានបូកបាត់គ្នា យើងលើកការេគម្លាតនីមួយៗ។ បានបួន មួយ មួយ សូន្យ និងដប់ប្រាំមួយ។','២ • លើកការេ','(x − 4)²:  4, 1, 1, 0, 16'),
('បូកការេទាំងនេះ ស្មើម្ភៃពីរ។ ជំហាននេះប្រាប់ថា តម្លៃឆ្ងាយពីមធ្យមភាគច្រើន មានឥទ្ធិពលលើការវាស់រាយប៉ាយច្រើនជាង។','៣ • បូកការេគម្លាត','4 + 1 + 1 + 0 + 16 = 22')],[2,3,3,4,8])
slide(3,'ពី Variance ទៅ Standard Deviation','Step 2: sample denominator and square root','equation',[
('ព្រោះយើងកំពុងគណនាគម្លាតស្តង់ដារគំរូ តាមរូបមន្តទូទៅ យកម្ភៃពីរ ចែកនឹងចំនួនតម្លៃ ដកមួយ។ មានប្រាំតម្លៃ ដូច្នេះចែកនឹងបួន។','៤ • ចែកនឹង n − 1','Sample variance: 22 ÷ (5 − 1) = 5.5 min²'),
('ម្ភៃពីរចែកបួន ស្មើប្រាំក្បៀសប្រាំ។ នេះជា Variance មានឯកតានាទីការេ។ បន្ទាប់មក យកឫសការេ បានប្រហែលពីរក្បៀសបីប្រាំនាទី។','៥ • យកឫសការេ','Sample SD: s = √5.5 ≈ 2.35 minutes'),
('ចំណាំ រូបមន្តនេះសម្រាប់គំរូ។ បើទិន្នន័យទាំងប្រាំ ជាប្រជាជនគោលដៅទាំងមូល រូបមន្តគម្លាតស្តង់ដារប្រជាជន ចែកនឹងប្រាំវិញ។ ត្រូវបញ្ជាក់ថា យើងកំពុងគណនាអ្វី។','បែងចែករូបមន្តឱ្យច្បាស់','Sample SD uses n − 1 • Population SD uses N')])
slide(3,'តារាងប្រេកង់ និងក្រាហ្វ','Count first; draw a chart from those same counts','frequency',[
('តារាងប្រេកង់ គឺរាប់ថា តម្លៃនីមួយៗមានប៉ុន្មានដង។ លេខពីរមានមួយដង លេខបីមានពីរដង លេខបួនមានមួយដង និងលេខប្រាំបីមានមួយដង។','Frequency table','Value 2 → 1 • 3 → 2 • 4 → 1 • 8 → 1'),
('បូកប្រេកង់បានប្រាំ ស្មើនឹងចំនួនទិន្នន័យដើម។ ក្នុងក្រាហ្វដុំ កម្ពស់ដុំត្រូវតែត្រូវនឹងចំនួនដង ហើយអ័ក្សចំនួនចាប់ផ្ដើមពីសូន្យ។','ពិនិត្យសរុប','1 + 2 + 1 + 1 = 5 observations'),
('ដូច្នេះ ស្ថិតិពិពណ៌នាជួយសង្ខេប ទាំងទីតាំងកណ្ដាល ការរាយប៉ាយ និងលំនាំទិន្នន័យ។ ផ្នែកបន្ទាប់ យើងយកវិធីសង្ខេបនេះ ទៅប្រើជាមួយការស្ទង់មតិមួយរយនាក់។','សង្ខេបមេរៀន','Center + spread + frequencies + charts')],[2,3,3,4,8])

slide(4,'ស្ទង់មតិ ១០០ នាក់','Part 4: A survey from counts to inference','survey',[
('ផ្នែកទីបួន យើងត្រឡប់ទៅសំណួរកាសែត។ នេះជាទិន្នន័យសន្មត សម្រាប់បង្រៀន មិនមែនជាលទ្ធផលស្រាវជ្រាវពិត។ យើងសួរមនុស្សពេញវ័យមួយរយនាក់ ម្នាក់ជ្រើសមួយប្រភេទ។','Illustrative survey • n = 100','One preferred category per adult respondent'),
('មនុស្សសែសិបប្រាំនាក់ ជ្រើសកាសែតទូទៅ សាមសិបនាក់ជ្រើសកីឡា និងម្ភៃប្រាំនាក់ជ្រើសជំនួញ។ បូកសែសិបប្រាំ សាមសិប និងម្ភៃប្រាំ បានមួយរយ។','រាប់ចម្លើយ','General 45 • Sports 30 • Business 25'),
('តារាងនេះប្រាប់ថា ក្នុងគំរូដែលយើងបានសួរ កាសែតទូទៅមានអ្នកជ្រើសច្រើនជាងគេ។ វាជាម៉ូដរបស់អថេរប្រភេទនេះ។','Mode = General','Highest count: 45 out of 100')],[45,30,25])
slide(4,'ពីចំនួនទៅភាគរយ','Descriptive: exactly what the sample contains','survey',[
('ដើម្បីរកភាគរយ យកចំនួនអ្នកជ្រើសប្រភេទនោះ ចែកនឹងចំនួនអ្នកឆ្លើយសរុប រួចគុណមួយរយ។ សែសិបប្រាំ ចែកមួយរយ គុណមួយរយ ស្មើសែសិបប្រាំភាគរយ។','General: 45%','45 ÷ 100 × 100 = 45%'),
('តាមវិធីដូចគ្នា កីឡាសាមសិបភាគរយ និងជំនួញម្ភៃប្រាំភាគរយ។ ភាគរយទាំងបីបូកបានមួយរយ ព្រោះម្នាក់ជ្រើសតែមួយប្រភេទ ហើយគ្រប់ចម្លើយត្រូវបានរាប់។','ពិនិត្យភាគរយ','45% + 30% + 25% = 100%'),
('នេះជាស្ថិតិពិពណ៌នា។ យើងអាចនិយាយច្បាស់ថា សែសិបប្រាំភាគរយនៃអ្នកឆ្លើយក្នុងគំរូ ចូលចិត្តកាសែតទូទៅ។ មិនទាន់អាចនិយាយថា ជាភាគរយរបស់មនុស្សក្នុងស្រុកទាំងអស់ទេ។','Descriptive statement','45% of these respondents chose General.')],[45,30,25])
slide(4,'តើអាចសន្និដ្ឋានហួសពីគំរូទេ?','Inference depends on how the sample was selected','population',[
('បើចង់ប៉ាន់ប្រមាណសម្រាប់មនុស្សពេញវ័យទាំងអស់ក្នុងស្រុក ត្រូវពិនិត្យរបៀបជ្រើសគំរូ។ ឧទាហរណ៍ ជ្រើសដោយចៃដន្យ ពីបញ្ជីដែលគ្របដណ្ដប់ប្រជាជនគោលដៅបានល្អ។','Representative sampling','Target frame + random selection + response coverage'),
('បើសួរតែក្នុងក្រុមអ្នកគាំទ្រកីឡាតាមអ៊ីនធឺណិត អ្នកដែលមិនប្រើអ៊ីនធឺណិត ឬមិនចូលក្រុមនោះ អាចមិនមានឱកាសឆ្លើយ។ លទ្ធផលអាចលំអៀង។','Selection bias','A sports-fan online poll can exclude other residents.'),
('ចំនួនអ្នកឆ្លើយច្រើន មិនធានាថាគំរូតំណាងល្អទេ។ គំរូធំ ប៉ុន្តែជ្រើសលំអៀង នៅតែអាចផ្ដល់ការប៉ាន់ប្រមាណខុស។','ច្រើន មិនស្មើ តំណាងល្អ','A larger biased sample does not automatically remove bias.')])
slide(4,'ចម្លើយគំរូ អាចប្រែប្រួល','Sampling variability','compare',[
('សូម្បីជ្រើសគំរូដោយចៃដន្យបានល្អ ក៏គំរូមួយរយនាក់ផ្សេងទៀត អាចផ្ដល់ចម្លើយខុសពីសែសិបប្រាំភាគរយ។ នេះហៅថា ការប្រែប្រួលតាមគំរូ។','Different samples, different estimates','A new random sample need not give exactly 45%.'),
('ក្នុងស្ថិតិអនុមាន យើងប្រើភាគរយគំរូ ជាការប៉ាន់ប្រមាណភាគរយប្រជាជន។ ប៉ុន្តែការប៉ាន់ប្រមាណនេះ មានភាពមិនប្រាកដប្រជា ដែលត្រូវរាយការណ៍ផងដែរ។','Sample statistic → population parameter','Observed 45% → an estimate of an unknown population share'),
('ចងចាំថា ការពិពណ៌នាគំរូ និងការប៉ាន់ប្រមាណប្រជាជន ជាចម្លើយពីរផ្សេងគ្នា ទោះបីប្រើទិន្នន័យដូចគ្នាក៏ដោយ។ ផ្នែកបន្ទាប់ យើងបង្ហាញភាពមិនប្រាកដប្រជាជាចន្លោះ។','Next: confidence intervals','Keep the target population and assumptions explicit.')])

slide(5,'ហេតុអ្វី 45% មិនគ្រប់គ្រាន់?','Part 5: Confidence intervals, explained','interval',[
('ផ្នែកទីប្រាំ យើងមានសែសិបប្រាំនាក់ ក្នុងមួយរយនាក់ ជ្រើសកាសែតទូទៅ។ សែសិបប្រាំភាគរយ ជាការប៉ាន់ប្រមាណមួយចំណុច មិនមែនជាចម្លើយច្បាស់លាស់របស់ប្រជាជនទាំងមូល។','Point estimate: 45%','Observed sample share, used to estimate population share'),
('យើងបន្ថែមចន្លោះប៉ាន់ប្រមាណ ឬ Confidence Interval ដើម្បីបង្ហាញភាពមិនប្រាកដប្រជាដោយសារការជ្រើសគំរូ។ វាមិនធានាថា គំរូគ្មានលំអៀងទេ។','Estimate + sampling uncertainty','An interval does not repair selection bias.'),
('ក្នុងឧទាហរណ៍នេះ យើងសន្មតថា គំរូជ្រើសចៃដន្យ មានភាពឯករាជ្យ និងតំណាងប្រជាជនគោលដៅធំបានសមរម្យ។ បើសន្មតទាំងនេះមិនសម លទ្ធផលត្រូវពិនិត្យឡើងវិញ។','Assumptions matter','Independent representative random sample • large population')])
slide(5,'អានចន្លោះប៉ាន់ប្រមាណ','Illustrative 95% Wilson confidence interval','interval',[
('ដោយប្រើវិធី Wilson សម្រាប់ភាគរយគំរូ សែសិបប្រាំក្នុងមួយរយ ចន្លោះទំនុកចិត្តកៅសិបប្រាំភាគរយ គឺប្រហែលសាមសិបប្រាំក្បៀសប្រាំមួយ ដល់ហាសិបបួនក្បៀសប្រាំបីភាគរយ។','95% Wilson CI','35.6% — 54.8%'),
('ចន្លោះនេះទូលាយជាងតម្លៃសែសិបប្រាំតែមួយ ព្រោះយើងបានឃើញតែគំរូ មិនមែនប្រជាជនទាំងមូល។ យើងបង្ហាញចំណុចប៉ាន់ប្រមាណ និងចន្លោះនៅលើអ័ក្សភាគរយដូចគ្នា។','Point + interval','Point estimate 45% • interval 35.6%–54.8%'),
('ចន្លោះនេះសម្រាប់ភាគរយប្រជាជនដែលចូលចិត្តកាសែតទូទៅ មិនមែននិយាយថា មនុស្សម្នាក់ៗចូលចិត្តចន្លោះប៉ុន្មានភាគរយនោះទេ។ វាក៏មិនមែនជាលទ្ធផលស្ទង់មតិពិតដែរ។','What is being estimated?','The population proportion, not an individual preference.')])
slide(5,'តើ 95% មានន័យដូចម្តេច?','Repeated sampling explains confidence','coverage',[
('កៅសិបប្រាំភាគរយនៅទីនេះ ពិពណ៌នាវិធីសាស្ត្រ។ ស្រមៃថា យើងជ្រើសគំរូថ្មីម្ដងហើយម្ដងទៀត ហើយគណនាចន្លោះតាមវិធីដូចគ្នា។','Repeat the same procedure','New random sample → new confidence interval'),
('នៅក្រោមសន្មតដែលសមស្រប ចន្លោះទាំងនោះប្រហែលកៅសិបប្រាំភាគរយ នឹងគ្របដណ្ដប់តម្លៃប្រជាជនពិត។ មិនមែនគ្រប់ចន្លោះទាំងអស់នឹងត្រូវទេ។','Long-run coverage ≈ 95%','Some intervals miss the fixed true population proportion.'),
('ដូច្នេះ កុំអានវាថា កៅសិបប្រាំភាគរយនៃមនុស្សស្ថិតក្នុងចន្លោះនេះ។ ហើយក្នុងការបកស្រាយបែបនេះ យើងមិនដាក់ប្រូបាប៊ីលីតេកៅសិបប្រាំភាគរយ ទៅលើតម្លៃប្រជាជនថេរ នៅក្នុងចន្លោះដែលគណនារួចទេ។','Avoid a common mistake','Confidence describes the interval procedure, not 95% of people.')])
slide(5,'ចន្លោះ មិនមែនជាការធានា','Separate sampling uncertainty from bias','compare',[
('នៅក្រោមការរចនាស្ទង់មតិ និងវិធីសាស្ត្រដូចគ្នា គំរូធំជាង ជាទូទៅផ្ដល់ចន្លោះតូចជាង។ ប៉ុន្តែបើអ្នកឆ្លើយមិនតំណាងប្រជាជន ការប៉ាន់ប្រមាណនៅតែអាចលំអៀង។','Precision and bias differ','More data can reduce sampling error; bias can remain.'),
('ពេលរាយការណ៍ ត្រូវប្រាប់ថា សួរអ្នកណា ជ្រើសយ៉ាងដូចម្តេច ចំនួនប៉ុន្មាន ភាគរយគំរូប៉ុន្មាន និងចន្លោះគណនាតាមវិធីណា។','Report the whole context','Target + sampling method + n + estimate + interval method'),
('ឥឡូវយើងយល់ពីការប៉ាន់ប្រមាណ។ ផ្នែកចុងក្រោយ នឹងឆ្លើយសំណួរផ្សេងទៀត គឺតើទិន្នន័យផ្ទុយនឹងសេចក្តីអះអាងមួយ កម្រិតណា។','Next: hypothesis testing','Estimation asks how much; testing evaluates a specified claim.')])

slide(6,'Hypothesis Testing ជាអ្វី?','Part 6: Test a claim, then check your understanding','hypothesis',[
('ផ្នែកទីប្រាំមួយ សន្មតថា យើងចង់វាយតម្លៃសេចក្តីអះអាងថា ពាក់កណ្ដាលនៃមនុស្សពេញវ័យក្នុងស្រុក ចូលចិត្តកាសែតទូទៅ។ យើងកំណត់សំណួរនេះមុនមើលលទ្ធផល។','A claim about the population','Does the population proportion equal 50%?'),
('សម្មតិកម្មដើម ឬ H zero កំណត់ថា ភាគរយប្រជាជនស្មើហាសិបភាគរយ។ សម្មតិកម្មជំនួស គឺវាខុសពីហាសិបភាគរយ អាចតូចជាង ឬធំជាង។','Specify both hypotheses','H₀: p = 0.50   •   H₁: p ≠ 0.50'),
('Hypothesis Testing វាយតម្លៃថា ទិន្នន័យមិនស្របនឹងសម្មតិកម្មដើមកម្រិតណា ក្រោមសន្មតនៃតេស្ត។ វាមិនមែនជាវិធីបញ្ជាក់ការពិតដោយគ្មានភាពមិនប្រាកដប្រជាទេ។','Evaluate evidence under assumptions','Observed sample: 45 successes out of 100')])
slide(6,'P-value មិនមែន P(H₀ ពិត)','What a p-value conditions on','hypothesis',[
('P-value គណនាដោយសន្មតថា សម្មតិកម្មដើម និងសន្មតនៃតេស្តពិត។ វាសួរថា លទ្ធផលខ្លាំងដូចដែលឃើញ ឬខ្លាំងជាងនេះ អាចកើតឡើងញឹកញាប់កម្រិតណា។','Condition on H₀ and the test model','Probability of results at least as extreme under H₀'),
('សម្រាប់តេស្ត Binomial ពីរទិស ក្នុងឧទាហរណ៍ហាសិបភាគរយនេះ យើងរាប់លទ្ធផលសែសិបប្រាំ ឬតិចជាង និងហាសិបប្រាំ ឬច្រើនជាង ក្នុងមួយរយ។ P-value ប្រហែលសាមសិបប្រាំពីរភាគរយ។','Exact two-sided binomial example','Under p = .50: P(X ≤ 45 or X ≥ 55) ≈ 0.3682'),
('វាមិនមានន័យថា សម្មតិកម្មដើមមានឱកាសពិតប្រហែលសាមសិបប្រាំពីរភាគរយនោះទេ។ P-value ក៏មិនប្រាប់ថា ភាពខុសគ្នាសំខាន់ក្នុងជីវិតពិតកម្រិតណាដែរ។','Not P(H₀ is true)','A p-value is not the probability that the hypothesis is true.')])
slide(6,'តើអាចសន្និដ្ឋានអ្វី?','A non-small p-value does not prove equality','hypothesis',[
('បើយើងបានកំណត់កម្រិតប្រាំភាគរយជាមុន P-value ក្នុងឧទាហរណ៍នេះធំជាងកម្រិតនោះ។ យើងមិនបដិសេធសម្មតិកម្មដើម តាមតេស្តនេះទេ។','Compare with a prespecified level','0.3682 > 0.05 → do not reject H₀'),
('ការមិនបដិសេធ មិនមែនជាភស្តុតាងបញ្ជាក់ថា ភាគរយប្រជាជនពិតជាស្មើហាសិបភាគរយនោះទេ។ គំរូអាចមិនមានភស្តុតាងគ្រប់គ្រាន់ ដើម្បីបង្ហាញភាពខុសគ្នា។','Not proof of equality','Insufficient evidence against H₀ is not proof of H₀.'),
('ត្រូវមើលទំហំភាពខុសគ្នា ចន្លោះប៉ាន់ប្រមាណ គុណភាពគំរូ និងបរិបទរួមគ្នា។ កុំសម្រេចគ្រប់យ៉ាង តាមតែ P-value ឆ្លងកាត់កម្រិតមួយឬអត់។','Read the whole analysis','Effect size + uncertainty + study quality + context')])
slide(6,'សាកល្បងបែងចែកដោយខ្លួនឯង','Descriptive or Inferential?','quiz',[
('សំណួរខ្លីមួយ។ ឃ្លាថា សែសិបប្រាំភាគរយនៃមនុស្សមួយរយនាក់ដែលយើងបានសួរ ជ្រើសកាសែតទូទៅ គឺ Descriptive ឬ Inferential? គិតមួយភ្លែត។','សំណួរ ១','45% of these 100 respondents chose General.'),
('ចម្លើយគឺ Descriptive ព្រោះវាសង្ខេបអ្នកដែលយើងបានឃើញ។ ចំណែកការប្រើគំរូនោះ ទៅប៉ាន់ប្រមាណភាគរយមនុស្សពេញវ័យក្នុងស្រុកទាំងមូល គឺ Inferential។','ចម្លើយ និងការប្រៀបធៀប','Describe these respondents • infer about all target residents'),
('ចងចាំបីយ៉ាង។ ស្ថិតិចាប់ផ្ដើមពីសំណួរ និងទិន្នន័យ។ ស្ថិតិពិពណ៌នា សង្ខេបអ្វីដែលយើងមាន។ ស្ថិតិអនុមាន សន្និដ្ឋានហួសពីគំរូ ដោយគិតពីការជ្រើសគំរូ និងភាពមិនប្រាកដប្រជា។ សាកសរសេរឧទាហរណ៍របស់អ្នកក្នុង Comment។','សង្ខេបមេរៀនទាំង ៦ ផ្នែក','Question → data → describe → infer carefully')])

if __name__=='__main__':
    out=ROOT/'pipeline/statistics-complete-content.json'
    out.write_text(json.dumps(slides,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    (ROOT/'pipeline/statistics-complete-script-kh.txt').write_text('\n\n'.join(' '.join(b['speech'] for b in s['beats']) for s in slides)+'\n',encoding='utf8')
    print(len(slides),'slides; characters',sum(len(b['speech']) for s in slides for b in s['beats']))
