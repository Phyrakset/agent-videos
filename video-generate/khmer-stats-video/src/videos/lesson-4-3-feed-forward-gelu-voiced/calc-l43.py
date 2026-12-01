# Lesson 4.3 recompute: GELU (tanh approximation, as in ch04.ipynb) vs ReLU, FeedForward shapes and parameter count
import torch, torch.nn as nn, math
class GELU(nn.Module):
    def forward(self, x):
        return 0.5 * x * (1 + torch.tanh(torch.sqrt(torch.tensor(2.0 / torch.pi)) * (x + 0.044715 * torch.pow(x, 3))))
class FeedForward(nn.Module):
    def __init__(self, cfg):
        super().__init__()
        self.layers = nn.Sequential(nn.Linear(cfg["emb_dim"], 4 * cfg["emb_dim"]), GELU(), nn.Linear(4 * cfg["emb_dim"], cfg["emb_dim"]))
    def forward(self, x): return self.layers(x)
g = GELU(); xs = torch.tensor([-3., -2., -1., -0.5, 0., 0.5, 1., 2., 3.])
print('x   ', xs.tolist()); print('GELU', [round(v, 4) for v in g(xs).tolist()]); print('ReLU', torch.relu(xs).tolist())
exact = lambda x: 0.5 * x * (1 + math.erf(x / math.sqrt(2)))
print('exact GELU(-1)', round(exact(-1), 4), 'tanh approx', round(g(torch.tensor(-1.)).item(), 4))
grid = torch.linspace(-3, 3, 60001); y = g(grid); i = y.argmin(); print('GELU min', round(y[i].item(), 4), 'at x', round(grid[i].item(), 3))
cfg = {"emb_dim": 768}; torch.manual_seed(123); ffn = FeedForward(cfg); x = torch.rand(2, 3, 768)
print('in', tuple(x.shape), 'hidden', tuple(ffn.layers[1](ffn.layers[0](x)).shape), 'out', tuple(ffn(x).shape))
p = sum(t.numel() for t in ffn.parameters()); print('params', p, '=', 768*3072+3072, '+', 3072*768+768)
