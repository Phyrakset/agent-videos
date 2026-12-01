SRC='lesson-1-7-roadmap-for-building-an-llm'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal'),('p02','say','s01-02','title',1,'magazine roadmap columns'),
 ('p03','say','s02-01','stage1',2,'paper-cutout card sort'),('p04','say','s02-02','stage1',2,'card sort'),('p05','say','s02-03','stage1',1,'checklist-pop stage 1'),
 ('h01','hold',3.2,'stage1',4,'reading: chapters 2-4'),
 ('p06','say','s03-01','stage2',3,'zoom-portal stage 2'),('p07','say','s03-02','stage2',3,'foundation badge'),('p08','say','s03-03','stage2',3,'evaluation gauge'),('p09','say','s03-04','stage2',1,'weights'),('p10','say','s03-05','stage2',1,'load weights'),
 ('p11','say','s04-01','stage3',2,'zoom-through stage 3'),('p12','say','s04-02','stage3',2,'task'),('p13','say','s04-03','stage3',2,'paper-cutout classifier + assistant'),
 ('h02','hold',3.4,'stage3',4,'reading: chapters 5-7'),
 ('p14','say','s05-01','quiz',0,'quiz intro'),('p15','say','s05-02','quiz',0,'quiz'),('p16','say','s05-03','quiz',0,'quiz options'),
 ('h03','hold',3.6,'quiz',4,'think pause'),('h04','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h05','hold',3.2,'quiz',1,'answer reveal'),
 ('h06','hold',6.0,'recap',5,'checklist answer full map'),
]
EFFECT_CHECKS=[('studio + columns','p02',[0,40,120]),('card sort','p04',[0,40,110]),('zoom-portal stage2','p06',[0,14,60]),('eval gauge','p08',[0,30,100]),
 ('zoom-through stage3','p11',[0,12,60]),('cards classifier','p13',[0,40,140]),('quiz','h04',[0,22,40]),('reveal','h05',[0,15,80]),('full map checklist','h06',[0,60,170])]
