import torch, tiktoken
from torch.utils.data import Dataset, DataLoader
import gpt2tok; tok=gpt2tok.enc(); print('vocab',tok.n_vocab)
raw=open('the-verdict.txt').read()
class D(Dataset):
    def __init__(s,txt,t,L,st):
        ids=t.encode(txt,allowed_special={"<|endoftext|>"}); s.x=[];s.y=[]
        for i in range(0,len(ids)-L,st): s.x.append(torch.tensor(ids[i:i+L])); s.y.append(torch.tensor(ids[i+1:i+L+1]))
    def __len__(s): return len(s.x)
    def __getitem__(s,i): return s.x[i],s.y[i]
dl=DataLoader(D(raw,tok,4,4),batch_size=8,shuffle=False,drop_last=True)
x,y=next(iter(dl)); print(x.tolist(), tuple(x.shape))
torch.manual_seed(123)
te=torch.nn.Embedding(50257,256); pe=torch.nn.Embedding(4,256)
t=te(x); p=pe(torch.arange(4)); print(tuple(t.shape),tuple(p.shape),tuple((t+p).shape))
print('params tok',50257*256,'pos',4*256)
man=[1.2,-0.5,0.3]; p0=[0.1,0.4,-0.2]; p2=[-0.3,0.2,0.5]
print([round(a+b,2) for a,b in zip(man,p0)],[round(a+b,2) for a,b in zip(man,p2)])
print('row0', [tok.decode([i]) for i in x[0].tolist()])
print(torch.arange(4).tolist())
