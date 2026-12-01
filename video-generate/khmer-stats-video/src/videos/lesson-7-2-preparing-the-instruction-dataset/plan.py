SRC = 'lesson-7-2-preparing-the-instruction-dataset-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'dataset', 1, 'counter + key chips'),
    ('h03', 'hold', 6.0, 'source', 2, 'dataset source reading'),
    ('l03', 'say', 'l03', 'entries', 2, 'json cards + empty highlight'),
    ('l04', 'say', 'l04', 'formats', 4, 'template compare + badge'),
    ('l05', 'say', 'l05', 'template', 2, 'prompt block stacking'),
    ('l06', 'say', 'l06', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l07', 'say', 'l07', 'answer', 3, 'ghost block removal'),
    ('l08', 'say', 'l08', 'split', 1, 'split bar growth'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('counter + key chips', 'l02', [0, 50, 120]),
    ('json cards', 'l03', [0, 80, 180]),
    ('template compare', 'l04', [0, 70, 160]),
    ('prompt block stacking', 'l05', [0, 80, 180]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('ghost block removal', 'l07', [0, 40, 110]),
    ('split bar growth', 'l08', [0, 80, 200]),
    ('checklist', 'l09', [0, 30, 85]),
]
