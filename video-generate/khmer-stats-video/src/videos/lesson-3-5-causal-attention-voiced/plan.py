# lesson-3-5-causal-attention — VOICED edition. Phrases: authorized VoxCPM2 harness job 505eda40e80cba8905718c16236e48035b17c088ccd9116942f2e494b4bb1ad2 (18 WAVs, hashes verified).
# The silent reading-card draft (lesson-3-5-causal-attention) is preserved as its own edition.
SRC = 'lesson-3-5-causal-attention-voiced'
PLAN = [
 ('l01','say','l01','title',0,'#9 studio-reveal curtain'),
 ('l02','say','l02','title',1,'#13 magazine-cover term'),
 ('l03','say','l03','mask',2,'tokens reveal left to right'),
 ('l04','say','l04','mask',2,'#12 6x6 grid build'),
 ('l05','say','l05','mask',3,'curtain drops on upper triangle'),
 ('l06','say','l06','trace',0,'question'),
 ('h01','hold',3.4,'trace',4,'think: which columns stay'),
 ('h02','hold',1.4,'trace',2,'simulated selection + #4 snap-zoom'),
 ('l07','say','l07','trace',1,'row 3 traced'),
 ('l08','say','l08','renorm',2,'row sums drop'),
 ('l09','say','l09','renorm',2,'#4 snap-zoom renormalized row'),
 ('h03','hold',4.8,'renorm',4,'reading: no information leakage'),
 ('l10','say','l10','inf',2,'-inf stamps'),
 ('l11','say','l11','inf',3,'#8 growth-curve exp to zero'),
 ('l12','say','l12','dropout',2,'random holes'),
 ('l13','say','l13','dropout',2,'dropout on weights'),
 ('l14','say','l14','dropout',3,'#3 frame-escape dropped cells'),
 ('h04','hold',4.4,'dropout',4,'reading: GPT uses 0.1 or 0.2'),
 ('l15','say','l15','code',2,'#15 zoom-through-cut into class'),
 ('l16','say','l16','code',3,'batch stack'),
 ('l17','say','l17','code',3,'mask rides along'),
 ('h05','hold',4.6,'recap',5,'#5 checklist-pop recap'),
 ('l18','say','l18','recap',0,'next chip'),
]
EFFECT_CHECKS = [('studio curtain','l01',[0,25,90]),('grid build','l04',[0,40,100]),('curtain drop','l05',[0,30,90]),('snap select','h02',[0,22,40]),
 ('renorm snap','l09',[0,40,110]),('-inf stamps','l10',[0,40,110]),('exp to zero','l11',[0,50,130]),('frame escape dropout','l14',[0,40,110]),('zoom through class','l15',[0,30,100]),('checklist','h05',[0,40,130])]
