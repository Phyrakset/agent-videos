SRC = 'lesson-6-5-adding-a-classification-head-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'freeze', 2, 'freeze reveal'),
    ('l03', 'say', 'l03', 'head', 3, 'head swap'),
    ('l04', 'say', 'l04', 'train', 2, 'unfreeze checklist'),
    ('l05', 'say', 'l05', 'shape', 3, 'logit rows'),
    ('l06', 'say', 'l06', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l07', 'say', 'l07', 'answer', 2, 'last-row focus'),
    ('l08', 'say', 'l08', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('head swap', 'l03', [0, 46, 105]),
    ('logit rows', 'l05', [0, 45, 100]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated selection', 'h02', [0, 24, 40]),
    ('last-row focus', 'l07', [0, 52, 100]),
    ('checklist', 'l08', [0, 30, 85]),
]
