# python3 build/deliver.py <slug> : writes DELIVERY.md, FACT-CHECK.md, SCENE-PLAN.md (+narration table) and validation.json from notes.json
import json, sys, hashlib, importlib.util, os
N=sys.argv[1]; S=f'src/videos/{N}'; O=f'out/{N}'
n=json.load(open(f'{S}/notes.json')); tl=json.load(open(f'{S}/timeline.json')); sync=json.load(open(f'{O}/{N}-sync.json'))
spec=importlib.util.spec_from_file_location('plan',f'{S}/plan.py'); P=importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
sec=tl['durationInFrames']/30; os.makedirs(f'build/docs/{N}',exist_ok=True); D=f'build/docs/{N}'
up='../'*n['depth']+'khmer-stats-video'
link=lambda f: f'{up}/out/{N}/{f}'
says=[i for i in tl['items'] if i['kind']=='say']; holds=[i for i in tl['items'] if i['kind']=='hold']
anch=[a for v in sync.values() for a in v['anchors']]
delivery=f"""# {n['lesson']} — {n['title']} (Comparison Edition)

Rendered at **{sec:.2f} s**, 1080 × 1920, 30 FPS, {tl['durationInFrames']} frames. Composition `{n['comp']}` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4]({link(N+'-final.mp4')}) · [Preview MP4]({link(N+'-preview.mp4')}) · [Captions]({link(N+'.srt')}) · [Voice-only WAV]({link('narration.wav')}) · [Timeline]({link(N+'-timeline.json')}) · [Encoded effects review]({link(N+'-encoded-effects-review.jpg')}) · [Validation]({link(N+'-validation.json')})

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [{n['original']['slug']}]({up}/out/{n['original']['slug']}/{n['original']['slug']}-final.mp4) ({n['original']['runtime']}).

## What improved
""" + ''.join(f"- {x}\n" for x in n['improved']) + f"""
## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences {len(says)} authorized-voice phrase files from this lesson's own original edition (`public/audio/{P.SRC}/chunks/`, SHA-256 in the timeline), no time-stretching, plus {len(holds)} tracked silent holds ({sum(h['durationFrames'] for h in holds)/30:.1f} s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
""" + ''.join(f"- {x}\n" for x in n['onScreenOnly']) + f"""
## QA performed
- Final and preview decode to {tl['durationInFrames']} frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at {', '.join(sorted(set(a['anchor']+' '+str(a['timeSeconds'])+' s' for a in anch)))}: max offset {max(abs(a['offsetMs']) for a in anch):.2f} ms, min correlation {min(a['correlation'] for a in anch):.4f}.
- Preview stills reviewed before render; {sum(len(o) for _,_,o in P.EFFECT_CHECKS)} encoded frames reviewed (start, peak, settled of {len(P.EFFECT_CHECKS)} effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: """ + '; '.join(n.get('fixes',['none needed'])) + """.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
""" + ''.join(f"- {x}\n" for x in n.get('unverified',[]))
open(f'{D}/DELIVERY.md','w').write(delivery)
fc=f"# Fact-check and coverage — {n['lesson']} comparison edition\n\nSource: Raschka, *Build a Large Language Model (From Scratch)*, {n['section']} (print {n['pages']}). Basis: the original edition's fact-check (made from a web transcription and Manning's guide), the author's official repository `rasbt/LLMs-from-scratch` where noted, and recollection of the section (marked **re-check**).\n\n| Point | Where | Source cue | Basis | Status |\n|---|---|---|---|---|\n"+''.join(f"| {a} | {b} | {c} | {d} | {e} |\n" for a,b,c,d,e in n['factRows'])
open(f'{D}/FACT-CHECK.md','w').write(fc)
rows=''.join(f"| {i['id']} | {i['scene']} | {i['startFrame']/30:.2f} | {i['durationFrames']/30:.2f} | {i['text'] or '*(hold)*'} | {i['effect']} |\n" for i in tl['items'])
sp=f"# Scene and effects plan — {n['lesson']} comparison edition\n\n**Visual identity:** {n['identity']}\n\n**Central demonstration / interaction:** {n['interaction']}\n\n**Catalog effects used:** {', '.join(n['effects'])}\n\n**Versus the original:** {n['versus']}\n\n## Measured items\n\n| id | scene | start s | dur s | narration | effect cue |\n|---|---|---|---|---|---|\n{rows}"
open(f'{D}/SCENE-PLAN.md','w').write(sp)
h=lambda p: hashlib.sha256(open(p,'rb').read()).hexdigest()
json.dump(dict(composition=n['comp'],frames=tl['durationInFrames'],seconds=round(sec,3),final=h(f'{O}/{N}-final.mp4'),preview=h(f'{O}/{N}-preview.mp4'),sync=sync,
  phrases=len(says),holds=len(holds),effectFramesReviewed=sum(len(o) for _,_,o in P.EFFECT_CHECKS),onScreenOnly=n['onScreenOnly'],
  notCompleted=['Khmer pronunciation listening','physical phone test','PDF re-read']+n.get('unverified',[])),open(f'{O}/{N}-validation.json','w'),indent=1,ensure_ascii=False)
import shutil; shutil.copy(f'{S}/timeline.json',f'{O}/{N}-timeline.json'); shutil.copy(f'public/audio/{N}/narration.wav',f'{O}/narration.wav')
print('DOCS',N,round(sec,2))
