SRC = 'lesson-6-1-categories-of-fine-tuning-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline reveal'),
    ('l02', 'say', 'l02', 'base', 1, 'chat card reveal'),
    ('l03', 'say', 'l03', 'classify', 2, 'label stamp'),
    ('l04', 'say', 'l04', 'instruct', 3, 'chat takeover'),
    ('l05', 'say', 'l05', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l06', 'say', 'l06', 'answer', 2, 'comparison reveal'),
    ('l07', 'say', 'l07', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('message card', 'l02', [0, 30, 80]),
    ('fixed label', 'l03', [0, 46, 94]),
    ('generated reply', 'l04', [0, 50, 100]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated selection', 'h02', [0, 24, 40]),
    ('comparison', 'l06', [0, 55, 105]),
    ('recap', 'l07', [0, 30, 85]),
]
