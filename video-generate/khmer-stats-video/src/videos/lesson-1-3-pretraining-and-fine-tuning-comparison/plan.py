SRC='lesson-1-3-pretraining-and-fine-tuning'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal'),('p02','say','s01-02','title',1,'headline-story'),
 ('p03','say','s02-01','why',1,'headline-story'),('p04','say','s02-02','why',2,'snap-zoom custom'),('p05','say','s02-03','why',2,'paper-cutout examples'),
 ('p06','say','s03-01','why',3,'orbit adapt'),('p07','say','s03-02','why',3,'device lock'),('p08','say','s03-03','why',3,'device update'),('p09','say','s03-04','why',1,'latency'),
 ('h01','hold',3.8,'why',4,'reading: privacy + on-device'),
 ('p10','say','s04-01','pretrain',2,'growth raw text stream'),('p11','say','s04-02','pretrain',2,'text stream'),('p12','say','s04-03','pretrain',2,'quiz prompt'),
 ('h02','hold',3.0,'pretrain',4,'think pause'),('h03','hold',1.4,'pretrain',2,'simulated selection + snap-zoom'),
 ('p13','say','s04-04','pretrain',1,'answer reveal'),('h04','hold',3.8,'pretrain',4,'reading: pre raw self-supervised'),
 ('p14','say','s05-01','base',1,'zoom-portal base model'),('p15','say','s05-02','base',3,'chat completion'),('p16','say','s05-03','base',3,'few-shot'),('p17','say','s05-04','base',3,'few-shot reveal'),
 ('p18','say','s06-01','finetune',2,'zoom-through-cut'),('p19','say','s06-02','finetune',2,'labeled cards'),('p20','say','s06-03','finetune',1,'track split'),
 ('p21','say','s07-01','two',3,'paper-cutout instruction'),('p22','say','s07-02','two',3,'instruction pair'),('p23','say','s07-03','two',2,'classification'),('p24','say','s07-04','two',2,'spam label'),
 ('p25','say','s08-01','quiz',0,'quiz intro'),('p26','say','s08-02','quiz',0,'quiz'),('p27','say','s08-03','quiz',0,'quiz'),
 ('h05','hold',3.6,'quiz',4,'think pause'),('h06','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h07','hold',3.4,'quiz',1,'answer reveal'),
 ('h08','hold',5.0,'recap',5,'checklist answer recap'),
]
EFFECT_CHECKS=[('studio-reveal','p01',[2,14,60]),('paper-cutout examples','p05',[0,30,120]),('device lock','p07',[0,30,100]),('raw text stream','p10',[0,40,90]),
 ('mini quiz think/select','h02',[20,95,130]),('zoom-portal base','p14',[0,12,60]),('few-shot reveal','p17',[0,20,60]),('zoom-through finetune','p18',[0,10,40]),
 ('instruction vs class','p24',[0,30,100]),('quiz think/select','h05',[20,110,150]),('checklist','h08',[0,30,120])]
