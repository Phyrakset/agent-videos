"""Lesson 1.2 (AI Voice and Smart Slides): crop the official-page captures to their teaching region.
Originals are kept; crops are recorded in provenance.json with the crop box (original pixels)."""
import json
from pathlib import Path
from PIL import Image

d = Path('public/images/lesson-1-2-audio-tokens-codec')
crops = {  # name: (source, box, part, purpose)
    'mimi-diagram.png': ('mimi-card.png', (99, 616, 1045, 1282), 'split-rvq',
                         'Official Mimi card: WavLM distillation + split RVQ diagram, 12.5 Hz, 1.1 kbps'),
    'moshi-abstract.png': ('moshi-paper.png', (33, 110, 1650, 1012), 'codec',
                           'Moshi paper page: speech as tokens from the residual quantizer of a neural audio codec'),
    'moshi-repo-top.png': ('moshi-repo.png', (44, 176, 2145, 1100), 'streaming',
                           'Official Moshi repo: Mimi, a streaming neural audio codec'),
}
prov = json.loads((d / 'provenance.json').read_text(encoding='utf-8'))
by = {Path(p['file']).name: p for p in prov}
for name, (src, box, part, purpose) in crops.items():
    Image.open(d / src).crop(box).save(d / name)
    base = dict(by[src])
    base.update(file=f'images/lesson-1-2-audio-tokens-codec/{name}', croppedFrom=src, cropBox=list(box), part=part, purpose=purpose)
    prov = [p for p in prov if Path(p['file']).name != name] + [base]
# part ids must match image-plan.json parts (first item id + scene)
PART = {'sampling.png': 'l03-waveform', 'moshi-abstract.png': 'l07-codec', 'mimi-diagram.png': 'l12-semantic', 'moshi-repo-top.png': 'l14-streaming'}
for p in prov:
    if Path(p['file']).name in PART:
        p['part'] = PART[Path(p['file']).name]
prov = [p for p in prov if Path(p['file']).name != 'sampling-hi.png']   # Commons serves Pcm.svg at 500 px only; duplicate archived
arch = Path('_archive/2026-11-24-lesson-1-2-unused-images'); arch.mkdir(parents=True, exist_ok=True)
if (d / 'sampling-hi.png').exists():
    (d / 'sampling-hi.png').replace(arch / 'sampling-hi.png')
(d / 'provenance.json').write_text(json.dumps(prov, indent=1, ensure_ascii=False), encoding='utf-8')
print('ok')
