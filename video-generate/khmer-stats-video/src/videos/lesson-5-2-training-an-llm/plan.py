SRC = 'lesson-5-2-training-an-llm-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'batch', 1, 'paper cutout'),
    ('l03', 'say', 'l03', 'loop', 2, 'loop reveal'),
    ('l04', 'say', 'l04', 'update', 3, 'optimizer update'),
    ('l05', 'say', 'l05', 'epochs', 2, 'counter'),
    ('l06', 'say', 'l06', 'settings', 4, 'settings reveal'),
    ('l07', 'say', 'l07', 'evaluate', 3, 'mode switch'),
    ('l08', 'say', 'l08', 'sample', 1, 'sample comparison'),
    ('l09', 'say', 'l09', 'quiz', 0, 'quiz'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l10', 'say', 'l10', 'answer', 2, 'growth curve'),
    ('l11', 'say', 'l11', 'why', 4, 'overfitting focus'),
    ('h03', 'hold', 4.4, 'why', 4, 'read next steps'),
    ('l12', 'say', 'l12', 'recap', 5, 'checklist'),
]

EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 80]),
    ('gradient loop', 'l03', [0, 35, 80]),
    ('comparison', 'l08', [0, 45, 110]),
    ('think countdown', 'h01', [0, 50, 99]),
    ('simulated choice', 'h02', [0, 22, 40]),
    ('notebook loss chart', 'l10', [0, 42, 85]),
    ('recap checklist', 'l12', [0, 30, 85]),
]
