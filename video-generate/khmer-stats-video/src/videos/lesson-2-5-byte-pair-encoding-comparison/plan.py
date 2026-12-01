SRC='lesson-2-5-byte-pair-encoding'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal + unknown word'),('p02','say','s01-02','title',1,'word shatters into pieces'),
 ('p03','say','s02-01','merge',2,'toy corpus tiles'),('h01','hold',3.4,'merge',4,'think: choose a merge'),('h02','hold',1.4,'merge',2,'simulated selection + snap-zoom'),
 ('p04','say','s02-02','merge',1,'answer: merge l+o (3)'),('p05','say','s02-03','merge',1,'second merge lo+w (2)'),('h03','hold',4.0,'merge',4,'reading: toy example, not a GPT-2 trace'),
 ('p06','say','s03-01','tiktoken',3,'tiktoken engine'),('p07','say','s03-02','tiktoken',3,'encode/decode conveyor'),('p08','say','s03-03','tiktoken',3,'vocab counter 50257'),
 ('h04','hold',6.0,'tiktoken',4,'reading: book example sentence tokens'),
 ('p09','say','s04-01','unknown',2,'Akwirw ier split'),('p10','say','s04-02','unknown',2,'space + ier'),('p11','say','s04-03','unknown',1,'decode joins'),('p12','say','s04-04','unknown',1,'model accepts'),
 ('h05','hold',3.6,'unknown',4,'reading: IDs 33901 86 343 86 220 959'),
 ('p13','say','s05-01','quiz',0,'quiz intro'),('p14','say','s05-02','quiz',0,'quiz'),('h06','hold',3.6,'quiz',4,'think pause'),('h07','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h08','hold',3.4,'quiz',1,'answer reveal'),
 ('h09','hold',5.4,'recap',5,'checklist recap'),
]
EFFECT_CHECKS=[('word shatter','p02',[0,30,90]),('merge choose','h02',[0,22,40]),('merge lo','p04',[0,30,120]),('merge low','p05',[0,30,120]),
 ('vocab counter','p08',[0,60,250]),('book sentence','h04',[0,60,170]),('Akwirw split','p09',[0,60,200]),('quiz','h07',[0,22,40]),('checklist','h09',[0,30,150])]
