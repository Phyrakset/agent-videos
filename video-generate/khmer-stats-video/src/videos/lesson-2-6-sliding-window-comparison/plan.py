SRC='lesson-2-6-sliding-window-training-examples'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal + film strip'),('p02','say','s01-02','title',1,'window frame slides'),
 ('p03','say','s02-01','pairs',2,'input window 11-14'),('p04','say','s02-02','pairs',2,'target window shifted'),('p05','say','s02-03','pairs',3,'next-token arrows'),
 ('h01','hold',6.0,'pairs',4,'reading: book example and established himself in a'),
 ('p06','say','s03-01','stride',1,'stride ruler'),('h02','hold',3.4,'stride',4,'think: trace the window'),('h03','hold',1.4,'stride',2,'simulated selection + snap-zoom'),
 ('p07','say','s03-02','stride',1,'answer: window jumps by 2'),('p08','say','s03-03','stride',1,'overlap glow 13 14'),('p09','say','s03-04','stride',3,'stride 4 no overlap'),
 ('p10','say','s04-01','batch',2,'pairs into dataset shelf'),('p11','say','s04-02','batch',2,'data loader collects'),('p12','say','s04-03','batch',3,'tensor 2x4 grid'),
 ('h04','hold',6.0,'batch',4,'reading: book data loader batch 8 x 4'),
 ('p13','say','s05-01','options',1,'batch size dial'),('p14','say','s05-02','options',1,'memory vs noise'),('p15','say','s05-03','options',2,'shuffle cards'),('p16','say','s05-04','options',3,'drop last'),
 ('p17','say','s06-01','quiz',0,'quiz intro'),('p18','say','s06-02','quiz',0,'quiz'),('h05','hold',3.6,'quiz',4,'think pause'),('h06','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h07','hold',3.4,'quiz',1,'answer reveal'),
 ('h08','hold',5.4,'recap',5,'checklist recap'),
]
EFFECT_CHECKS=[('window slide','p02',[0,40,120]),('target shift','p04',[0,30,100]),('trace select','h03',[0,22,40]),('stride jump','p07',[0,30,150]),
 ('stride 4','p09',[0,30,100]),('tensor grid','p12',[0,60,200]),('book batch','h04',[0,60,170]),('shuffle','p15',[0,20,60]),('quiz','h06',[0,22,40]),('checklist','h08',[0,30,150])]
