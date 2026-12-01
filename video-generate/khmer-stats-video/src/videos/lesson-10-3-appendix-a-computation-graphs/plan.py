SRC = 'lesson-10-3-appendix-a-computation-graphs-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'what', 1, 'graph sketch'),
    ('l03', 'say', 'l03', 'setup', 2, 'value chips'),
    ('l04', 'say', 'l04', 'forward', 2, 'forward flow'),
    ('l05', 'say', 'l05', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l06', 'say', 'l06', 'answer', 3, 'loss node'),
    ('l07', 'say', 'l07', 'graph', 4, 'node highlight'),
    ('l08', 'say', 'l08', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 60, 140]),
    ('graph sketch', 'l02', [0, 60, 140]),
    ('value chips', 'l03', [0, 60, 140]),
    ('forward flow', 'l04', [0, 60, 140]),
    ('prediction', 'l05', [0, 60, 140]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('loss node', 'l06', [0, 60, 140]),
    ('node highlight', 'l07', [0, 60, 140]),
    ('checklist', 'l08', [0, 60, 140]),
]
