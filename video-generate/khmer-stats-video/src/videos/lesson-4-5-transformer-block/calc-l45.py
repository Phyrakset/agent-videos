# Lesson 4.5 recompute: TransformerBlock (ch04.ipynb, pre-LayerNorm) shapes and parameter count
import torch, torch.nn as nn
class MultiHeadAttention(nn.Module):
    def __init__(self, d_in, d_out, context_length, dropout, num_heads, qkv_bias=False):
        super().__init__(); self.d_out, self.num_heads, self.head_dim = d_out, num_heads, d_out // num_heads
        self.W_query = nn.Linear(d_in, d_out, bias=qkv_bias); self.W_key = nn.Linear(d_in, d_out, bias=qkv_bias); self.W_value = nn.Linear(d_in, d_out, bias=qkv_bias)
        self.out_proj = nn.Linear(d_out, d_out); self.dropout = nn.Dropout(dropout)
        self.register_buffer('mask', torch.triu(torch.ones(context_length, context_length), diagonal=1))
    def forward(self, x):
        b, n, _ = x.shape
        q, k, v = [w(x).view(b, n, self.num_heads, self.head_dim).transpose(1, 2) for w in (self.W_query, self.W_key, self.W_value)]
        s = q @ k.transpose(2, 3); s.masked_fill_(self.mask.bool()[:n, :n], -torch.inf)
        a = self.dropout(torch.softmax(s / k.shape[-1] ** 0.5, dim=-1))
        return self.out_proj((a @ v).transpose(1, 2).contiguous().view(b, n, self.d_out))
class LayerNorm(nn.Module):
    def __init__(self, d): super().__init__(); self.eps = 1e-5; self.scale = nn.Parameter(torch.ones(d)); self.shift = nn.Parameter(torch.zeros(d))
    def forward(self, x): m = x.mean(-1, keepdim=True); v = x.var(-1, keepdim=True, unbiased=False); return self.scale * (x - m) / torch.sqrt(v + self.eps) + self.shift
class GELU(nn.Module):
    def forward(self, x): return 0.5 * x * (1 + torch.tanh(torch.sqrt(torch.tensor(2.0 / torch.pi)) * (x + 0.044715 * torch.pow(x, 3))))
class FeedForward(nn.Module):
    def __init__(self, c): super().__init__(); self.layers = nn.Sequential(nn.Linear(c['emb_dim'], 4 * c['emb_dim']), GELU(), nn.Linear(4 * c['emb_dim'], c['emb_dim']))
    def forward(self, x): return self.layers(x)
class TransformerBlock(nn.Module):
    def __init__(self, c):
        super().__init__()
        self.att = MultiHeadAttention(c['emb_dim'], c['emb_dim'], c['context_length'], c['drop_rate'], c['n_heads'], c['qkv_bias'])
        self.ff = FeedForward(c); self.norm1 = LayerNorm(c['emb_dim']); self.norm2 = LayerNorm(c['emb_dim']); self.drop_shortcut = nn.Dropout(c['drop_rate'])
    def forward(self, x):
        s = x; x = self.drop_shortcut(self.att(self.norm1(x))); x = x + s
        s = x; x = self.drop_shortcut(self.ff(self.norm2(x))); return x + s
cfg = dict(vocab_size=50257, context_length=1024, emb_dim=768, n_heads=12, n_layers=12, drop_rate=0.1, qkv_bias=False)
torch.manual_seed(123); x = torch.rand(2, 4, 768); blk = TransformerBlock(cfg); out = blk(x)
print('in', tuple(x.shape), 'out', tuple(out.shape))
cnt = lambda m: sum(p.numel() for p in m.parameters())
print('att', cnt(blk.att), 'ff', cnt(blk.ff), 'norms', cnt(blk.norm1) + cnt(blk.norm2), 'block', cnt(blk), 'x12', 12 * cnt(blk))
print('ff share', round(cnt(blk.ff) / cnt(blk), 3))
