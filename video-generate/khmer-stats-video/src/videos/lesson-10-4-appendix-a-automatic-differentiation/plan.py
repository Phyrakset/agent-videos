SRC = 'lesson-10-4-appendix-a-automatic-differentiation-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'gradient', 1, 'slope arrow'),
    ('l03', 'say', 'l03', 'track', 2, 'requires_grad glow'),
    ('l04', 'say', 'l04', 'backward', 2, 'backward sweep'),
    ('l05', 'say', 'l05', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l06', 'say', 'l06', 'answer', 3, 'gradient values'),
    ('l07', 'say', 'l07', 'chain', 4, 'chain rule trace'),
    ('l08', 'say', 'l08', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 60, 140]),
    ('slope arrow', 'l02', [0, 60, 140]),
    ('requires_grad glow', 'l03', [0, 60, 140]),
    ('backward sweep', 'l04', [0, 60, 140]),
    ('prediction', 'l05', [0, 60, 140]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('gradient values', 'l06', [0, 60, 140]),
    ('chain rule trace', 'l07', [0, 60, 140]),
    ('checklist', 'l08', [0, 60, 140]),
]
