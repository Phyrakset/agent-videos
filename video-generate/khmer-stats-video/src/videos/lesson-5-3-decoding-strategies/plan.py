SRC = 'lesson-5-3-decoding-strategies-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'greedy', 2, 'choice spotlight'),
    ('l03', 'say', 'l03', 'sample', 1, 'weighted sampling'),
    ('l04', 'say', 'l04', 'base', 2, 'bar reveal'),
    ('l05', 'say', 'l05', 'cool', 3, 'temperature comparison'),
    ('l06', 'say', 'l06', 'warm', 2, 'temperature comparison'),
    ('l07', 'say', 'l07', 'quiz', 0, 'predict'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l08', 'say', 'l08', 'answer', 3, 'mask reveal'),
    ('l09', 'say', 'l09', 'renorm', 2, 'renormalize'),
    ('l10', 'say', 'l10', 'loop', 3, 'step reveal'),
    ('l11', 'say', 'l11', 'stop', 4, 'loop recap'),
    ('h03', 'hold', 4.4, 'stop', 4, 'read generation details'),
    ('l12', 'say', 'l12', 'recap', 5, 'checklist'),
]

EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 80]),
    ('cold distribution', 'l05', [0, 45, 90]),
    ('warm distribution', 'l06', [0, 45, 90]),
    ('countdown', 'h01', [0, 50, 99]),
    ('simulated choice', 'h02', [0, 22, 40]),
    ('renormalized distribution', 'l09', [0, 45, 90]),
    ('recap checklist', 'l12', [0, 30, 85]),
]
