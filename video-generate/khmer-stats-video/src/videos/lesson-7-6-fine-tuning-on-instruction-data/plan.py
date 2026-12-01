SRC = 'lesson-7-6-fine-tuning-on-instruction-data-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'reuse', 1, 'function cards'),
    ('l03', 'say', 'l03', 'initial', 4, 'loss gauges'),
    ('l04', 'say', 'l04', 'setup', 2, 'hyperparameter chips'),
    ('l05', 'say', 'l05', 'cost', 1, 'runtime bars'),
    ('l06', 'say', 'l06', 'log', 2, 'loss curve draw'),
    ('l07', 'say', 'l07', 'response', 3, 'answer bubble'),
    ('l08', 'say', 'l08', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l09', 'say', 'l09', 'answer', 4, 'gap highlight'),
    ('l10', 'say', 'l10', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('function cards', 'l02', [0, 60, 140]),
    ('loss gauges', 'l03', [0, 60, 150]),
    ('hyperparameter chips', 'l04', [0, 80, 200]),
    ('runtime bars', 'l05', [0, 100, 250]),
    ('loss curve draw', 'l06', [0, 120, 260]),
    ('answer bubble', 'l07', [0, 50, 140]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('gap highlight', 'l09', [0, 100, 250]),
    ('checklist', 'l10', [0, 30, 85]),
]
