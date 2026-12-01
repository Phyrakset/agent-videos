SRC='lesson-1-6-gpt-decoder-only-loop'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal'),('p02','say','s01-02','title',1,'headline acronym'),
 ('p03','say','s01-03','history',2,'growth timeline 2018'),('p04','say','s01-04','history',2,'timeline 2020'),('p05','say','s01-05','history',2,'timeline ChatGPT'),
 ('p06','say','s02-01','selfsup',1,'headline'),('p07','say','s02-02','selfsup',3,'paper-cutout input'),('p08','say','s02-03','selfsup',3,'snap-zoom target'),('p09','say','s02-04','selfsup',1,'label'),
 ('h01','hold',3.2,'selfsup',4,'reading: next word is the label'),
 ('p10','say','s03-01','decoder',2,'two towers'),('p11','say','s03-02','decoder',2,'zoom-through decoder only'),('p12','say','s03-03','decoder',3,'left context arrows'),
 ('p13','say','s04-01','loop',2,'loop append'),('p14','say','s04-02','loop',2,'loop feed back'),('p15','say','s04-03','loop',2,'loop steps'),('p16','say','s04-04','loop',1,'label'),
 ('p17','say','s05-01','scale',3,'stack 6+6'),('p18','say','s05-02','scale',3,'growth stack 96 + counter'),('h02','hold',3.4,'scale',4,'reading: 96 / 6 = 16'),
 ('p19','say','s05-03','scale',1,'layers label'),('p20','say','s05-04','scale',1,'parameters label'),
 ('p21','say','s06-01','emerge',2,'orbit task chips'),('p22','say','s06-02','emerge',2,'emergent badge'),('p23','say','s06-03','emerge',1,'next-token reminder'),('h03','hold',3.2,'emerge',4,'reading: emergent behavior'),
 ('p24','say','s06-04','quiz',0,'quiz'),('h04','hold',3.6,'quiz',4,'think pause'),('h05','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h06','hold',3.4,'quiz',1,'answer reveal loop'),
 ('h07','hold',5.0,'recap',5,'checklist answer recap'),
]
EFFECT_CHECKS=[('studio','p01',[2,14,60]),('timeline','p05',[0,30,150]),('snap target','p08',[0,20,90]),('zoom-through decoder-only','p11',[0,12,60]),
 ('loop steps','p15',[0,60,150]),('96-layer stack','p18',[0,60,170]),('orbit tasks','p21',[0,40,140]),('quiz loop','h05',[0,22,40]),('answer loop','h06',[0,30,90]),('checklist','h07',[0,30,120])]
