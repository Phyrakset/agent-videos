SRC = 'lesson-6-8-using-the-spam-classifier-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'prep', 2, 'input preparation'),
    ('l03', 'say', 'l03', 'infer', 3, 'last-position focus'),
    ('l04', 'say', 'l04', 'label', 1, 'label reveal'),
    ('l05', 'say', 'l05', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l06', 'say', 'l06', 'answer', 2, 'inbox stamps'),
    ('l07', 'say', 'l07', 'save', 3, 'checkpoint reveal'),
    ('l08', 'say', 'l08', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('preprocessing', 'l02', [0, 46, 105]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('inbox stamps', 'l06', [0, 55, 112]),
    ('checkpoint reveal', 'l07', [0, 48, 106]),
    ('checklist', 'l08', [0, 30, 85]),
]
