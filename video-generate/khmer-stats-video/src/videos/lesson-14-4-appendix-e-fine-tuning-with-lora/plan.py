SRC = 'lesson-14-4-appendix-e-fine-tuning-with-lora-voiced'
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'headline'),
    ('l02', 'say', 'l02', 'layer', 1, 'LoRALayer code'),
    ('l03', 'say', 'l03', 'hyper', 4, 'rank and alpha dials'),
    ('l04', 'say', 'l04', 'wrap', 2, 'parallel paths'),
    ('l05', 'say', 'l05', 'freeze', 3, 'lock icons'),
    ('l06', 'say', 'l06', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection'),
    ('l07', 'say', 'l07', 'answer', 3, 'shrink bars'),
    ('l08', 'say', 'l08', 'train', 2, 'loss drop'),
    ('l09', 'say', 'l09', 'result', 1, 'accuracy bars'),
    ('l10', 'say', 'l10', 'recap', 5, 'checklist'),
]
EFFECT_CHECKS = [
    ('headline', 'l01', [0, 60, 140]),
    ('LoRALayer code', 'l02', [0, 60, 140]),
    ('rank and alpha dials', 'l03', [0, 60, 140]),
    ('parallel paths', 'l04', [0, 60, 140]),
    ('lock icons', 'l05', [0, 60, 140]),
    ('prediction', 'l06', [0, 60, 140]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('shrink bars', 'l07', [0, 60, 140]),
    ('loss drop', 'l08', [0, 60, 140]),
    ('accuracy bars', 'l09', [0, 60, 140]),
    ('checklist', 'l10', [0, 60, 140]),
]
