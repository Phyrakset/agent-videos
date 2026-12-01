SRC='lesson-1-5-gpt-3-training-data'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal'),('p02','say','s01-02','title',1,'paper-cutout source cards'),('p03','say','s01-03','title',1,'orbit diversity'),
 ('p04','say','s02-01','token',2,'token chips split'),('p05','say','s02-02','token',2,'snap-zoom token types'),('p06','say','s02-03','token',1,'unit label'),
 ('p07','say','s03-01','sources',2,'growth-curve reservoir bars'),('p08','say','s03-02','sources',2,'bars'),
 ('h01','hold',3.4,'sources',4,'think pause'),('h02','hold',1.4,'sources',2,'simulated selection + snap-zoom'),
 ('p09','say','s03-03','sources',1,'answer reveal sum'),('p10','say','s03-04','sources',3,'highlight crawl'),
 ('p11','say','s04-01','mix',2,'counter 300B'),('p12','say','s04-02','mix',2,'mix funnel'),('p13','say','s04-03','mix',2,'repeat vs partial'),('p14','say','s04-04','mix',3,'60% slice'),('p15','say','s04-05','mix',1,'label mix'),
 ('h03','hold',3.8,'mix',4,'reading: weights rounded'),
 ('p16','say','s05-01','storage',1,'digital-zoom drive 570GB'),('p17','say','s05-02','storage',3,'paper-cutout The Pile'),('p18','say','s05-03','storage',3,'papers + code'),('p19','say','s05-04','storage',1,'terms'),
 ('p20','say','s06-01','reuse',1,'cost'),('h04','hold',3.4,'reuse',4,'reading: cost'),('p21','say','s06-02','reuse',2,'zoom-through weights'),('p22','say','s06-03','reuse',2,'fine-tune'),('p23','say','s06-04','reuse',1,'base to task'),
 ('p24','say','s07-01','quiz',0,'quiz intro'),('p25','say','s07-02','quiz',0,'quiz'),('h05','hold',3.6,'quiz',4,'think pause'),('h06','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h07','hold',3.2,'quiz',1,'answer reveal'),
 ('h08','hold',5.0,'recap',5,'checklist answer recap'),
]
EFFECT_CHECKS=[('studio + cards','p02',[0,40,120]),('token split','p05',[0,20,70]),('reservoir bars','p07',[0,120,250]),('sum quiz','h01',[20,110,140]),
 ('reveal 499','p09',[0,15,60]),('300B counter','p11',[0,40,120]),('60% slice','p14',[0,20,80]),('drive zoom','p16',[0,15,80]),('zoom-through weights','p21',[0,12,60]),('quiz 300B','h06',[0,22,60]),('checklist','h08',[0,30,120])]
