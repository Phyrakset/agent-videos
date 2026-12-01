SRC = 'lesson-5-1-evaluating-generative-text-models-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline reveal'),
    ('l02', 'say', 'l02', 'sample', 1, 'paper cutout'),
    ('l03', 'say', 'l03', 'setup', 2, 'context ruler'),
    ('l04', 'say', 'l04', 'tokens', 3, 'paper cutout'),
    ('l05', 'say', 'l05', 'shift', 2, 'zoom portal'),
    ('l06', 'say', 'l06', 'probs', 3, 'target highlight'),
    ('l07', 'say', 'l07', 'question', 0, 'quiz'),
    ('h01', 'hold', 3.4, 'question', 4, 'think'),
    ('h02', 'hold', 1.4, 'question', 2, 'simulated selection'),
    ('l08', 'say', 'l08', 'answer', 1, 'answer reveal'),
    ('l09', 'say', 'l09', 'loss', 4, 'progressive equation'),
    ('l10', 'say', 'l10', 'calc', 3, 'score reveal'),
    ('l11', 'say', 'l11', 'ppl', 2, 'perplexity reveal'),
    ('l12', 'say', 'l12', 'batch', 3, 'paper cutout'),
    ('l13', 'say', 'l13', 'split', 2, 'split reveal'),
    ('l14', 'say', 'l14', 'loader', 3, 'loader lanes'),
    ('h03', 'hold', 4.4, 'loader', 2, 'read loader settings'),
    ('l15', 'say', 'l15', 'eval', 4, 'mean reveal'),
    ('l16', 'say', 'l16', 'recap', 5, 'checklist'),
]

EFFECT_CHECKS = [
    ('headline', 'l01', [0, 30, 75]),
    ('aligned token rows', 'l05', [0, 50, 100]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated selection', 'h02', [0, 22, 40]),
    ('comparison reveal', 'l10', [0, 35, 90]),
    ('perplexity reveal', 'l11', [0, 55, 110]),
    ('dataset split', 'l13', [0, 35, 90]),
    ('recap checklist', 'l16', [0, 26, 85]),
]
