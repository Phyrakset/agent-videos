import fs from 'node:fs';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
const root=process.cwd(),out='out/presenter';
const m=JSON.parse(fs.readFileSync('src/presenter/demo.json','utf8'));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
for(const [p,h] of Object.entries(JSON.parse(fs.readFileSync(out+'/preserved-assets.json','utf8'))))if(hash(p)!==h)throw Error('Existing file changed: '+p);
for(const s of m.segments)if(hash('public/'+s.audio)!==s.audioHash)throw Error('Audio changed: regenerate measured timing');
if(m.avatar.poseSheet && hash('public/'+m.avatar.poseSheet)!==m.avatar.poseSheetHash)throw Error('Presenter pose sheet changed: inspect and update its manifest');
for(const c of m.avatar.clips){const s=m.segments.find(s=>s.id===c.id);if(!s||c.audioHash!==s.audioHash||c.identityHash!==hash('public/'+m.avatar.identity))throw Error('Stale avatar cache: '+c.id);}
const run=(cmd,args)=>{const r=spawnSync(cmd,args,{stdio:'inherit'});if(r.status!==0)process.exit(r.status??1);};
const browser=process.env.REMOTION_BROWSER_EXECUTABLE??'C:/Program Files/Google/Chrome/Application/chrome.exe';
const common=['src/index.ts','AnimatedPresenterDemo'];
if(process.argv[2]==='stills'){
  for(const e of m.events)run(process.execPath,['node_modules/@remotion/cli/remotion-cli.js','still',...common,`${out}/${e.id}.png`,'--frame='+Math.min(e.endFrame-1,e.startFrame+30),'--browser-executable='+browser]);
}else{
  run(process.execPath,['node_modules/@remotion/cli/remotion-cli.js','render',...common,out+'/demo-video.mp4','--codec=h264','--pixel-format=yuv420p','--concurrency=2','--audio-codec=pcm-16','--separate-audio-to='+out+'/demo-mix.wav','--browser-executable='+browser]);
  const ff='node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
  const final=out+'/animated-presenter-demo-preview.mp4';
  run(ff,['-hide_banner','-loglevel','error','-y','-i',out+'/demo-video.mp4','-i',out+'/demo-mix.wav','-map','0:v:0','-map','1:a:0','-vf','scale=in_range=auto:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','fast','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart',final]);
  console.log(`Preview ready: ${root}/${final}; avatar mode: ${m.avatar.mode}`);
}
