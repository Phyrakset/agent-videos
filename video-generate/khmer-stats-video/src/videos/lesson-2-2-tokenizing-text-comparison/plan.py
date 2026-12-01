SRC='lesson-2-2-tokenizing-text'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal'),('p02','say','s01-02','title',1,'headline'),('p03','say','s01-03','title',2,'token chips'),('p04','say','s01-04','title',2,'pipeline preview'),
 ('p05','say','s02-01','verdict',1,'paper-cutout book card'),('h01','hold',3.2,'verdict',4,'reading: 20,479 characters'),
 ('p06','say','s02-02','split',3,'sentence card'),('p07','say','s02-03','split',3,'whitespace cut'),
 ('h02','hold',3.4,'split',4,'think pause'),('h03','hold',1.4,'split',2,'simulated selection + snap-zoom'),
 ('p08','say','s03-01','split',2,'scissors cut'),('p09','say','s03-02','split',2,'regex symbols'),('p10','say','s03-03','split',2,'double dash'),('p11','say','s03-04','split',1,'answer reveal 4 tokens'),
 ('h04','hold',3.4,'split',4,'reading: 4,690 tokens'),
 ('p12','say','s04-01','case',1,'headline case'),('p13','say','s04-02','case',3,'capital highlight'),('p14','say','s04-03','case',3,'lowercase toggle'),
 ('p15','say','s05-01','space',2,'whitespace drop'),('p16','say','s05-02','space',2,'python indentation'),('p17','say','s05-03','space',2,'keep spaces'),('p18','say','s05-04','space',1,'next section'),
 ('p19','say','s06-01','quiz',0,'quiz intro'),('p20','say','s06-02','quiz',0,'quiz'),('h05','hold',3.6,'quiz',4,'think pause'),('h06','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h07','hold',3.2,'quiz',1,'answer reveal'),
 ('h08','hold',5.0,'recap',5,'checklist answer recap'),
]
EFFECT_CHECKS=[('studio + chips','p03',[0,30,100]),('book card','p05',[0,30,120]),('whitespace cut','p07',[0,40,120]),('predict count','h02',[20,110,140]),
 ('scissors cut','p08',[0,30,100]),('reveal 4 tokens','p11',[0,40,160]),('lowercase toggle','p14',[0,60,150]),('indentation','p16',[0,40,120]),('quiz','h06',[0,22,40]),('checklist','h08',[0,30,120])]
