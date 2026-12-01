SRC = 'lesson-7-1-introduction-to-instruction-fine-tuning-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'pretrain', 1, 'autocomplete typing'),
    ('l03', 'say', 'l03', 'example', 2, 'chat bubble typing'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'answer', 4, 'echo highlight'),
    ('l06', 'say', 'l06', 'pairs', 1, 'pair cards deal'),
    ('l07', 'say', 'l07', 'after', 3, 'before-after swipe'),
    ('l08', 'say', 'l08', 'roadmap', 2, 'stage reveal'),
    ('h03', 'hold', 5.0, 'source', 1, 'source screenshot read'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('autocomplete typing', 'l02', [0, 60, 140]),
    ('chat bubble typing', 'l03', [0, 50, 130]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('echo highlight', 'l05', [0, 60, 150]),
    ('pair cards deal', 'l06', [0, 50, 140]),
    ('before-after swipe', 'l07', [0, 40, 120]),
    ('stage reveal', 'l08', [0, 90, 200]),
    ('checklist', 'l09', [0, 30, 85]),
]
