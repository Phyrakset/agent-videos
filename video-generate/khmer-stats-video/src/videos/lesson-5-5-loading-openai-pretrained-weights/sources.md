# Lesson 5.5 source checks

Primary source: [Sebastian Raschka’s Chapter 5 notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch05/01_main-chapter-code/ch05.ipynb). Print PDF not independently reread.

§5.5 and book pp.160–168. Original TensorFlow loading and the converted-weight alternative, all model sizes with focus on Small, original context 1024 and enabled QKV bias, embedding and block mappings, fused QKV split/transpose, output head initialized from token embeddings, then inference smoke test. Small config 768 embedding width, 12 layers, 12 heads. 3×768=2304, so splitting the fused matrix on its last axis yields three 768×768 tensors. The generation demo uses 25 tokens, Top-k 50, Temperature 1.5. A coherent sample is a smoke test, not proof of every tensor mapping.
