SRC = 'lesson-10-7-appendix-a-typical-training-loop-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'setup', 1, 'setup chips'),
    ('l03', 'say', 'l03', 'steps', 2, 'loop steps'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'answer', 3, 'accumulation demo'),
    ('l06', 'say', 'l06', 'modes', 4, 'train/eval switch'),
    ('l07', 'say', 'l07', 'log', 2, 'loss ticker'),
    ('l08', 'say', 'l08', 'accuracy', 1, 'accuracy gauge'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 60, 140]),
    ('setup chips', 'l02', [0, 60, 140]),
    ('loop steps', 'l03', [0, 60, 140]),
    ('prediction', 'l04', [0, 60, 140]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('accumulation demo', 'l05', [0, 60, 140]),
    ('train/eval switch', 'l06', [0, 60, 140]),
    ('loss ticker', 'l07', [0, 60, 140]),
    ('accuracy gauge', 'l08', [0, 60, 140]),
    ('checklist', 'l09', [0, 60, 140]),
]
