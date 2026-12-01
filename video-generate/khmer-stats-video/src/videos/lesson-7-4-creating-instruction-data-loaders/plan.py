SRC = 'lesson-7-4-creating-instruction-data-loaders-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'device', 1, 'conveyor to device'),
    ('l10', 'say', 'l10', 'device', 2, 'device options'),
    ('l03', 'say', 'l03', 'partial', 2, 'pre-filled argument highlight'),
    ('l04', 'say', 'l04', 'loaders', 4, 'loader cards'),
    ('l05', 'say', 'l05', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l06', 'say', 'l06', 'answer', 3, 'batch grid + dropped remainder'),
    ('l07', 'say', 'l07', 'shapes', 2, 'shape bars'),
    ('l08', 'say', 'l08', 'check', 1, 'tail token compare'),
    ('h03', 'hold', 5.0, 'source', 2, 'source reading'),
    ('l09', 'say', 'l09', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('conveyor', 'l02', [0, 80, 180]),
    ('pre-filled argument', 'l03', [0, 70, 160]),
    ('loader cards', 'l04', [0, 80, 200]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('batch grid', 'l06', [0, 80, 200]),
    ('shape bars', 'l07', [0, 80, 180]),
    ('tail compare', 'l08', [0, 60, 150]),
    ('checklist', 'l09', [0, 30, 85]),
]
