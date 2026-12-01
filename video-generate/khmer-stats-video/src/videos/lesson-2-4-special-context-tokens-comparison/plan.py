SRC='lesson-2-4-special-context-tokens'
# s03-02 / s03-03 (narrated 1159->1161, IDs 1159/1160) are intentionally NOT used: the author's current code gives 1130->1132 (IDs 1130/1131).
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal'),('p02','say','s01-02','title',1,'headline'),('p03','say','s01-03','title',2,'two flags'),
 ('p04','say','s02-01','unk',0,'question Mira'),('p05','say','s02-02','unk',2,'missing locker'),('p06','say','s02-03','unk',2,'swap to unk flag'),
 ('h01','hold',3.2,'unk',4,'think pause'),('h02','hold',1.4,'unk',2,'simulated selection + snap-zoom'),('p07','say','s02-04','unk',1,'answer reveal decode'),('p08','say','s02-05','unk',1,'lost word'),
 ('p09','say','s03-01','eot',3,'paper-cutout docs joined'),('h03','hold',4.2,'eot',4,'reading: book example encode/decode'),
 ('h04','hold',5.0,'vocab',4,'reading: vocabulary 1130 + 2 = 1132'),
 ('p10','say','s04-01','others',2,'BOS EOS PAD flags'),('p11','say','s04-02','others',2,'padding batch'),('p12','say','s04-03','others',3,'GPT-2 subword split'),('p13','say','s04-04','others',3,'no unk needed'),
 ('p14','say','s05-01','quiz',0,'quiz intro'),('p15','say','s05-02','quiz',0,'quiz'),('h05','hold',3.6,'quiz',4,'think pause'),('h06','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h07','hold',3.2,'quiz',1,'answer reveal'),
 ('h08','hold',5.0,'recap',5,'checklist answer recap'),
]
EFFECT_CHECKS=[('studio + flags','p03',[0,30,100]),('Mira swap','p06',[0,40,100]),('decode predict','h01',[20,100,130]),('docs joined','p09',[0,40,120]),
 ('vocab counter','h04',[0,60,140]),('padding batch','p11',[0,20,50]),('GPT-2 subwords','p12',[0,60,150]),('quiz','h06',[0,22,40]),('checklist','h08',[0,30,120])]
