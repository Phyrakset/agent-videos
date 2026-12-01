SRC = 'lesson-10-8-appendix-a-saving-and-loading-models-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'save', 2, 'state dict file'),
    ('l03', 'say', 'l03', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l04', 'say', 'l04', 'answer', 3, 'shape match'),
    ('l05', 'say', 'l05', 'safe', 4, 'weights_only shield'),
    ('l06', 'say', 'l06', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 60, 140]),
    ('state dict file', 'l02', [0, 60, 140]),
    ('prediction', 'l03', [0, 60, 140]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('shape match', 'l04', [0, 60, 140]),
    ('weights_only shield', 'l05', [0, 60, 140]),
    ('checklist', 'l06', [0, 60, 140]),
]
