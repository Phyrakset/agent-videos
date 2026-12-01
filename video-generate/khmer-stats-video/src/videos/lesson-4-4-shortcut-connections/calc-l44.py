# Lesson 4.4 recompute: ExampleDeepNeuralNetwork gradients with/without shortcut connections (ch04.ipynb, seed 123)
import torch, torch.nn as nn
class GELU(nn.Module):
    def forward(self, x): return 0.5 * x * (1 + torch.tanh(torch.sqrt(torch.tensor(2.0 / torch.pi)) * (x + 0.044715 * torch.pow(x, 3))))
class ExampleDeepNeuralNetwork(nn.Module):
    def __init__(self, layer_sizes, use_shortcut):
        super().__init__(); self.use_shortcut = use_shortcut
        self.layers = nn.ModuleList([nn.Sequential(nn.Linear(layer_sizes[i], layer_sizes[i + 1]), GELU()) for i in range(5)])
    def forward(self, x):
        for layer in self.layers:
            out = layer(x)
            x = x + out if self.use_shortcut and x.shape == out.shape else out
        return x
def grads(model, x):
    out = model(x); loss = nn.MSELoss()(out, torch.tensor([[0.]])); loss.backward()
    return [(n, round(p.grad.abs().mean().item(), 6)) for n, p in model.named_parameters() if 'weight' in n]
sizes = [3, 3, 3, 3, 3, 1]; x = torch.tensor([[1., 0., -1.]])
torch.manual_seed(123); print('no shortcut', grads(ExampleDeepNeuralNetwork(sizes, False), x))
torch.manual_seed(123); print('shortcut   ', grads(ExampleDeepNeuralNetwork(sizes, True), x))
