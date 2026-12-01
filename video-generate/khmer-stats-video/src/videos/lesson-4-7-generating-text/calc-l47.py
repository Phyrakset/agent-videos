# Lesson 4.7 recompute: generate_text_simple with an untrained GPTModel (ch04.ipynb, seed 123, eval mode)
import importlib.util, sys, os, torch
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('l46', os.path.join(here, '..', 'lesson-4-6-coding-gpt-model', 'calc-l46.py'))
sys.stdout = open(os.devnull, 'w'); l46 = importlib.util.module_from_spec(spec); spec.loader.exec_module(l46); sys.stdout = sys.__stdout__
def generate_text_simple(model, idx, max_new_tokens, context_size, trace=None):
    for _ in range(max_new_tokens):
        idx_cond = idx[:, -context_size:]
        with torch.no_grad(): logits = model(idx_cond)
        logits = logits[:, -1, :]; probas = torch.softmax(logits, dim=-1); idx_next = torch.argmax(probas, dim=-1, keepdim=True)
        if trace is not None: trace.append((idx_next.item(), round(probas.max().item(), 6)))
        idx = torch.cat((idx, idx_next), dim=1)
    return idx
tok = l46.tok; enc = tok.encode('Hello, I am'); print('encoded', enc)
x = torch.tensor(enc).unsqueeze(0); print('shape', tuple(x.shape))
torch.manual_seed(123); model = l46.GPTModel(l46.l45.cfg); model.eval()
tr = []; out = generate_text_simple(model, x, 6, 1024, tr)
print('output', out.tolist(), 'len', out.shape[1]); print('decoded', repr(tok.decode(out.squeeze(0).tolist())))
print('step (id, max prob)', tr)
print('uniform prob 1/50257', 1 / 50257)
