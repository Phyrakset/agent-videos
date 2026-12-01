SRC = 'lesson-10-1-appendix-a-what-is-pytorch-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'intro', 1, 'library card'),
    ('l03', 'say', 'l03', 'core', 2, 'three pillars'),
    ('l04', 'say', 'l04', 'core', 2, 'three pillars'),
    ('l05', 'say', 'l05', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l06', 'say', 'l06', 'answer', 3, 'pillar focus'),
    ('l07', 'say', 'l07', 'dl', 4, 'nested circles'),
    ('l08', 'say', 'l08', 'install', 2, 'terminal typing'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 60, 140]),
    ('library card', 'l02', [0, 60, 140]),
    ('three pillars', 'l03', [0, 60, 140]),
    ('three pillars', 'l04', [0, 60, 140]),
    ('prediction', 'l05', [0, 60, 140]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('pillar focus', 'l06', [0, 60, 140]),
    ('nested circles', 'l07', [0, 60, 140]),
    ('terminal typing', 'l08', [0, 60, 140]),
    ('checklist', 'l09', [0, 60, 140]),
]
