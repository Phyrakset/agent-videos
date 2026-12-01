SRC = 'lesson-6-2-preparing-the-spam-dataset-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'read', 1, 'paper cutout'),
    ('l03', 'say', 'l03', 'count', 2, 'growth curve'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'balance', 3, 'bar contraction'),
    ('l06', 'say', 'l06', 'encode', 2, 'label stamp'),
    ('l07', 'say', 'l07', 'split', 3, 'split reveal'),
    ('h03', 'hold', 3.8, 'split', 4, 'read split counts'),
    ('l08', 'say', 'l08', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('label counts', 'l03', [0, 48, 95]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated selection', 'h02', [0, 24, 40]),
    ('ham undersampling', 'l05', [0, 48, 105]),
    ('split counts', 'l07', [0, 50, 108]),
    ('CSV checklist', 'l08', [0, 30, 85]),
]
