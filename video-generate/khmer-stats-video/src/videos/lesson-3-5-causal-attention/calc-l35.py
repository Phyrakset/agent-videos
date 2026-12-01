import torch, torch.nn as nn
inputs=torch.tensor([[0.43,0.15,0.89],[0.55,0.87,0.66],[0.57,0.85,0.64],[0.22,0.58,0.33],[0.77,0.25,0.10],[0.05,0.80,0.55]])
class V2(nn.Module):
    def __init__(s,a,b,bias=False): super().__init__(); s.W_query=nn.Linear(a,b,bias=bias); s.W_key=nn.Linear(a,b,bias=bias); s.W_value=nn.Linear(a,b,bias=bias)
torch.manual_seed(789); sa=V2(3,2)
r=lambda t:[[round(v,4) for v in row] for row in t.tolist()]
q=sa.W_query(inputs); k=sa.W_key(inputs); S=q@k.T; W=torch.softmax(S/k.shape[-1]**0.5,-1)
print('W',r(W))
m=torch.tril(torch.ones(6,6)); ms=W*m; print('masked_simple',r(ms)); print('renorm',r(ms/ms.sum(-1,keepdim=True)))
mask=torch.triu(torch.ones(6,6),diagonal=1); masked=S.masked_fill(mask.bool(),-torch.inf); print('masked scores',r(masked))
W2=torch.softmax(masked/k.shape[-1]**0.5,-1); print('causal W',r(W2)); print('rowsums',[round(v,4) for v in W2.sum(-1).tolist()])
torch.manual_seed(123); d=nn.Dropout(0.5); print('dropout ones',r(d(torch.ones(6,6))))
torch.manual_seed(123); print('dropout W',r(d(W2)))
print('scale 1/(1-0.5)=',1/(1-0.5))
class CA(nn.Module):
    def __init__(s,d_in,d_out,cl,dr,bias=False):
        super().__init__(); s.W_query=nn.Linear(d_in,d_out,bias=bias); s.W_key=nn.Linear(d_in,d_out,bias=bias); s.W_value=nn.Linear(d_in,d_out,bias=bias); s.dropout=nn.Dropout(dr); s.register_buffer('mask',torch.triu(torch.ones(cl,cl),diagonal=1))
    def forward(s,x):
        b,n,_=x.shape; k=s.W_key(x); q=s.W_query(x); v=s.W_value(x); a=q@k.transpose(1,2); a.masked_fill_(s.mask.bool()[:n,:n],-torch.inf)
        w=s.dropout(torch.softmax(a/k.shape[-1]**0.5,-1)); return w@v
batch=torch.stack((inputs,inputs)); print('batch',tuple(batch.shape))
torch.manual_seed(123); ca=CA(3,2,6,0.0); out=ca(batch); print('ca',r(out[0]),tuple(out.shape))
