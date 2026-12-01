import gpt2tok, torch
tok=gpt2tok.enc()
for t in ["Every effort moves you","Every day holds a"]:
    ids=tok.encode(t); print(t, ids, [tok.decode([i]) for i in ids])
print('batch shape',(2,4),'logits shape',(2,4,50257))
print('emb params tok',50257*768,'pos',1024*768,'out_head',768*50257)
print('dropout 0.1 = 10% hidden units')
