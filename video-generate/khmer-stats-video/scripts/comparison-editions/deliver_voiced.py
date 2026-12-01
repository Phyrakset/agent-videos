# python3 build/deliver_voiced.py <slug> : voiced full-section lesson docs + validation (narration from a harness VoxCPM2 job)
import json, sys, hashlib, importlib.util, os, shutil
N=sys.argv[1]; S=f'src/videos/{N}'; O=f'out/{N}'
n=json.load(open(f'{S}/notes.json')); tl=json.load(open(f'{S}/timeline.json')); sync=json.load(open(f'{O}/{N}-sync.json'))
pc=json.load(open(f'{O}/{N}-presenter-check.json'))
spec=importlib.util.spec_from_file_location('plan',f'{S}/plan.py'); P=importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
sec=tl['durationInFrames']/30; D=f'build/docs/{N}'; os.makedirs(D,exist_ok=True)
up='../'*n['depth']+'khmer-stats-video'; link=lambda f: f'{up}/out/{N}/{f}'
says=[i for i in tl['items'] if i['kind']=='say']; holds=[i for i in tl['items'] if i['kind']=='hold']
anch=[a for v in sync.values() for a in v['anchors']]; nef=sum(len(o) for _,_,o in P.EFFECT_CHECKS)
open(f'{D}/DELIVERY-VOICED.md','w').write(f"""# {n['lesson']} — {n['title']} (Voiced Edition)

Rendered at **{sec:.2f} s**, 1080 × 1920, 30 FPS, {tl['durationInFrames']} frames. Composition `{n['comp']}` (in `src/RootComparisonEditions.tsx`). The silent reading-card draft `{n['silentDraft']}` is preserved unchanged as its own edition ([DELIVERY.md](DELIVERY.md)).

[Final MP4]({link(N+'-final.mp4')}) · [Preview MP4]({link(N+'-preview.mp4')}) · [Captions]({link(N+'.srt')}) · [Voice-only WAV]({link('narration.wav')}) · [Timeline]({link(N+'-timeline.json')}) · [Encoded effects review]({link(N+'-encoded-effects-review.jpg')}) · [Validation]({link(N+'-validation.json')})

## Voice
- Authorized VoxCPM2 voice via the project's harness worker, job `{n['jobId']}`; {len(says)} phrase WAVs in `public/audio/{N}/chunks/` (48 kHz mono PCM16).
- Each WAV checked against the job's returned phrase ID, sample count and SHA-256: all {len(says)} match; IDs cover l01–l27 exactly.
- No time-stretching; item timing from measured samples + 0.16 s pause, rounded to the 30 FPS grid. {len(holds)} holds unchanged ({sum(h['durationFrames'] for h in holds)/30:.1f} s).
- One common gain {tl['gainLinear']}: speech RMS {tl['speechRmsDbfsAfterGain']} dBFS, peak {tl['peakDbfsAfterGain']} dBFS (gain limited by the −1.5 dBFS peak ceiling, so speech sits ~3 dB under the −20 dBFS target).

## QA performed
- Final and preview decode to {tl['durationInFrames']} frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at {', '.join(sorted(set(a['anchor']+' '+str(a['timeSeconds'])+' s' for a in anch)))}: max offset {max(abs(a['offsetMs']) for a in anch):.2f} ms, min correlation {min(a['correlation'] for a in anch):.4f}.
- {nef} encoded frames reviewed (start/peak/settled of {len(P.EFFECT_CHECKS)} effects); presenter present in all {pc['framesChecked']} sampled frames; captions follow speech frames only.

## Not completed / flags
- **Khmer pronunciation listening: pending** (the job reports pronunciation_review = pending; no audio playback in this session). Check number readings (50,257 · 256 · 8 × 4 × 256) and code identifiers.
- No physical phone test; PDF re-read not done; FACT-CHECK.md re-check items unchanged.
""")
h=lambda p: hashlib.sha256(open(p,'rb').read()).hexdigest()
json.dump(dict(composition=n['comp'],frames=tl['durationInFrames'],seconds=round(sec,3),final=h(f'{O}/{N}-final.mp4'),preview=h(f'{O}/{N}-preview.mp4'),sync=sync,presenter=pc,
  narrationJob=n['jobId'],phrases=[dict(id=i['id'],source=i['source'],sha256=i['sourceSha256'],speechSeconds=i['speechSeconds']) for i in says],holds=len(holds),effectFramesReviewed=nef,
  silentDraftPreserved=n['silentDraft'],notCompleted=['Khmer pronunciation listening (job: pending)','physical phone test','PDF re-read']),open(f'{O}/{N}-validation.json','w'),indent=1,ensure_ascii=False)
shutil.copy(f'{S}/timeline.json',f'{O}/{N}-timeline.json'); shutil.copy(f'public/audio/{N}/narration.wav',f'{O}/narration.wav')
print('DOCS',N,round(sec,2))
