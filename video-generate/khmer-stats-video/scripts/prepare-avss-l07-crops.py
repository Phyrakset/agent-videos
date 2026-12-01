"""Lesson 2.3: crop train.py, the liquid-audio README fine-tuning section and the community matbee card."""
from pathlib import Path
from PIL import Image
D = Path('public/images/lesson-2-3-audio-model-fine-tuning')
CROPS = {
    'train-args.png': ('train-py.png', (560, 1060, 2120, 1530)),            # argparse defaults: ctx 256, batch 64, 5000 steps, warmup 250, lr 1e-4
    'train-call.png': ('train-py.png', (560, 1940, 2120, 2490)),            # Trainer(...) call
    'repo-finetune.png': ('liquid-audio-repo.png', (54, 12245, 1458, 12650)),  # Finetuning: ChatMessage, segments
    'repo-commands.png': ('liquid-audio-repo.png', (54, 13417, 1458, 14119)),  # preprocess_jenny_tts.py, train.py
    'matbee-training.png': ('matbee-card.png', (86, 8847, 1300, 9776)),     # base, data, hardware, trainer, hyperparams, wall clock
    'matbee-eval.png': ('matbee-card.png', (86, 4363, 1330, 5530)),         # eval table, overall ~97 %
    'matbee-limits.png': ('matbee-card.png', (86, 11007, 1300, 11504)),     # synthetic audio, real speech untested, English only
}
for out, (src, box) in CROPS.items():
    c = Image.open(D / src).crop(box); c.save(D / out); print(out, c.size)
# matbee training: stitch only the Data, Hardware and Hyperparams + Wall clock lines (readable strip)
m = Image.open(D / 'matbee-training.png')
parts = [m.crop((0, 172, 1214, 412)), m.crop((0, 422, 1214, 525)), m.crop((0, 700, 1214, 929))]
strip = Image.new('RGB', (1214, sum(p.height for p in parts)), 'white'); y = 0
for p in parts:
    strip.paste(p, (0, y)); y += p.height
strip.save(D / 'matbee-training-lines.png'); print('matbee-training-lines.png', strip.size)
