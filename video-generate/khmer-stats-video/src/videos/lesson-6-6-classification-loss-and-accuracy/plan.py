SRC = 'lesson-6-6-classification-loss-and-accuracy-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'last', 2, 'staged reveal'),
    ('l03', 'say', 'l03', 'quiz', 0, 'quiz'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l04', 'say', 'l04', 'predict', 2, 'staged reveal'),
    ('l05', 'say', 'l05', 'accuracy', 3, 'staged reveal'),
    ('l06', 'say', 'l06', 'loss', 2, 'staged reveal'),
    ('l07', 'say', 'l07', 'batch', 3, 'staged reveal'),
    ('l08', 'say', 'l08', 'baseline', 2, 'staged reveal'),
    ('h03', 'hold', 4.2, 'baseline', 4, 'read metrics'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated choice', 'h02', [0, 24, 40]),
    ('answer', 'l04', [0, 42, 110]),
    ('accuracy tally', 'l05', [0, 50, 140]),
    ('recap', 'l09', [0, 30, 85]),
]
