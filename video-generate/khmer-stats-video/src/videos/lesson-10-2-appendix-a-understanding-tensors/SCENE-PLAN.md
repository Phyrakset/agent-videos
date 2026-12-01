Lesson A.2 uses a blue-violet "block toy" look (grid motif).

1. Title. 2. Dims: a ladder 0D scalar (1) → 1D [1,2,3] → 2D [[1,2],[3,4]] → 3D (two stacked 2×2 slabs) builds left to right.
3. Create: NumPy array card with two arrows — torch.tensor (copy icon) and torch.from_numpy (shared-memory link).
4. Quiz: set ary3d[0,0,0] = 999 → which tensor changes? 5. Answer: the from_numpy grid's first cell flips to 999; the torch.tensor grid stays 1.
6. Dtype: chips int64 / float32 and `.to(torch.float32)` conversion arrow.
7. Ops: four cards (.shape → (2, 3) · .reshape/.view(3, 2) · .T · matmul / @).
8. Matmul: 2×3 matrix × its transpose → 2×2 result; each output cell highlights its row pair (14, 32, 32, 77).
9. Recap → A.3.
