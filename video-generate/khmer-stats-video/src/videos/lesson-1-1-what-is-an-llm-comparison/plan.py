# Scene plan for lesson-1-1-what-is-an-llm-comparison.
# Every spoken item reuses an existing authorized-voice chunk from the
# lesson-1-1-what-is-an-llm-english-terms edition (VoxCPM2 profile, seed 42).
# HOLD items are silent think/reading pauses (music bed continues).
SRC = 'lesson-1-1-what-is-an-llm-english-terms'
PAUSE = 0.16
# (id, kind, ref_or_seconds, scene, pose, effect)
# pose: 0 curious,1 explain,2 point-right,3 point-left,4 thoughtful,5 welcome
PLAN = [
 ('p01','say','s01-01','title',0,'studio-reveal + headline-story'),
 ('p02','say','s01-02','title',1,'headline-story'),
 ('p03','say','s02-01','define',2,'zoom-portal'),
 ('p04','say','s02-02','define',2,'zoom-portal'),
 ('h01','hold',3.2,'define',4,'reading: massive text'),
 ('p05','say','s03-01','large',1,'headline-story'),
 ('p06','say','s03-02','large',3,'frame-escape (dials)'),
 ('p07','say','s03-03','large',3,'frame-escape (dials turn)'),
 ('h02','hold',3.6,'large',4,'counter: tens-hundreds of billions'),
 ('p08','say','s03-04','large',2,'paper-cutout (pages)'),
 ('p09','say','s03-05','large',2,'frame-escape (pages fly in)'),
 ('h03','hold',4.4,'large',1,'compare card'),
 ('p10','say','s04-01','token',2,'chat-takeover'),
 ('p11','say','s04-02','token',0,'chat-takeover'),
 ('h04','hold',3.6,'token',4,'think pause + countdown'),
 ('h05','hold',1.4,'token',2,'simulated selection + snap-zoom'),
 ('p12','say','s04-03','token',1,'reveal'),
 ('p13','say','s04-04','token',2,'reveal: target word'),
 ('p14','say','s04-05','token',1,'dials nudge'),
 ('h06','hold',3.4,'token',4,'reading: simple task surprise'),
 ('p15','say','s05-01','attention',3,'zoom-through-cut'),
 ('p16','say','s05-02','attention',3,'attention beams'),
 ('p17','say','s05-03','attention',3,'attention beams'),
 ('p18','say','s06-01','hierarchy',0,'zoom-portal rings'),
 ('h07','hold',3.0,'hierarchy',4,'reading: AI definition'),
 ('p19','say','s06-02','hierarchy',2,'ring ML'),
 ('p20','say','s06-03','hierarchy',2,'paper-cutout emails sorted'),
 ('h08','hold',3.4,'hierarchy',4,'reading: spam learns from errors'),
 ('p21','say','s06-04','hierarchy',2,'ring DL'),
 ('p22','say','s06-05','hierarchy',2,'ring LLM'),
 ('h09','hold',6.0,'features',4,'feature extraction contrast'),
 ('p23','say','s07-01','genai',1,'magazine/headline'),
 ('p24','say','s07-02','genai',3,'rules list'),
 ('h10','hold',3.4,'genai',4,'reading: other AI approaches'),
 ('p25','say','s07-03','genai',1,'rules vs data'),
 ('p26','say','s07-04','recap',0,'quiz'),
 ('h11','hold',3.2,'recap',4,'think pause'),
 ('h12','hold',4.6,'recap',5,'checklist reveal'),
]
