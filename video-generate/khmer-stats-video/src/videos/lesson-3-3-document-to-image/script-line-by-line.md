# [AI Voice and Smart Slides] From Document to Image · Khmer narration (for later review)

**l01** (title) — កម្មវិធី chat បង្ហាញរូបភាពបាន ប៉ុន្តែមិនអាចបង្ហាញ file PowerPoint ដោយផ្ទាល់ទេ។ ថ្ងៃនេះ យើងរៀនបម្លែងស្លាយនីមួយៗ ទៅជារូបភាព។

**l02** (recap) — មេរៀនមុន យើងប្រើ LibreOffice ដោយគ្មានអេក្រង់ ដើម្បីបម្លែង PowerPoint ទៅជា PDF។ ថ្ងៃនេះ យើងបន្តពី PDF ទៅជារូបភាព។

**l03** (path) — ផ្លូវដែលទុកចិត្តបាន មានពីរជំហាន។ ទីមួយ បម្លែង file Office ទៅជា PDF ដោយ LibreOffice។ ទីពីរ បម្លែង PDF ទៅជារូបភាព មួយទំព័រ មួយរូប។

**l04** (pdftoppm) — pdftoppm ជាកម្មវិធីក្នុង poppler-utils។ វាបម្លែងទំព័រ PDF ទៅជារូបភាព។ Command គឺ pdftoppm dash png dash r មួយរយហាសិប បន្ទាប់មកឈ្មោះ PDF និងឈ្មោះខាងមុខ file។

**l05** (dpi) — ជម្រើស dash r កំណត់ resolution ជា DPI។ ឯកសារ pdftoppm និយាយថា លំនាំដើមគឺ មួយរយហាសិប DPI។ ស្លាយធំ ដប់បីអ៊ីញ គុណមួយរយហាសិប បានទទឹងពីរពាន់ pixel គ្រប់គ្រាន់សម្រាប់អេក្រង់។

**l06** (direct) — LibreOffice ក៏អាច convert-to png ដោយផ្ទាល់ដែរ។ ប៉ុន្តែក្នុងការសាកល្បងរបស់យើង ជាមួយស្លាយប្រាំបីទំព័រ វាបង្កើតតែ file មួយប៉ុណ្ណោះ។ ដូច្នេះ កុំពឹងលើវាសម្រាប់ស្លាយច្រើន។

**l07** (onlyoffice) — ជម្រើសមួយទៀតគឺ ONLYOFFICE Conversion API។ Option thumbnail first មានលំនាំដើម true គឺតែទំព័រដំបូង។ បើដាក់ false វាផ្ញើ zip ដែលមានរូបភាពគ្រប់ទំព័រ។

**l08** (graph) — Microsoft Graph ក៏អាចបម្លែង file ដែលនៅក្នុង OneDrive ឬ SharePoint បានដែរ។ ដាក់ format ស្មើ pdf ហើយវាគាំទ្រ pptx, docx និង xlsx។

**l09** (graph) — Graph មាន format jpg ផងដែរ ប៉ុន្តែត្រូវដាក់ width និង height។ ហើយឯកសាររបស់វាបញ្ជាក់ថា file ធំបំផុតសម្រាប់ការបម្លែងគឺ ពីរ MB។ គ្មានជម្រើស png ទេ។

**l10** (design) — ការរចនារបស់យើង៖ បង្ហាញរូបតូចៗក្នុង chat ចុចដើម្បីមើលធំ ឬបើក PDF។ រក្សាទុករូបភាពតាម hash របស់ file កុំបម្លែងម្តងទៀត ហើយផ្តល់ file ដើមជានិច្ច។

**l11** (example) — ឧទាហរណ៍ពីការសាកល្បងរបស់យើង៖ ស្លាយប្រាំបីទំព័រ បម្លែងទៅ PDF ហើយ pdftoppm មួយរយហាសិប DPI។ លទ្ធផល file PNG ប្រាំបី ទំហំពីរពាន់ គុណ មួយពាន់មួយរយម្ភៃប្រាំ។

**l12** (limits) — ដែនកំណត់៖ PNG ផ្ទាល់ពី LibreOffice ឱ្យតែ file មួយ ក្នុងការសាកល្បងរបស់យើង។ Graph កំណត់ត្រឹមពីរ MB ហើយ file ត្រូវនៅក្នុង OneDrive ឬ SharePoint។ ONLYOFFICE ត្រូវពិនិត្យ licence មុនប្រើ។

**l13** (limits) — ដែនកំណត់ទីពីរ៖ រូបភាពមិនមានចលនា ឬ transition ទេ។ ហើយស្លាយច្រើនទំព័រ បង្កើត file ច្រើន ដូច្នេះត្រូវមាន cache។

**l14** (mistakes) — កំហុសទូទៅពីរ។ មួយ ជឿលើ PNG ផ្ទាល់ ដោយមិនបានសាកល្បង។ ពីរ បម្លែង file ដដែលម្តងហើយម្តងទៀត ជំនួសឱ្យការប្រើ cache។

**l15** (recap2) — ចងចាំ៖ PDF មុន បន្ទាប់មក pdftoppm។ មួយរយហាសិប DPI សម្រាប់អេក្រង់។ មានជម្រើសផ្សេងដូចជា ONLYOFFICE និង Graph។ ប្រើ cache ហើយរក្សា file ដើម។

**l16** (quiz) — សំណួរ៖ វិធីណាទុកចិត្តបំផុត ដើម្បីបានស្លាយគ្រប់ទំព័រជា PNG? A convert-to png ផ្ទាល់។ B PDF សិន បន្ទាប់មក pdftoppm។ C Graph format png។ សូមគិតមុនជ្រើសរើស។

**l17** (answer) — ចម្លើយគឺ B។ PDF សិន បន្ទាប់មក pdftoppm ឱ្យ PNG មួយក្នុងមួយទំព័រ។ PNG ផ្ទាល់ឱ្យតែ file មួយក្នុងការសាកល្បងរបស់យើង ហើយ Graph គ្មាន png ទេ។

**l18** (next) — មេរៀនបន្ទាប់ យើងប្រៀបធៀប PowerPoint និង LibreOffice ដើម្បីមើលថា អ្វីខ្លះបង្ហាញខុសគ្នា។
