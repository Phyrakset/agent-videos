SRC = 'lesson-6-7-supervised-classification-fine-tuning-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'loss', 2, 'staged reveal'),
    ('l03', 'say', 'l03', 'update', 3, 'staged reveal'),
    ('l04', 'say', 'l04', 'quiz', 0, 'quiz'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'answer', 3, 'staged reveal'),
    ('l06', 'say', 'l06', 'count', 2, 'staged reveal'),
    ('l07', 'say', 'l07', 'eval', 3, 'staged reveal'),
    ('l08', 'say', 'l08', 'trend', 2, 'staged reveal'),
    ('h03', 'hold', 4.2, 'trend', 4, 'read metrics'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated choice', 'h02', [0, 24, 40]),
    ('answer', 'l05', [0, 42, 110]),
    ('loss curve', 'l08', [0, 50, 140]),
    ('recap', 'l09', [0, 30, 85]),
]
