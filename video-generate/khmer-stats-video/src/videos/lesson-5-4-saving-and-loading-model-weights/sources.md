# Lesson 5.4 source checks

Primary source: [Sebastian Raschka’s Chapter 5 notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch05/01_main-chapter-code/ch05.ipynb). Print PDF not independently reread.

§5.4 and book p.159. Model-only save via state_dict, a matching model config, map_location, weights_only and eval. The resume example saves both dictionaries, restores AdamW against the restored model, and enters training mode. Full reproducible restarts can also require loop, RNG and scheduler state, outside the book’s example.
