# Lesson 4.6 recompute: GPTModel (ch04.ipynb) — shapes, parameter count, weight tying, memory. Reuses the 4.5 block classes.
import importlib.util, sys, os, torch, torch.nn as nn
sys.path.insert(0, '/home/claude/l11cmp/build/calc'); import gpt2tok  # GPT-2 BPE from the repo's encoder.json/vocab.bpe (offline)
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('l45', os.path.join(here, '..', 'lesson-4-5-transformer-block', 'calc-l45.py'))
sys.stdout = open(os.devnull, 'w'); l45 = importlib.util.module_from_spec(spec); spec.loader.exec_module(l45); sys.stdout = sys.__stdout__
class GPTModel(nn.Module):
    def __init__(self, c):
        super().__init__()
        self.tok_emb = nn.Embedding(c['vocab_size'], c['emb_dim']); self.pos_emb = nn.Embedding(c['context_length'], c['emb_dim']); self.drop_emb = nn.Dropout(c['drop_rate'])
        self.trf_blocks = nn.Sequential(*[l45.TransformerBlock(c) for _ in range(c['n_layers'])])
        self.final_norm = l45.LayerNorm(c['emb_dim']); self.out_head = nn.Linear(c['emb_dim'], c['vocab_size'], bias=False)
    def forward(self, idx):
        b, n = idx.shape; x = self.drop_emb(self.tok_emb(idx) + self.pos_emb(torch.arange(n)))
        return self.out_head(self.final_norm(self.trf_blocks(x)))
tok = gpt2tok.enc(); batch = torch.stack([torch.tensor(tok.encode(t)) for t in ['Every effort moves you', 'Every day holds a']])
print('batch', batch.tolist())
torch.manual_seed(123); m = GPTModel(l45.cfg); out = m(batch); print('in', tuple(batch.shape), 'logits', tuple(out.shape))
total = sum(p.numel() for p in m.parameters()); print('total', total)
print('tok_emb', tuple(m.tok_emb.weight.shape), 'out_head', tuple(m.out_head.weight.shape))
tied = total - sum(p.numel() for p in m.out_head.parameters()); print('weight tying', tied)
print('memory MB', round(total * 4 / 1024 ** 2, 2))
