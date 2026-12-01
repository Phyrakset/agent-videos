from pathlib import Path
import json,math,subprocess
p=Path('src/short03voiced/Video.tsx');s=p.read_text(encoding='utf8').replace('{titles[id][0]}',"{id==='cases'&&segment>=25?'Data Science ជាអ្វី?':titles[id][0]}").replace('{titles[id][1]}',"{id==='cases'&&segment>=25?'From question to action':titles[id][1]}");p.write_text(s,encoding='utf8')
m=json.loads(Path('src/short03voiced/narration.json').read_text(encoding='utf8'));cursor=0;starts={}
for x in m['segments']:starts[x['id']]=cursor;cursor+=math.ceil(x['durationSeconds']*30)
plan={'syncStart':starts['s14'],'syncEnd':starts['s14']+119,'endingFrame':starts['s25']+90,'totalFrames':cursor+45,'partCut':starts['s12']};Path('out/short03voiced/render-plan.json').write_text(json.dumps(plan,indent=2))
args=['node','node_modules/@remotion/cli/remotion-cli.js','still','src/index.ts','DataScienceShort03Narrated','out/short03voiced/ending.png',f"--frame={plan['endingFrame']}",'--browser-executable=C:/Program Files/Google/Chrome/Application/chrome.exe']
subprocess.run(args,check=True)
args=['node','node_modules/@remotion/cli/remotion-cli.js','render','src/index.ts','DataScienceShort03Narrated','out/short03voiced/sync-check.mp4',f"--frames={plan['syncStart']}-{plan['syncEnd']}",'--concurrency=2','--browser-executable=C:/Program Files/Google/Chrome/Application/chrome.exe']
subprocess.run(args,check=True)
