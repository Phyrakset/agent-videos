from pathlib import Path
import json,hashlib,itertools
r=Path(__file__).resolve().parents[1];o=r/'out/p-values-simple-coins'
files=['public/presenter/presenter-poses-v2.png','public/images/my-profile.jpg','private/voice/profile.json','private/voice/reference/my-voice-reference-16k-normalized.wav','out/hypothesis-testing-p-values/hypothesis-testing-p-values-full-final.mp4']
if not (o/'preserved-files.json').exists():(o/'preserved-files.json').write_text(json.dumps({f:hashlib.sha256((r/f).read_bytes()).hexdigest() for f in files},indent=2))
t=(r/'scripts/hypothesis-testing-p-values-verify.py').read_text(encoding='utf8').replace("ID='hypothesis-testing-p-values'","ID='p-values-simple-coins'")
t=t.replace("parts=json.loads((out/'parts.json').read_text(encoding='utf8'))","parts=[dict(slug=ID+'-part-'+str(p['n']),startFrame=p['start'],endFrame=p['start']+p['frames'],durationInFrames=p['frames']) for p in json.loads((out/'parts.json').read_text(encoding='utf8'))]")
t=t.replace("ID+'-full-preview.mp4'","ID+'-preview.mp4'")
(r/'scripts/simple-pvalues-verify.py').write_text(t,encoding='utf8')
sequences=list(itertools.product([0,1],repeat=5));assert len(sequences)==32;assert sum(sum(s) in (0,5) for s in sequences)==2
effects=[{'id':'studio-reveal','implementation':'Scene fade + restrained diagram zoom','purpose':'orient viewer at new idea'},{'id':'paper-cutout','implementation':'saved transparent presenter poses','purpose':'contextual question/explanation'},{'id':'checklist-pop','implementation':'measured phrase highlights and horizontal reveal','purpose':'track reasoning steps'},{'id':'coin-flip','implementation':'deterministic spring rotation and stagger','purpose':'show the five observed tosses'},{'id':'focus-highlight','implementation':'two extreme outcome cells highlighted','purpose':'make numerator of p-value count visible'},{'id':'chat-takeover-inspired-quiz','implementation':'two answer cards; correct answer only after second measured phrase','purpose':'retrieval practice'}]
(o/'effects-plan.json').write_text(json.dumps(effects,indent=2))
print('Prepared QA and independent enumeration')
