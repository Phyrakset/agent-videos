import json, pathlib, math
R=pathlib.Path(__file__).resolve().parents[1]; ID='p-values-simple-coins'; S=R/'src/videos'/ID; O=R/'out'/ID
assert not (S/'narration.json').exists(), 'Edition already exists; preserve it and choose another ID'
S.mkdir(parents=True,exist_ok=True);O.mkdir(parents=True,exist_ok=True)
rows=[
('P-Value យល់ងាយ','តើកាក់នេះស្មើទេ?', ['P-Value យល់ងាយ ភាគមួយ។ ស្រមៃថា មិត្តអ្នកមានកាក់មួយ ហើយនិយាយថា កាក់នេះស្មើ។','កាក់ស្មើ មានឱកាសចេញក្បាលពាក់កណ្តាល និងកន្ទុយពាក់កណ្តាល ក្នុងការបោះម្តង។','យើងចង់ពិនិត្យពាក្យនេះ ដោយបោះកាក់ប្រាំដង។ នេះជាឧទាហរណ៍សន្មតសម្រាប់រៀន។']),
('ចាប់ផ្តើមពីគំនិតមួយ','H0: P(ក្បាល) = 1/2', ['គំនិតដើមរបស់យើងគឺ កាក់ស្មើ។ គេហៅគំនិតដើមនេះថា H zero។','គំនិតជំនួសគឺ កាក់មិនស្មើ អាចលំអៀងទៅក្បាល ឬកន្ទុយ។','យើងសន្មតថា ការបោះនីមួយៗឯករាជ្យគ្នា។ លទ្ធផលមុន មិនកំណត់លទ្ធផលបន្ទាប់ទេ។']),
('បោះកាក់ ៥ ដង','ឃើញក្បាលទាំង ៥!', ['ឥឡូវ បោះកាក់ប្រាំដង។ លទ្ធផលគឺ ក្បាល ក្បាល ក្បាល ក្បាល និងក្បាល។','មើលទៅចម្លែកមែនទេ? ប៉ុន្តែកាក់ស្មើ ក៏អាចចេញក្បាលទាំងប្រាំបានដែរ។','ដូច្នេះ យើងមិនទាន់និយាយថា កាក់មិនស្មើជាក់លាក់ទេ។ យើងសួរថា បើកាក់ស្មើ លទ្ធផលខ្លាំងបែបនេះកម្រប៉ុណ្ណា?']),
('រាប់លទ្ធផលដែលអាចកើត','2 × 2 × 2 × 2 × 2 = 32', ['ការបោះម្តង មានពីរលទ្ធផល។ បោះប្រាំដង គឺពីរ គុណពីរ គុណពីរ គុណពីរ គុណពីរ ស្មើសាមសិបពីររបៀប។','បើកាក់ស្មើ និងការបោះឯករាជ្យ របៀបទាំងសាមសិបពីរមានឱកាសស្មើគ្នា។','នៅភាគពីរ យើងនឹងមើលថា របៀបណាខ្លះខ្លាំងដូចលទ្ធផលរបស់យើង។']),
('P-Value យល់ងាយ · ភាគ ២','រំលឹក៖ ក្បាលទាំង ៥', ['P-Value យល់ងាយ ភាគពីរ។ យើងបោះកាក់ប្រាំដង ហើយឃើញក្បាលទាំងប្រាំ។','បើកាក់ស្មើ មានលទ្ធផលសរុបសាមសិបពីររបៀប ដែលមានឱកាសស្មើគ្នា។','យើងពិនិត្យការលំអៀងទាំងពីរទិស។ ក្បាលទាំងប្រាំ និងកន្ទុយទាំងប្រាំ ខ្លាំងស្មើគ្នា ព្រោះទាំងពីរនៅឆ្ងាយបំផុតពីភាពស្មើ។']),
('រាប់ ២ របៀប ក្នុង ៣២','P-Value = 2 ÷ 32 = 0.0625', ['ដូច្នេះ មានពីររបៀបក្នុងសាមសិបពីរ។ ពីរ ចែកសាមសិបពីរ ស្មើសូន្យក្បៀសសូន្យប្រាំមួយពីរប្រាំ ឬប្រាំមួយក្បៀសពីរប្រាំភាគរយ។','នេះគឺ P-Value របស់តេស្តពីរទិសនេះ។ វាសួរថា បើកាក់ស្មើ តើឱកាសឃើញលទ្ធផលខ្លាំងដូចនេះ ឬខ្លាំងជាងនេះ មានប៉ុន្មាន?','វាមិនមែនជាឱកាសដែលកាក់ស្មើទេ ហើយក៏មិនមែនជាឱកាសដែលកាក់មិនស្មើដែរ។']),
('តើយើងសម្រេចដូចម្តេច?','0.0625 > 0.05', ['សន្មតថា យើងកំណត់កម្រិតប្រាំភាគរយ ទុកមុនពេលបោះ។','P-Value របស់យើង ធំជាងប្រាំភាគរយ។ ដូច្នេះ តាមច្បាប់នេះ យើងមិនបដិសេធគំនិតថាកាក់ស្មើទេ។','មានន័យថា ភស្តុតាងមិនទាន់គ្រប់គ្រាន់។ វាមិនបញ្ជាក់ថាកាក់ស្មើជាក់លាក់ទេ។ ប្រាំដងជាទិន្នន័យតិច។']),
('សាកល្បងឆ្លើយ','P-Value = ឱកាសក្រោម H0', ['សំណួរខ្លី។ P-Value ជាឱកាសដែលកាក់ស្មើ ឬជាឱកាសឃើញលទ្ធផលខ្លាំងបែបនេះ បើកាក់ស្មើ?', 'ចម្លើយគឺ ជម្រើសទីពីរ។ ត្រូវចងចាំពាក្យថា បើកាក់ស្មើ។','ការធ្វើ Hypothesis Testing គឺចាប់ផ្តើមពីគំនិតមួយ មើលទិន្នន័យ ហើយវាយតម្លៃភស្តុតាង។ ត្រូវមើលរបៀបប្រមូលទិន្នន័យ និងបរិបទផង។ សួរសំណួររបស់អ្នកក្នុង Comment។'])]
phr=[];seg=[];data=[]
for i,(title,key,lines) in enumerate(rows,1):
 sid=f's{i:02}';seg.append(dict(id=sid,text=' '.join(lines),cues=[]));data.append(dict(id=sid,title=title,key=key,part=1 if i<=4 else 2))
 for j,t in enumerate(lines,1):phr.append(dict(id=f'{sid}-{j:02}',segment=sid,text=t))
def save(p,v):p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
(S/'script.txt').write_text('\n\n'.join(s['text'] for s in seg)+'\n',encoding='utf8')
save(S/'phrases.json',phr);save(S/'slides.json',data)
save(S/'narration.json',dict(id=ID,kind='beginner Khmer explainer',fps=30,width=1080,height=1920,tailSeconds=1.5,status='script-ready',phrasePlan='phrases.json',pauseAfterPhraseSeconds={'s04-03':1.2,'s08-01':2},segments=seg))
save(S/'calculations.json',dict(illustrative=True,assumptions=['independent tosses','fair coin under H0','two-sided exact binomial test','alpha specified before data'],outcomes=2**5,extremeOutcomes=2,pValue=2/32,alpha=.05,reject=False))
(S/'sources.md').write_text('# Sources\n\nASA statement: https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf\n\nExact binomial probability: enumerate all 32 binary sequences of 5 independent fair tosses. Two maximum-extremeness sequences: HHHHH and TTTTT. p=2/32=0.0625.\n\nNo observed research or medical claim. This is a synthetic teaching example.\n',encoding='utf8')
print(ID,len(phr),'phrases')

