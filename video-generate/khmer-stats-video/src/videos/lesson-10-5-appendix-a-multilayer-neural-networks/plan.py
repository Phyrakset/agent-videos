SRC = 'lesson-10-5-appendix-a-multilayer-neural-networks-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'module', 1, 'class skeleton'),
    ('l03', 'say', 'l03', 'layers', 2, 'layer stack'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'answer', 3, 'parameter sum'),
    ('l06', 'say', 'l06', 'init', 4, 'seed lock'),
    ('l07', 'say', 'l07', 'forward', 2, 'logits to probabilities'),
    ('l08', 'say', 'l08', 'why', 1, 'loss bundle'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 60, 140]),
    ('class skeleton', 'l02', [0, 60, 140]),
    ('layer stack', 'l03', [0, 60, 140]),
    ('prediction', 'l04', [0, 60, 140]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('parameter sum', 'l05', [0, 60, 140]),
    ('seed lock', 'l06', [0, 60, 140]),
    ('logits to probabilities', 'l07', [0, 60, 140]),
    ('loss bundle', 'l08', [0, 60, 140]),
    ('checklist', 'l09', [0, 60, 140]),
]
