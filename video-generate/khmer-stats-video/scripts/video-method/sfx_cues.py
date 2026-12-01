"""Draft SFX cues from a VIDEO-METHOD timeline.json.

    python scripts/video-method/sfx_cues.py src/videos/<slug>/timeline.json [--bed bed-calm]

Writes src/videos/<slug>/sfx-cues.json. The mapping reads each item's catalog
`effect` name, its `scene`, its id and kind (think / select / answer holds), and
scene changes. It is a DRAFT: the agent must then move each cue to the exact
frame where the visual action lands in Video.tsx (cursor press, row pop, zoom
peak), confirm it on stills, and delete cues that do not serve the moment.

Rules baked in: at most one cue per 12 frames, the same sound at most once per
90 frames (ticks excepted), think holds get one tick per
second, selections get a click at ~70 % of the hold (where the cursor presses).
"""
import argparse, json, re, sys
from pathlib import Path

EFFECT_SFX = [   # (regex on effect/scene/id, sfx, offset frames or fraction of item)
    (r'studio-reveal|magazine', 'impact', 4),
    (r'headline', 'whoosh-short', 2),
    (r'snap-zoom|zoom-portal|zoom-through|dolly|digital-zoom', 'whoosh', 0),
    (r'checklist', 'pop', 10),
    (r'paper', 'paper', 4),
    (r'chat|phone', 'notification', 8),
    (r'b-roll|frame-escape', 'swipe', 0),
    (r'orbit', 'whoosh-short', 0),
    (r'liquid-glass|shimmer', 'shimmer', 6),
    (r'growth-curve|chart', 'swipe', 6),
    (r'typing|prompt|terminal|code', 'typing', 4),
    (r'screenshot|photo|image', 'shutter', 2),
]


for _s in (sys.stdout, sys.stderr):          # Khmer / accented names on the Windows console
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('timeline')
    ap.add_argument('--out', help='output path (default: sfx-cues.json beside the timeline)')
    ap.add_argument('--bed', default='bed-calm', choices=['bed-calm', 'bed-tech', 'music-bed'])
    a = ap.parse_args()
    tl_path = Path(a.timeline)
    tl = json.loads(tl_path.read_text(encoding='utf-8'))
    fps = tl.get('fps', 30)
    cues, prev_scene = [], None

    def add(frame, sfx, note, **kw):
        frame = int(round(frame))
        if any(abs(c['frame'] - frame) < 12 for c in cues):
            return
        if sfx != 'tick' and any(c['sfx'] == sfx and abs(c['frame'] - frame) < 90 for c in cues):
            return                                    # same sound within 3 s feels repetitive
        cues.append(dict(frame=frame, sfx=sfx, note=note, **kw))

    for it in tl['items']:
        s, d = it['startFrame'], it['durationFrames']
        tag = f"{it.get('effect', '')} {it.get('scene', '')} {it['id']}".lower()
        is_hold = it['kind'] == 'hold'
        if is_hold and re.search(r'think', tag):
            for k in range(int(d // fps)):
                add(s + k * fps + 3, 'tick', f"{it['id']} think countdown {k + 1}")
        elif is_hold and re.search(r'select|choose|cursor', tag):
            add(s + 0.7 * d, 'click', f"{it['id']} cursor press (align to TapCursor press frame)")
        elif re.search(r'answer|correct|(?<!studio-)reveal', tag):
            add(s + 2, 'chime-reveal', f"{it['id']} answer reveal")
        for rx, sfx, off in EFFECT_SFX:
            if re.search(rx, tag):
                kw = {'durationFrames': min(d, 72)} if sfx == 'typing' else {}
                add(s + off, sfx, f"{it['id']} {it.get('effect', '')}".strip(), **kw)
                break
        if prev_scene is not None and it.get('scene') != prev_scene:
            add(s, 'whoosh-short', f"{it['id']} scene change {prev_scene} -> {it.get('scene')}")
        prev_scene = it.get('scene')

    cues.sort(key=lambda c: c['frame'])
    out = Path(a.out) if a.out else tl_path.with_name('sfx-cues.json')
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(dict(timeline=tl_path.name, bed=a.bed, status='draft - align each cue to its visual action, then set status to aligned',
                                   cues=cues), ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'{len(cues)} cues -> {out}')
    for c in cues:
        print(f"  f{c['frame']:>5}  {c['sfx']:13s} {c['note']}")


if __name__ == '__main__':
    main()
