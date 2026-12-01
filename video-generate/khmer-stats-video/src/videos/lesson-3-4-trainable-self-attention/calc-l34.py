import torch, torch.nn as nn
inputs=torch.tensor([[0.43,0.15,0.89],[0.55,0.87,0.66],[0.57,0.85,0.64],[0.22,0.58,0.33],[0.77,0.25,0.10],[0.05,0.80,0.55]])
x2=inputs[1]; d_in,d_out=3,2
torch.manual_seed(123)
Wq=torch.rand(d_in,d_out); Wk=torch.rand(d_in,d_out); Wv=torch.rand(d_in,d_out)
r=lambda t:[round(v,4) for v in t.flatten().tolist()]
print('Wq',r(Wq),'Wk',r(Wk),'Wv',r(Wv))
q2=x2@Wq; K=inputs@Wk; V=inputs@Wv
print('q2',r(q2),'k2',r(K[1]),'v2',r(V[1]),'keys',tuple(K.shape))
print('w22',round(float(q2@K[1]),4)); s=q2@K.T; print('scores',r(s))
dk=K.shape[1]; w=torch.softmax(s/dk**0.5,-1); print('sqrt dk',round(dk**0.5,4),'weights',r(w),'sum',round(float(w.sum()),4))
print('unscaled softmax',r(torch.softmax(s,-1)))
print('z2',r(w@V))
class V1(nn.Module):
    def __init__(s,a,b): super().__init__(); s.W_query=nn.Parameter(torch.rand(a,b)); s.W_key=nn.Parameter(torch.rand(a,b)); s.W_value=nn.Parameter(torch.rand(a,b))
    def forward(s,x): k=x@s.W_key; q=x@s.W_query; v=x@s.W_value; return torch.softmax(q@k.T/k.shape[-1]**0.5,-1)@v
torch.manual_seed(123); print('v1',r(V1(3,2)(inputs)))
class V2(nn.Module):
    def __init__(s,a,b,bias=False): super().__init__(); s.W_query=nn.Linear(a,b,bias=bias); s.W_key=nn.Linear(a,b,bias=bias); s.W_value=nn.Linear(a,b,bias=bias)
    def forward(s,x): k=s.W_key(x); q=s.W_query(x); v=s.W_value(x); return torch.softmax(q@k.T/k.shape[-1]**0.5,-1)@v
torch.manual_seed(789); print('v2',r(V2(3,2)(inputs)))
# big-dk illustration of why scale: softmax of scores*8 vs /sqrt
