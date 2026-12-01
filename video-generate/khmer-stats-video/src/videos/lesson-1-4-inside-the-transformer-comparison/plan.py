SRC='lesson-1-4-inside-the-transformer'
PLAN=[
 ('p01','say','s01-01','title',0,'studio-reveal'),('p02','say','s01-02','title',1,'headline-story'),
 ('p03','say','s02-01','arch',1,'paper-cutout 2017 paper'),('p04','say','s02-02','arch',3,'zoom-portal encoder'),('p05','say','s02-03','arch',3,'vector bars'),
 ('p06','say','s02-04','arch',2,'decoder'),('p07','say','s02-05','arch',2,'step-by-step output'),('h01','hold',3.4,'arch',4,'reading: layers + self-attention'),
 ('p08','say','s03-01','attn',1,'headline'),('h02','hold',3.2,'attn',4,'think pause'),('h03','hold',1.4,'attn',2,'simulated selection + snap-zoom'),
 ('p09','say','s03-02','attn',2,'attention beams'),('p10','say','s03-03','attn',2,'attention beams settle'),
 ('p11','say','s04-01','bertgpt',3,'split tower BERT'),('p12','say','s04-02','bertgpt',3,'mask fill'),('p13','say','s04-03','bertgpt',2,'GPT side'),('p14','say','s04-04','bertgpt',2,'next token'),
 ('h04','hold',3.8,'bertgpt',4,'reading: BERT GPT names + uses'),
 ('p15','say','s05-01','shots',1,'chat-takeover prompt'),('p16','say','s05-02','shots',3,'zero-shot'),('p17','say','s05-03','shots',3,'few-shot'),('p18','say','s05-04','shots',1,'highlight prompt'),
 ('h05','hold',3.0,'shots',4,'reading: unseen tasks'),
 ('p19','say','s06-01','diff',1,'orbit Venn'),('p20','say','s06-02','diff',2,'vision'),('p21','say','s06-03','diff',2,'RNN CNN'),
 ('p22','say','s06-04','quiz',0,'quiz'),('h06','hold',3.6,'quiz',4,'think pause'),('h07','hold',1.4,'quiz',2,'simulated selection + snap-zoom'),('h08','hold',3.2,'quiz',1,'answer reveal'),
 ('h09','hold',5.0,'recap',5,'checklist answer recap'),
]
EFFECT_CHECKS=[('studio','p01',[2,14,60]),('zoom-portal encoder','p04',[0,14,60]),('decoder steps','p07',[0,30,70]),('quiz attn think/select','h02',[20,100,135]),
 ('attention beams','p09',[0,30,120]),('mask fill','p12',[0,30,70]),('chat-takeover shots','p17',[0,30,90]),('orbit venn','p19',[0,20,90]),('quiz decoder','h07',[0,22,60]),('checklist','h09',[0,30,120])]
