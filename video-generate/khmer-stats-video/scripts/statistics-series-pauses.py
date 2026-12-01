"""Apply teaching pauses after raw synthesis completes; keeps speech samples unchanged."""
import json,subprocess,sys
from pathlib import Path
p=Path('src/videos/statistics-complete-series/narration.json');m=json.loads(p.read_text(encoding='utf8'))
assert all(s.get('durationSeconds') for s in m['segments']),'Finish synthesis before adding pauses'
plan=json.loads(Path('out/statistics-complete-series/generation-plan.json').read_text(encoding='utf8'))
pauses={'s24-03':2.5}
for segment in [f's{i:02}' for i in range(2,25,2)]:
 jobs=[j for j in plan if j['segment']==segment];pauses[jobs[-1]['id']]=.8
m['pauseAfterPhraseSeconds']=pauses
p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
subprocess.run([sys.executable,'-X','utf8','scripts/video-narration.py','rebuild','--id','statistics-complete-series'],check=True)
print('Quiz thinking pause and clean chapter endings applied; no time stretching.')
