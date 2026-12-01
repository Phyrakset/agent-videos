SRC = 'lesson-6-4-initializing-a-pretrained-model-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'config', 2, 'paper cutout'),
    ('l03', 'say', 'l03', 'length', 3, 'context ruler'),
    ('l04', 'say', 'l04', 'load', 1, 'chat reveal'),
    ('l05', 'say', 'l05', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l06', 'say', 'l06', 'answer', 2, 'comparison reveal'),
    ('l07', 'say', 'l07', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 90]),
    ('context ruler', 'l03', [0, 39, 85]),
    ('generation sample', 'l04', [0, 50, 110]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated choice', 'h02', [0, 24, 40]),
    ('observed reply', 'l06', [0, 42, 100]),
    ('recap checklist', 'l07', [0, 30, 85]),
]
