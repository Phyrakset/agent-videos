SRC='lesson-2-7-embedding-layer-lookup'
# s03-03 (illustrative vector -1, 2, 0) intentionally NOT used: this edition shows the author's real seed-123 weights, so row 3 is [-0.4015, 0.9666, -1.1481] (reading card h04).
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal + ID 3 chip'),('p02','say','s01-02','title',1,'question'),('p03','say','s01-03','title',2,'key: row lookup'),
 ('p04','say','s02-01','matrix',2,'vocab 6 rows'),('p05','say','s02-02','matrix',2,'dim 3 columns'),('p06','say','s02-03','matrix',3,'6x3 grid builds'),('p07','say','s02-04','matrix',3,'row = token vector'),
 ('h01','hold',4.6,'matrix',4,'reading: real seed-123 weights'),
 ('p08','say','s03-01','lookup',1,'row index from 0'),('h02','hold',3.4,'lookup',4,'think: which row for ID 3'),('h03','hold',1.4,'lookup',2,'simulated selection + snap-zoom'),
 ('p09','say','s03-02','lookup',1,'answer: index 3 = 4th row'),('h04','hold',4.4,'lookup',4,'reading: output vector'),
 ('p10','say','s04-01','batch',2,'IDs 2 3 5 1'),('p11','say','s04-02','batch',2,'rows pulled in order'),('p12','say','s04-03','batch',3,'shape 4x3'),('h05','hold',4.6,'batch',4,'reading: 4x3 real output'),
 ('p13','say','s05-01','train',1,'random init -> training'),('p14','say','s05-02','train',2,'same ID same vector'),('h06','hold',4.4,'train',4,'reading: one-hot x matrix'),
 ('p15','say','s06-01','quiz',0,'quiz intro'),('p16','say','s06-02','quiz',0,'quiz'),('h07','hold',3.6,'quiz',4,'think pause'),('h08','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h09','hold',3.4,'quiz',1,'answer reveal'),
 ('h10','hold',5.0,'recap',5,'checklist recap'),('p17','say','s06-03','recap',0,'next lesson positions'),
]
EFFECT_CHECKS=[('ID chip drop','p01',[0,30,90]),('grid build','p06',[0,40,100]),('lookup select','h03',[0,22,40]),('row lit','p09',[0,40,120]),
 ('rows pulled','p11',[0,50,120]),('shape 4x3','p12',[0,20,70]),('random to trained','p13',[0,90,180]),('quiz','h08',[0,22,40]),('checklist','h10',[0,30,140])]
