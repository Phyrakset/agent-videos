Lesson A.4 reuses A.3's example in a deep-plum "gradient compass" look (waves motif).
1. Title. 2. Gradient: a loss curve with a tangent arrow (illustrative shape) and "chain rule: output → input".
3. Track: `requires_grad=True` on w1 and b glows; graph nodes appear. 4. Backward: code `grad(loss, w1)` vs `loss.backward()`, a sweep right-to-left fills `.grad` boxes.
5. Quiz: sign of ∂L/∂w1? 6. Answer: w1.grad = −0.0898, b.grad = −0.0817.
7. Chain: dL/dz = a − y ≈ −0.0817 → ×1 for b, ×x1 = 1.1 for w1 → −0.0898.
8. Recap → A.5.
