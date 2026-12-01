# [AI Voice and Smart Slides] LibreOffice Headless on a Server · Khmer narration (for later review)

**l01** (title) — Server គ្មានអេក្រង់ គ្មាន mouse។ តើវាអាចបើក file PowerPoint ហើយបម្លែងវាបានដែរឬទេ? ថ្ងៃនេះ យើងរៀនប្រើ LibreOffice ដោយគ្មានអេក្រង់។

**l02** (recap) — មេរៀនមុន យើងឃើញខ្សែការងារ LLM ទៅ JSON ទៅ python-pptx។ ប៉ុន្តែ python-pptx មិនបង្កើតរូបភាពទេ។ ថ្ងៃនេះ យើងរៀនពី renderer គឺ LibreOffice។

**l03** (headless) — ឯកសារជំនួយ LibreOffice ពន្យល់ថា headless mode ដំណើរការកម្មវិធី ដោយគ្មាន user interface។ វាសមសម្រាប់ពេលកម្មវិធីផ្សេង បញ្ជាវា ដូចជា server របស់យើង។

**l04** (command) — Command សំខាន់មានតែមួយ៖ soffice dash dash headless dash dash convert-to pdf បន្ទាប់មកដាក់ dash dash outdir និងឈ្មោះ file។ LibreOffice បើក file បម្លែងជា PDF ហើយបិទវិញ។

**l05** (command) — ទម្រង់ពេញគឺ convert-to បន្តដោយ extension ហើយអាចបន្ថែម filter និង parameters ក្រោយសញ្ញា colon។ បើគ្មាន outdir ទេ file ចេញនឹងនៅក្នុង folder ដែលយើងកំពុងនៅ។

**l06** (options) — សម្រាប់ស្លាយ filter គឺ impress_pdf_Export។ យើងអាចផ្ញើ options ជា JSON ដូចជា PageRange ពីរដល់ប្រាំ គុណភាពរូបភាព resolution អតិបរមា ការនាំ notes ចេញ និង PDF/A។

**l07** (profile) — ពេលដំណើរការការងារច្រើនព្រមគ្នា worker នីមួយៗគួរមាន profile ផ្ទាល់ខ្លួន តាម option UserInstallation។ នេះជាការអនុវត្តទូទៅ មិនមែនក្នុងឯកសារផ្លូវការទេ។

**l08** (optA) — ជម្រើសទីមួយ៖ ហៅ soffice សម្រាប់ file នីមួយៗ។ ងាយស្រួលបំផុត ប៉ុន្តែយឺត ព្រោះ LibreOffice ត្រូវបើកឡើងវិញរាល់ដង។

**l09** (optB) — ជម្រើសទីពីរ៖ unoserver រក្សា LibreOffice ឱ្យបើកជានិច្ច ហើយទទួលការងារតាម port។ README របស់វានិយាយថា វាបន្ថយ CPU ពីហាសិប ទៅចិតសិបប្រាំភាគរយ ពោលគឺបម្លែងបានពីរ ទៅបួនដងច្រើនជាង។

**l10** (optB) — តាមលំនាំដើម unoserver ស្តាប់លើ 127.0.0.1 ប៉ោត ពីរពាន់បី និង LibreOffice ប៉ោត ពីរពាន់ពីរ។ ដំបូន្មានរបស់យើង៖ រក្សាវានៅលើ localhost កុំបើកឱ្យ internet ចូលបាន។

**l11** (optC) — ជម្រើសទីបី៖ Gotenberg ជា service ក្នុង Docker ដែលមាន HTTP API។ យើងផ្ញើ file ទៅ forms libreoffice convert ដោយ POST ហើយទទួល PDF មកវិញ។

**l12** (optC) — Gotenberg ចាប់ផ្តើម LibreOffice ឡើងវិញ បន្ទាប់ពីការបម្លែងដប់ដង តាមលំនាំដើម ដើម្បីកុំឱ្យ memory កើនឡើង។ វាក៏មាន settings សម្រាប់ queue និង timeout ផងដែរ។

**l13** (optC) — ចំណាំ៖ Gotenberg ធ្លាប់មានចំណុចខ្សោយ SSRF ពីរ នៅលើ route LibreOffice។ ត្រូវប្រើកំណែ ប្រាំបីក្បៀសសាមសិបបួន ឬថ្មីជាង។ យើងនឹងរៀនលម្អិតក្នុងជំពូកទីបួន។

**l14** (deps) — អ្វីដែល server ត្រូវការ៖ LibreOffice, poppler-utils សម្រាប់បម្លែង PDF ទៅរូបភាព, Python និង fonts ដូចជា Carlito, Caladea, Noto, emoji និង font ខ្មែរ។ Font ក៏ជា dependency ដែរ។

**l15** (example) — តោះប្រៀបធៀប៖ ជម្រើស a ងាយ តែយឺត។ ជម្រើស b លឿន តែយើងត្រូវថែទាំ listener ខ្លួនឯង។ ជម្រើស c ជា HTTP API ក្នុង Docker ស្រួលដាក់ក្នុងប្រព័ន្ធធំ។ នេះជាការវាយតម្លៃរបស់យើង។

**l16** (limits) — ដែនកំណត់ទីមួយ៖ ការបើក soffice ម្តងៗ យឺត។ ចំណែក listener ដែលបើកជានិច្ច ត្រូវការការតាមដាន និងចាប់ផ្តើមឡើងវិញពេលខ្លះ។

**l17** (limits) — ដែនកំណត់ទីពីរ៖ ច្បាប់ profile មួយក្នុង worker មួយ ជាការអនុវត្ត មិនមែនឯកសារផ្លូវការទេ ហើយឈ្មោះ package ខុសគ្នាតាម Linux នីមួយៗ។

**l18** (mistakes) — កំហុសទូទៅបី។ មួយ ប្រើ profile តែមួយសម្រាប់ការងារព្រមគ្នា។ ពីរ បើក port របស់ listener ឱ្យ network ចូលបាន។ បី ភ្លេចដំឡើង fonts។

**l19** (recap2) — ចងចាំ៖ command តែមួយ headless និង convert-to។ Options ជា JSON សម្រាប់ PDF។ ជម្រើសបី a, b, c។ ហើយ fonts ក៏ជា dependency ដែរ។

**l20** (quiz) — សំណួរ៖ ជម្រើសណា រក្សា LibreOffice ឱ្យបើកជានិច្ច? A soffice ម្តងមួយ file។ B unoserver។ C pdftoppm។ សូមគិតមុនជ្រើសរើស។

**l21** (answer) — ចម្លើយគឺ B unoserver។ វាប្រើ listener mode មិនបាច់បើក LibreOffice ឡើងវិញរាល់ file។ ឯ pdftoppm គ្រាន់តែបម្លែង PDF ទៅជារូបភាព ដែលយើងនឹងរៀនមេរៀនបន្ទាប់។

**l22** (next) — មេរៀនបន្ទាប់ យើងបម្លែងឯកសារ ទៅជារូបភាពសម្រាប់បង្ហាញក្នុង chat។
