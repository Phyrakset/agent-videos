SRC = 'lesson-6-3-creating-spam-data-loaders-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'length', 2, 'paper cutout'),
    ('l03', 'say', 'l03', 'choice', 3, 'comparison'),
    ('l04', 'say', 'l04', 'pad', 2, 'tile reveal'),
    ('l05', 'say', 'l05', 'limits', 3, 'length ruler'),
    ('l06', 'say', 'l06', 'batch', 2, 'batch stack'),
    ('l07', 'say', 'l07', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l08', 'say', 'l08', 'answer', 2, 'checklist pop'),
    ('h03', 'hold', 4.4, 'answer', 4, 'read batch counts'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist pop'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('padding tiles', 'l04', [0, 50, 105]),
    ('batch shapes', 'l06', [0, 50, 105]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated choice', 'h02', [0, 24, 40]),
    ('batch count reveal', 'l08', [0, 45, 100]),
    ('recap checklist', 'l09', [0, 30, 85]),
]
