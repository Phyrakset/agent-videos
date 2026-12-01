import torch
inputs=torch.tensor([[0.43,0.15,0.89],[0.55,0.87,0.66],[0.57,0.85,0.64],[0.22,0.58,0.33],[0.77,0.25,0.10],[0.05,0.80,0.55]])
q=inputs[1]; s=inputs@q
print('scores2',[round(v,4) for v in s.tolist()])
print('dot x1.q', ' + '.join(f'{a}*{b}' for a,b in zip(inputs[0].tolist(),q.tolist())), '=', round(float(inputs[0]@q),4))
print('simple norm',[round(v,4) for v in (s/s.sum()).tolist()])
w=torch.softmax(s,0); print('softmax',[round(v,4) for v in w.tolist()], 'sum', round(float(w.sum()),4))
z=w@inputs; print('z2',[round(v,4) for v in z.tolist()])
S=inputs@inputs.T; W=torch.softmax(S,-1); Z=W@inputs
print('S',[[round(v,4) for v in r] for r in S.tolist()]); print('W',[[round(v,4) for v in r] for r in W.tolist()]); print('Z',[[round(v,4) for v in r] for r in Z.tolist()])
print('rowsums',[round(v,4) for v in W.sum(-1).tolist()])
