SRC='lesson-2-3-how-tokens-get-their-ids'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal'),('p02','say','s01-02','title',0,'question'),
 ('p03','say','s02-01','vocab',2,'sort unique tokens'),('p04','say','s02-02','vocab',2,'lockers numbered'),('p05','say','s02-03','vocab',1,'same token same ID'),('p06','say','s02-04','vocab',1,'headline vocabulary'),
 ('h01','hold',3.4,'vocab',4,'reading: Verdict vocabulary 1,130'),
 ('p07','say','s03-01','encode',2,'encode lookup'),('h02','hold',3.4,'encode',4,'think pause'),('h03','hold',1.4,'encode',2,'simulated selection + snap-zoom'),('p08','say','s03-02','encode',1,'answer reveal IDs'),('h09','hold',6.0,'encode',4,'reading: book SimpleTokenizerV1 example (21 IDs)'),
 ('p09','say','s04-01','decode',3,'zoom-through reverse'),('p10','say','s04-02','decode',3,'reverse lookup'),('p11','say','s04-03','decode',3,'join + spacing'),
 ('p12','say','s05-01','unknown',1,'headline limits'),('p13','say','s05-02','unknown',2,'Mira missing'),('p14','say','s05-03','unknown',2,'error shake'),('h04','hold',3.2,'unknown',4,'reading: KeyError example'),('p15','say','s05-04','unknown',1,'next lesson'),
 ('p16','say','s06-01','quiz',0,'quiz intro'),('p17','say','s06-02','quiz',0,'quiz'),('h05','hold',3.6,'quiz',4,'think pause'),('h06','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h07','hold',3.2,'quiz',1,'answer reveal'),
 ('h08','hold',5.0,'recap',5,'checklist answer recap'),
]
EFFECT_CHECKS=[('studio','p01',[2,14,60]),('sort lockers','p04',[0,40,110]),('vocab headline','p06',[0,15,70]),('encode predict','h02',[20,110,140]),
 ('IDs reveal','p08',[0,20,90]),('book IDs','h09',[0,60,170]),('reverse lookup','p10',[0,40,100]),('Mira error','p14',[0,10,60]),('quiz','h06',[0,22,40]),('checklist','h08',[0,30,120])]
