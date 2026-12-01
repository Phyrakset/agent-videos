from pathlib import Path
import json
r=Path(__file__).resolve().parents[1];o=r/'out/p-values-simple-coins';m=json.loads((r/'src/videos/p-values-simple-coins/narration.json').read_text(encoding='utf8'))
at=0;sc=[]
for s in m['segments']:
 frames=round(s['durationSeconds']*30);sc.append(dict(id=s['id'],start=at,frames=frames,cues=s['cues']));at+=frames
effects=[]
for s in sc:
 effects.append(dict(effectId='snap-zoom',cueRef=s['id']+'-01',startFrame=s['start'],durationInFrames=18,target='diagram panel',purpose='orient attention to the new teaching step',implementation='src/videos/p-values-simple-coins/Video.tsx Scene transform',status='implemented'))
 for j,c in enumerate(s['cues']):effects.append(dict(effectId='checklist-pop',cueRef=f"{s['id']}-{j+1:02}",startFrame=s['start']+round(c['start']*30),durationInFrames=12,target='reasoning checklist',purpose='track the current spoken step',implementation='src/videos/p-values-simple-coins/Video.tsx Scene checklist',status='implemented'))
effects.extend([dict(effectId='coin-flip',cueRef='s03-01',startFrame=sc[2]['start'],durationInFrames=100,target='five coins',purpose='make five observed heads visible',status='implemented'),dict(effectId='focus-highlight',cueRef='s05-03',startFrame=sc[4]['start'],target='HHHHH and TTTTT',purpose='show both extreme outcomes in the two-sided test',status='implemented'),dict(effectId='quiz-answer-reveal',cueRef='s08-02',startFrame=sc[7]['start']+round(sc[7]['cues'][1]['start']*30),target='answer B',purpose='reveal only after the measured question and thinking pause',status='implemented')])
(o/'effects-timeline.json').write_text(json.dumps(effects,ensure_ascii=False,indent=2),encoding='utf8')
(o/'visual-review.json').write_text(json.dumps(dict(measuredScenePreviewsReviewed=8,longCaptionsFullSizeReviewed=['s06','s08'],khmerShaping=True,presenterDirectBackground=True,noPresenterShadowOrCard=True,independentArithmetic=True,quizAnswerNotRevealedDuringQuestion=True,voiceProfileApproved=True,newSpeechIndividuallyHumanPronunciationReviewed=False,reviewScope='Source/type checks and all eight measured scene previews; final encoded QA is in validation.json when complete.',effectsGuide='Selected relevant effects; not a claim that all 20 reference effects are implemented.'),indent=2),encoding='utf8')
(o/'REPRODUCE.md').write_text('''# P-Value យល់ងាយ — simpler coin lesson

Source: src/videos/p-values-simple-coins. Composition: PValuesSimpleCoins.

The prior medical-example edition remains unchanged. This version deliberately focuses on one fair-coin example, hypotheses, a visible exact p-value count, interpretation and a quiz. Type I/II errors are deferred to a separate lesson.

Voice and presenter use the saved authorized local profile/assets. Speech pace is unchanged; measured phrase WAV durations set timing. Previous voice sample approval is not individual review of all new pronunciation.

From the project directory:

1. Reuse cached narration: `.voice-venv/Scripts/python.exe -X utf8 scripts/video-narration.py rebuild --id p-values-simple-coins`
2. `npm run typecheck`
3. `node scripts/simple-pvalues.mjs stills` and inspect captions/poses/effect states.
4. `node scripts/simple-pvalues.mjs final`
5. `.voice-venv/Scripts/python.exe -X utf8 scripts/simple-pvalues-verify.py`

To replace pronunciation, replace its matching 48-kHz mono PCM16 chunk under public/audio/p-values-simple-coins/chunks, then rebuild, remeasure, inspect and rerender. Never stretch speech to old timing.

Rendering saves the audio mix as PCM and encodes AAC once. Each posting cut uses exact audio seek, 1-ms video preroll and an exact frame cap. Validate every new export.
''',encoding='utf8')
print('Saved effects timeline and actual preview-review scope')
