SRC = 'lesson-14-3-appendix-e-initializing-the-model-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'check', 1, 'text check'),
    ('r01', 'hold', 8, 'listingE4', 1, 'media reveal'),
    ('l03', 'say', 'l03', 'head', 2, 'head swap'),
    ('r02', 'hold', 7, 'listingE5', 1, 'media reveal'),
    ('r03', 'hold', 7, 'pytorchLinear', 1, 'media reveal'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'answer', 3, 'coin-flip gauge'),
    ('l06', 'say', 'l06', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 40, 100]),
    ('text check', 'l02', [0, 40, 100]),
    ('media reveal', 'r01', [0, 40, 100]),
    ('head swap', 'l03', [0, 40, 100]),
    ('media reveal', 'r02', [0, 40, 100]),
    ('media reveal', 'r03', [0, 40, 100]),
    ('prediction', 'l04', [0, 40, 100]),
    ('think', 'h01', [0, 40, 100]),
    ('simulated selection', 'h02', [0, 24, 40]),
    ('coin-flip gauge', 'l05', [0, 40, 100]),
    ('checklist', 'l06', [0, 40, 100]),
]
