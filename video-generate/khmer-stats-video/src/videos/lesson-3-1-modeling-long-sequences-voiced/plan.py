# lesson-3-1-modeling-long-sequences — VOICED edition. Phrases: authorized VoxCPM2 harness job 84bae602b40d6abec0d165397ce074f0c09afc6660ce6576d8c688ade8f628b9 (18 WAVs, hashes verified).
# The silent reading-card draft (lesson-3-1-modeling-long-sequences) is preserved as its own edition.
SRC = 'lesson-3-1-modeling-long-sequences-voiced'
PLAN = [
 ('l01','say','l01','title',0,'#9 studio-reveal relay'),
 ('l02','say','l02','title',1,'#13 magazine-cover term'),
 ('l03','say','l03','translate',2,'#11 paper-cutout German words'),
 ('l04','say','l04','translate',0,'question'),
 ('h01','hold',3.4,'translate',4,'think: word by word?'),
 ('h02','hold',1.4,'translate',2,'simulated selection + #4 snap-zoom'),
 ('l05','say','l05','translate',1,'answer: word-by-word line'),
 ('l06','say','l06','translate',2,'#3 frame-escape reorder'),
 ('l07','say','l07','encdec',1,'two modules slide in'),
 ('l08','say','l08','encdec',2,'flow arrow'),
 ('l09','say','l09','rnn',2,'#13 term badge RNN'),
 ('l10','say','l10','rnn',2,'loop arrow'),
 ('l11','say','l11','rnn',3,'#1 orbit relay: state passes along'),
 ('l12','say','l12','rnn',3,'state jar fills'),
 ('l13','say','l13','rnn',2,'final state hands to decoder'),
 ('h03','hold',4.2,'rnn',4,'reading: no need to know RNN internals'),
 ('l14','say','l14','limit',2,'#7 zoom-portal locked doors'),
 ('l15','say','l15','limit',2,'single bottleneck'),
 ('l16','say','l16','limit',3,'#8 growth-curve: info lost vs length'),
 ('h04','hold',4.4,'limit',4,'reading: illustrative curve'),
 ('l17','say','l17','limit',1,'spotlight into attention'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l18','say','l18','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio reveal','l01',[0,25,90]),('paper cutout','l03',[0,30,90]),('snap select','h02',[0,22,40]),('frame escape reorder','l06',[0,40,120]),
 ('orbit relay','l11',[0,60,140]),('state handoff','l13',[0,40,120]),('zoom portal','l14',[0,30,100]),('growth curve','l16',[0,50,120]),('checklist','h05',[0,40,130])]
