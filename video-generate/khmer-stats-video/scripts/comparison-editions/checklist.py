import json
s=json.load(open('build/status.json')); K='../../../khmer-stats-video/out'
rows=[]
for k,v in s.items():
    has=v['status'].startswith('DONE') or v['status'].startswith('NEEDS NARRATION')
    lab='final' if v['status'].startswith('DONE') else 'draft'
    new=f"[{lab}]({K}/{v['slug']}/{v['slug']}-final.mp4) · [preview]({K}/{v['slug']}/{v['slug']}-preview.mp4) · [SRT]({K}/{v['slug']}/{v['slug']}.srt) · [notes]({v['kd']}/{'DELIVERY-VOICED.md' if v['slug'].endswith('-voiced') else 'DELIVERY.md'})" if has else '—'
    orig=f"[original]({K}/{v['orig']}/{v['orig']}-final.mp4)" if v.get('orig') else 'none (new lesson)'
    rows.append(f"| {k} | {v['status']} | {orig} | {new} | {v['runtime']} | {v['note']} |")
nxt=next((('L'+c[2].strip()+' '+c[3].strip()) for c in (l.split('|') for l in open('build/LESSON-ORDER.md').read().split('\n')) if len(c)>11 and c[9].strip()=='TODO'),None)
voice=[k for k,v in s.items() if v['status'].startswith('NEEDS NARRATION')]
md=f"""# Lesson video checklist: comparison editions (1.1–2.7) and new full-section lessons (2.8 onward)

Batch started 2026-11-08 under VIDEO-METHOD.md. Lessons with an original get a comparison edition (`out/<slug>-comparison/`, originals untouched). Lessons without an original get a new full-section lesson (`out/<slug>/`). All are registered in `src/RootComparisonEditions.tsx` (entry `src/index-comparison-editions.ts`).

**Next lesson to build: {nxt or 'none'}.** To resume: read VIDEO-METHOD.md, then continue from that lesson in LESSON-ORDER.md. Tooling is in `khmer-stats-video/scripts/comparison-editions/` (`assemble_draft.py` and `deliver_draft.py` for lessons without clips); the kit is `src/videos/comparison-kit/Kit.tsx`.

**NEEDS NARRATION ({len(voice)}): {', '.join(voice) or 'none'}.** These are complete reading-card drafts. Each has a `narration-script.json` ready for the authorized VoxCPM2 voice. To finish one on the laptop: synthesize `public/audio/<slug>/chunks/<id>.wav`, switch the plan's `'line'` items to `'say'`, run `assemble_generic.py`, then render, mux and run the sync QA. Then mark it DONE.

Per-lesson gate: full-section coverage table · Khmer shaping · caption timing · mobile readability · presenter placement · effect start/peak/settled in encoded MP4 · audio sync (voice lessons only) · pronunciation listening (not available in cloud sessions, so recorded as not done).

| Lesson | Status | Original | Edition | Runtime | Notes |
|---|---|---|---|---|---|
""" + '\n'.join(rows) + "\n"
open('build/COMPARISON-EDITIONS-CHECKLIST.md','w').write(md); print('next',nxt,'voice',voice)
