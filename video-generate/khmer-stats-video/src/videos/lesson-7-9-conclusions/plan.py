SRC = 'lesson-7-9-conclusions-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'cycle', 1, 'journey path'),
    ('l03', 'say', 'l03', 'chapter', 2, 'chapter 7 strip'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l05', 'say', 'l05', 'answer', 3, 'optional step branch'),
    ('l06', 'say', 'l06', 'uptodate', 4, 'source cards'),
    ('l07', 'say', 'l07', 'final', 1, 'tools reveal'),
    ('l08', 'say', 'l08', 'recap', 5, 'checklist + celebration'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 35, 85]),
    ('journey path', 'l02', [0, 90, 200]),
    ('chapter strip', 'l03', [0, 80, 180]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('branch', 'l05', [0, 60, 160]),
    ('source cards', 'l06', [0, 60, 150]),
    ('tools reveal', 'l07', [0, 80, 180]),
    ('celebration', 'l08', [0, 40, 100]),
]
