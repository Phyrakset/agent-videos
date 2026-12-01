import torch, torch.nn as nn
inputs=torch.tensor([[0.43,0.15,0.89],[0.55,0.87,0.66],[0.57,0.85,0.64],[0.22,0.58,0.33],[0.77,0.25,0.10],[0.05,0.80,0.55]])
batch=torch.stack((inputs,inputs))
r=lambda t:[[round(v,4) for v in row] for row in t.tolist()]
class CA(nn.Module):
    def __init__(s,d_in,d_out,cl,dr,bias=False):
        super().__init__(); s.W_query=nn.Linear(d_in,d_out,bias=bias); s.W_key=nn.Linear(d_in,d_out,bias=bias); s.W_value=nn.Linear(d_in,d_out,bias=bias); s.dropout=nn.Dropout(dr); s.register_buffer('mask',torch.triu(torch.ones(cl,cl),diagonal=1))
    def forward(s,x):
        b,n,_=x.shape; k=s.W_key(x); q=s.W_query(x); v=s.W_value(x); a=q@k.transpose(1,2); a.masked_fill_(s.mask.bool()[:n,:n],-torch.inf)
        return s.dropout(torch.softmax(a/k.shape[-1]**0.5,-1))@v
class W(nn.Module):
    def __init__(s,d_in,d_out,cl,dr,h): super().__init__(); s.heads=nn.ModuleList([CA(d_in,d_out,cl,dr) for _ in range(h)])
    def forward(s,x): return torch.cat([hd(x) for hd in s.heads],-1)
torch.manual_seed(123); o=W(3,2,6,0.0,2)(batch); print('wrapper',r(o[0]),tuple(o.shape))
class MHA(nn.Module):
    def __init__(s,d_in,d_out,cl,dr,h,bias=False):
        super().__init__(); assert d_out%h==0; s.d_out=d_out; s.h=h; s.hd=d_out//h
        s.W_query=nn.Linear(d_in,d_out,bias=bias); s.W_key=nn.Linear(d_in,d_out,bias=bias); s.W_value=nn.Linear(d_in,d_out,bias=bias); s.out_proj=nn.Linear(d_out,d_out); s.dropout=nn.Dropout(dr)
        s.register_buffer('mask',torch.triu(torch.ones(cl,cl),diagonal=1))
    def forward(s,x):
        b,n,_=x.shape
        k=s.W_key(x).view(b,n,s.h,s.hd).transpose(1,2); q=s.W_query(x).view(b,n,s.h,s.hd).transpose(1,2); v=s.W_value(x).view(b,n,s.h,s.hd).transpose(1,2)
        a=q@k.transpose(2,3); a.masked_fill_(s.mask.bool()[:n,:n],-torch.inf); w=s.dropout(torch.softmax(a/k.shape[-1]**0.5,-1))
        c=(w@v).transpose(1,2).contiguous().view(b,n,s.d_out); return s.out_proj(c)
torch.manual_seed(123); o=MHA(3,2,6,0.0,2)(batch); print('mha',r(o[0]),tuple(o.shape))
m=MHA(768,768,1024,0.0,12); print('gpt2 small head_dim',768//12,'params',sum(p.numel() for p in m.parameters()))
a=torch.tensor([[[[0.2745,0.6584,0.2775,0.8573],[0.8993,0.0390,0.9268,0.7388],[0.7179,0.7058,0.9156,0.4340]],[[0.0772,0.3565,0.1479,0.5331],[0.4066,0.2318,0.4545,0.9737],[0.4606,0.5159,0.4220,0.5786]]]])
print('a@aT',[r(x) for x in (a@a.transpose(2,3))[0]])
print('1600/25',1600/25)
