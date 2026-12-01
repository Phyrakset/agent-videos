SRC = 'lesson-5-5-loading-openai-pretrained-weights-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'reuse', 2, 'paper cutout'),
    ('l03', 'say', 'l03', 'formats', 3, 'paper cutout'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'config', 3, 'answer reveal'),
    ('l06', 'say', 'l06', 'qkv', 2, 'paper cutout'),
    ('l07', 'say', 'l07', 'map', 3, 'paper cutout'),
    ('l08', 'say', 'l08', 'test', 2, 'paper cutout'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]

EFFECT_CHECKS = [
    ('headline', 'l01', [0, 30, 75]),
    ('first reveal', 'l02', [0, 42, 100]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated choice', 'h02', [0, 22, 40]),
    ('answer reveal', 'l05', [0, 45, 100]),
    ('QKV split', 'l06', [0, 32, 105]),
    ('recap', 'l09', [0, 35, 90]),
]
