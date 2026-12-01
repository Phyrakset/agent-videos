import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill} from '@remotion/renderer';
const out='out/short03presenter',mode=process.argv[2]??'check';
const manifest=JSON.parse(fs.readFileSync('src/short03voiced/narration.json','utf8'));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
for(const [p,h] of Object.entries(JSON.parse(fs.readFileSync(out+'/preserved-files.json','utf8'))))if(sha(p)!==h)throw Error('Protected file changed: '+p);
if(sha('public/audio/short03presenter/narration.wav')!==sha('out/short03voiced/narration.wav'))throw Error('Master narration changed');
const timeline=[];let cursor=0;
for(const s of manifest.segments){if(sha('public/'+s.audio)!==s.audioHash)throw Error('Changed audio '+s.id);const frames=Math.ceil(s.durationSeconds*30);timeline.push({id:s.id,startFrame:cursor,durationInFrames:frames,cues:s.cues});cursor+=frames;}
fs.writeFileSync(out+'/timeline.json',JSON.stringify({composition:'DataScienceShort03Presenter',fps:30,durationInFrames:cursor+45,segments:timeline},null,2)+'\n');
const browser=process.env.REMOTION_BROWSER_EXECUTABLE??'C:/Program Files/Google/Chrome/Application/chrome.exe';
const run=(cmd,args)=>{const r=spawnSync(cmd,args,{stdio:'inherit'});if(r.status!==0)process.exit(r.status??1);};
if(mode==='stills'||mode==='details'){
  const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts')});
  const instance=await openBrowser('chrome',{browserExecutable:browser});
  try{
    const composition=await selectComposition({serveUrl,id:'DataScienceShort03Presenter',puppeteerInstance:instance});
    for(const s of timeline.filter(s=>mode==='stills'||['s14','s16','s23','s24','s25'].includes(s.id))){
      // Include the longest subtitle phrase in each segment, not only the opening.
      const longest=s.cues.reduce((a,c)=>c.text.length>a.text.length?c:a,s.cues[0]);
      const frame=Math.min(s.startFrame+s.durationInFrames-1,s.startFrame+Math.max(35,Math.round((longest.start+.3)*30)));
      await renderStill({serveUrl,composition,puppeteerInstance:instance,frame,output:`${out}/${s.id}.png`,imageFormat:'png'});
      console.log('Preview '+s.id+' frame '+frame);
    }
    for(const [id,fraction] of [['s14',.8],['s23',.9],['s24',.15]]){
      const s=timeline.find(s=>s.id===id);
      const frame=s.startFrame+Math.floor(s.durationInFrames*fraction);
      await renderStill({serveUrl,composition,puppeteerInstance:instance,frame,output:`${out}/${id}-detail.png`,imageFormat:'png'});
      console.log('Detail '+id+' frame '+frame);
    }
  }finally{await instance.close({silent:true});}
}else if(mode==='final'){
  const qa=JSON.parse(fs.readFileSync(out+'/visual-review.json','utf8'));
  for(const key of ['khmerShaping','mobileSafeAreas','presenterNoBackground','diagramReadability','statisticalAccuracy'])if(qa[key]!==true)throw Error('Visual QA pending '+key);
  const video=out+'/video-only.mp4',mix=out+'/final-mix.wav',final=out+'/data-science-short03-presenter-final.mp4';
  run(process.execPath,['node_modules/@remotion/cli/remotion-cli.js','render','src/index.ts','DataScienceShort03Presenter',video,'--codec=h264','--pixel-format=yuv420p','--concurrency=3','--audio-codec=pcm-16','--separate-audio-to='+mix,'--browser-executable='+browser]);
  run('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe',['-hide_banner','-loglevel','error','-y','-i',video,'-i',mix,'-map','0:v:0','-map','1:a:0','-vf','scale=in_range=auto:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','fast','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart',final]);
  console.log('Final ready: '+final);
}else console.log('Protected files, original narration, and timing verified: '+(cursor/30+1.5)+' seconds.');
