SRC = 'lesson-7-8-evaluating-the-fine-tuned-llm-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'judge', 1, 'judge model reveal'),
    ('l03', 'say', 'l03', 'ollama', 4, 'stack + RAM chips'),
    ('l04', 'say', 'l04', 'api', 2, 'request payload highlight'),
    ('l05', 'say', 'l05', 'prompt', 2, 'prompt fill + score stamp'),
    ('l06', 'say', 'l06', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l07', 'say', 'l07', 'answer', 3, 'score dial'),
    ('l08', 'say', 'l08', 'average', 1, 'counter + average'),
    ('l09', 'say', 'l09', 'compare', 4, 'reference bars'),
    ('l10', 'say', 'l10', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('judge reveal', 'l02', [0, 60, 150]),
    ('stack + RAM', 'l03', [0, 120, 300]),
    ('payload highlight', 'l04', [0, 60, 150]),
    ('score stamp', 'l05', [0, 120, 260]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('score dial', 'l07', [0, 50, 140]),
    ('average counter', 'l08', [0, 100, 230]),
    ('reference bars', 'l09', [0, 120, 300]),
    ('checklist', 'l10', [0, 30, 85]),
]
