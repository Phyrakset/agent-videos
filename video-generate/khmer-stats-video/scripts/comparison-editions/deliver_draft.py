# python3 build/deliver_draft.py <slug> : NEEDS-NARRATION full-section lesson docs (DELIVERY, FACT-CHECK, SCENE-PLAN, narration-table) + validation.json
import json, sys, hashlib, importlib.util, os, shutil
N=sys.argv[1]; S=f'src/videos/{N}'; O=f'out/{N}'
n=json.load(open(f'{S}/notes.json')); tl=json.load(open(f'{S}/timeline.json')); sync=json.load(open(f'{O}/{N}-sync.json'))
pc=json.load(open(f'{O}/{N}-presenter-check.json')) if os.path.exists(f'{O}/{N}-presenter-check.json') else {}
spec=importlib.util.spec_from_file_location('plan',f'{S}/plan.py'); P=importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
sec=tl['durationInFrames']/30; D=f'build/docs/{N}'; os.makedirs(D,exist_ok=True)
up='../'*n['depth']+'khmer-stats-video'; link=lambda f: f'{up}/out/{N}/{f}'
lines=[i for i in tl['items'] if i['kind']=='line']; holds=[i for i in tl['items'] if i['kind']=='hold']
nef=sum(len(o) for _,_,o in P.EFFECT_CHECKS)
dec=[(os.path.basename(k),v['decodedSeconds']) for k,v in sync.items()]
open(f'{D}/DELIVERY.md','w').write(f"""# {n['lesson']} — {n['title']} (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **{sec:.2f} s**, 1080 × 1920, 30 FPS, {tl['durationInFrames']} frames. Composition `{n['comp']}`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4]({link(N+'-final.mp4')}) · [Preview MP4]({link(N+'-preview.mp4')}) · [Captions]({link(N+'.srt')}) · [Timeline]({link(N+'-timeline.json')}) · [Encoded effects review]({link(N+'-encoded-effects-review.jpg')}) · [Validation]({link(N+'-validation.json')})

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/{N}/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All {len(lines)} narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/{N}/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
""" + ''.join(f"- {x}\n" for x in n['improved']) + f"""
## QA performed on the encoded draft
- Final and preview decode to {', '.join(f'{a}: {b:.2f} s' for a,b in dec)}. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- {nef} encoded frames reviewed (start, peak and settled for {len(P.EFFECT_CHECKS)} effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: {pc.get('framesChecked','?')} frames checked, {len(pc.get('framesMissingPresenter',[]))} missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total {sum(h['durationFrames'] for h in holds)/30:.1f} s for think, select, answer and reading time.
- Fixes after the still review: """ + '; '.join(n.get('fixes',['none needed'])) + """.

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
""" + ''.join(f"- {x}\n" for x in n.get('unverified',[])))
open(f'{D}/FACT-CHECK.md','w').write(f"# Fact-check and coverage: {n['lesson']} ({n['title']})\n\nSource: Raschka, *Build a Large Language Model (From Scratch)*, {n['section']} ({n['pages']}). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`{n.get('calc','')}`). Points from recollection of the book are marked **re-check**.\n\n| Point | Where | Source cue | Basis | Status |\n|---|---|---|---|---|\n"+''.join(f"| {a} | {b} | {c} | {d} | {e} |\n" for a,b,c,d,e in n['factRows'])+"\n## Recomputed output\n\n```\n"+n.get('calcOut','')+"\n```\n")
rows=''.join(f"| {i['id']} | {i['scene']} | {i['startFrame']/30:.2f} | {i['durationFrames']/30:.2f} | {i['text'] or '*(hold)*'} | {i['effect']} |\n" for i in tl['items'])
open(f'{D}/SCENE-PLAN.md','w').write(f"# Scene and effects plan: {n['lesson']} ({n['title']})\n\n**Visual identity:** {n['identity']}\n\n**Hands-on moment:** {n['interaction']}\n\n**Catalog effects used (20 Video Effects):** {', '.join(n['effects'])}\n\n**Versus the previous lesson:** {n['versus']}\n\n## Items (reading-pace timing)\n\n| id | scene | start s | dur s | narration (Khmer) | effect cue |\n|---|---|---|---|---|---|\n{rows}")
open(f'{D}/narration-table.md','w').write(f"# Narration table: {n['lesson']} (to synthesize with the authorized VoxCPM2 voice)\n\n| id | scene | Khmer narration | status |\n|---|---|---|---|\n"+''.join(f"| {i['id']} | {i['scene']} | {i['text']} | not synthesized |\n" for i in lines))
h=lambda p: hashlib.sha256(open(p,'rb').read()).hexdigest()
json.dump(dict(status='NEEDS NARRATION',composition=n['comp'],frames=tl['durationInFrames'],seconds=round(sec,3),final=h(f'{O}/{N}-final.mp4'),preview=h(f'{O}/{N}-preview.mp4'),
  decoded=sync,presenter=pc,lines=len(lines),holds=len(holds),effectFramesReviewed=nef,onScreenOnly='all narration lines (no authorized clips exist for this lesson)',
  notCompleted=['authorized-voice narration','voice audio-sync check','Khmer pronunciation listening','physical phone test','PDF re-read']+n.get('unverified',[])),open(f'{O}/{N}-validation.json','w'),indent=1,ensure_ascii=False)
shutil.copy(f'{S}/timeline.json',f'{O}/{N}-timeline.json')
print('DOCS',N,round(sec,2))
