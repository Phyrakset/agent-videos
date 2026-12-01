# __LESSON__ · __TITLE__   (scaffolded by vp.py new-video on __DATE__ from source: __SOURCE__)
# Item = (id, kind, ref_or_seconds, scene, pose, effect)
#   kind 'say'  -> ref is a narration line id in narration-script.json (l01, l02 ...; the narration worker requires lNN ids)
#   kind 'hold' -> ref is silent seconds (think 3.2-3.6, select ~1.4, reading card 3-6)
#   pose: 0 curious, 1 explain, 2 point screen-right, 3 point screen-left, 4 thoughtful, 5 welcoming
#   effect: catalog effect name(s) from references/effects-catalog.json -> drives SFX + effects review
# Rewrite every line for the real lesson. Keep one teaching idea per scene. Cover the whole section.
SRC = '__SLUG__-voiced'          # the narration worker delivers WAVs to public/audio/<SRC>/chunks/
PLAN = [
    ('l01', 'say', 'l01', 'title', 0, 'studio-reveal + headline'),
    ('l02', 'say', 'l02', 'explain', 1, 'checklist-pop'),
    ('l03', 'say', 'l03', 'evidence', 2, 'b-roll-overlay'),
    ('l04', 'say', 'l04', 'quiz', 0, 'prediction'),
    ('h01', 'hold', 3.4, 'quiz', 4, 'think'),
    ('h02', 'hold', 1.4, 'quiz', 2, 'simulated selection + snap-zoom'),
    ('l05', 'say', 'l05', 'answer', 3, 'answer reveal'),
    ('l06', 'say', 'l06', 'recap', 5, 'checklist'),
]
# (effect label, item id, [frame offsets for start, peak, settled]) -> encoded effects review sheet
EFFECT_CHECKS = [
    ('title reveal', 'l01', [0, 35, 85]),
    ('explain steps', 'l02', [0, 60, 150]),
    ('evidence image', 'l03', [0, 40, 120]),
    ('countdown', 'h01', [0, 50, 99]),
    ('selection', 'h02', [0, 24, 40]),
    ('answer', 'l05', [0, 40, 120]),
    ('recap', 'l06', [0, 40, 120]),
]
