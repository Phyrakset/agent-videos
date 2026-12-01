SRC = 'lesson-14-2-appendix-e-preparing-the-dataset-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'reuse', 1, 'chapter 6 steps'),
    ('r01', 'hold', 8, 'listingE1', 1, 'media reveal'),
    ('l03', 'say', 'l03', 'length', 2, 'pad to 120'),
    ('r02', 'hold', 7, 'listingE2E3', 1, 'media reveal'),
    ('r03', 'hold', 7, 'pytorchDocs', 1, 'media reveal'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'answer', 3, 'batch grid'),
    ('l06', 'say', 'l06', 'counts', 1, 'batch counters'),
    ('l07', 'say', 'l07', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 40, 100]),
    ('chapter 6 steps', 'l02', [0, 40, 100]),
    ('media reveal', 'r01', [0, 40, 100]),
    ('pad to 120', 'l03', [0, 40, 100]),
    ('media reveal', 'r02', [0, 40, 100]),
    ('media reveal', 'r03', [0, 40, 100]),
    ('prediction', 'l04', [0, 40, 100]),
    ('think', 'h01', [0, 40, 100]),
    ('simulated selection', 'h02', [0, 40, 100]),
    ('batch grid', 'l05', [0, 40, 100]),
    ('batch counters', 'l06', [0, 40, 100]),
    ('checklist', 'l07', [0, 40, 100]),
]
