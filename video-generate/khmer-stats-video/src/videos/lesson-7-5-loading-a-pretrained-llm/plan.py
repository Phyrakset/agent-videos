SRC = 'lesson-7-5-loading-a-pretrained-llm-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'reuse', 1, 'pipeline steps'),
    ('l03', 'say', 'l03', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l04', 'say', 'l04', 'answer', 3, 'model size bars'),
    ('h03', 'hold', 5.0, 'download', 1, 'download budget card'),
    ('l05', 'say', 'l05', 'config', 4, 'config diff highlight'),
    ('l06', 'say', 'l06', 'test', 2, 'prompt + generation settings'),
    ('l07', 'say', 'l07', 'isolate', 1, 'string slice'),
    ('l08', 'say', 'l08', 'result', 4, 'echo highlight'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('pipeline steps', 'l02', [0, 70, 160]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('model size bars', 'l04', [0, 40, 110]),
    ('config diff', 'l05', [0, 120, 260]),
    ('generation settings', 'l06', [0, 80, 180]),
    ('string slice', 'l07', [0, 70, 160]),
    ('echo highlight', 'l08', [0, 60, 150]),
    ('checklist', 'l09', [0, 30, 85]),
]
