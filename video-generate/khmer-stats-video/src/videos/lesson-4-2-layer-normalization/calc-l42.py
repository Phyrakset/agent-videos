import torch, torch.nn as nn
torch.manual_seed(123); x=torch.randn(2,5); layer=nn.Sequential(nn.Linear(5,6),nn.ReLU()); out=layer(x)
r=lambda t:[[round(v,4) for v in row] for row in t.tolist()]
print('out',r(out)); m=out.mean(-1,keepdim=True); v=out.var(-1,keepdim=True); print('mean',r(m),'var',r(v))
n=(out-m)/torch.sqrt(v); print('norm',r(n)); print('mean',r(n.mean(-1,keepdim=True)),'var',r(n.var(-1,keepdim=True)))
vb=out.var(-1,keepdim=True,unbiased=False); nb=(out-m)/torch.sqrt(vb+1e-5)
print('LayerNorm var (biased)',r(nb.var(-1,unbiased=False,keepdim=True)))
print('row1 relu zeros', (out[0]==0).sum().item())
# biased vs unbiased: n vs n-1 for n=768 ratio
print('768/767',768/767)
