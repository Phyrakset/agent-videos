SRC = 'lesson-7-7-extracting-and-saving-responses-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'generate', 1, 'generation loop'),
    ('l03', 'say', 'l03', 'samples', 2, 'answer pairs + ticks'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'answer', 4, 'partial-credit meter'),
    ('l06', 'say', 'l06', 'approaches', 1, 'three method cards'),
    ('l07', 'say', 'l07', 'approaches', 3, 'chosen method focus'),
    ('l08', 'say', 'l08', 'save', 2, 'json key insert'),
    ('l09', 'say', 'l09', 'model', 1, 'checkpoint file drop'),
    ('l10', 'say', 'l10', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('generation loop', 'l02', [0, 60, 140]),
    ('answer pairs', 'l03', [0, 120, 300]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('partial-credit meter', 'l05', [0, 70, 170]),
    ('method cards', 'l06', [0, 120, 280]),
    ('chosen method', 'l07', [0, 40, 120]),
    ('json key insert', 'l08', [0, 80, 180]),
    ('checkpoint', 'l09', [0, 50, 130]),
    ('checklist', 'l10', [0, 30, 85]),
]
