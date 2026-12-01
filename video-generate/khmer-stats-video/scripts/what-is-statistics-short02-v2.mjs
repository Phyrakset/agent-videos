// Render/check pipeline for "What is Statistics? (Descriptive vs Inferential)" (Short 02).
// Adapted from scripts/welcome-stats-short01.mjs.
// Usage: node scripts/what-is-statistics-short02-v2.mjs check | stills [entry] | final [entry]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill} from '@remotion/renderer';

const ID='what-is-statistics-short02-v2',COMP='WhatIsStatisticsShort02V2',SLUG='what-is-statistics-short02-v2';
const TITLE='What is Statistics? (Descriptive vs Inferential)';
const out='out/'+ID,mode=process.argv[2]??'check',entry=process.argv[3]??'src/index.ts';
const manifest=JSON.parse(fs.readFileSync(`src/videos/${ID}/narration.json`,'utf8'));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
for(const [file,hash] of Object.entries(JSON.parse(fs.readFileSync(out+'/preserved-files.json','utf8'))))if(sha(file)!==hash)throw Error('Protected original changed: '+file);
const win=process.platform==='win32';
const browser=process.env.REMOTION_BROWSER_EXECUTABLE??(win?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined);
const ffmpeg=process.env.FFMPEG??(win?'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe':'ffmpeg');
const run=(cmd,args)=>{const r=spawnSync(cmd,args,{stdio:'inherit'});if(r.status!==0)process.exit(r.status??1);};

if(!manifest.segments.every(s=>s.durationSeconds))throw Error('Generate narration first: scripts/video-narration.py generate --id '+ID);
const timeline=[];let cursor=0;
for(const s of manifest.segments){if(sha('public/'+s.audio)!==s.audioHash)throw Error('Changed audio '+s.id);const frames=Math.ceil(s.durationSeconds*30);timeline.push({id:s.id,startFrame:cursor,durationInFrames:frames,cues:s.cues});cursor+=frames;}
const total=cursor+Math.round(manifest.tailSeconds*30);
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(out+'/timeline.json',JSON.stringify({composition:COMP,title:TITLE,fps:30,durationInFrames:total,segments:timeline},null,2)+'\n');

if(mode==='stills'){
  const serveUrl=await bundle({entryPoint:path.resolve(entry)});
  const instance=await openBrowser('chrome',browser?{browserExecutable:browser}:{});
  try{
    const composition=await selectComposition({serveUrl,id:COMP,puppeteerInstance:instance});
    const shots=[];
    for(const s of timeline){
      const longest=s.cues.reduce((a,c)=>c.text.length>a.text.length?c:a,s.cues[0]);
      shots.push([s.id,Math.min(s.startFrame+s.durationInFrames-1,s.startFrame+Math.max(35,Math.round((longest.start+.4)*30)))]);
      shots.push([s.id+'-late',s.startFrame+Math.floor(s.durationInFrames*.9)]);
    }
    shots.push(['tail',total-5]);
    for(const [name,frame] of shots){await renderStill({serveUrl,composition,puppeteerInstance:instance,frame,output:`${out}/${name}.png`,imageFormat:'png'});console.log('Preview '+name+' frame '+frame);}
  }finally{await instance.close({silent:true});}
}else if(mode==='final'){
  const qa=JSON.parse(fs.readFileSync(out+'/visual-review.json','utf8'));
  for(const key of ['khmerShaping','mobileSafeAreas','presenterNoBackground','diagramReadability','titleCorrect'])if(qa[key]!==true)throw Error('Visual QA pending '+key);
  const video=out+'/video-only.mp4',mix=out+'/final-mix.wav',final=`${out}/${SLUG}-final.mp4`,preview=`${out}/${SLUG}-preview.mp4`;
  const args=['node_modules/@remotion/cli/remotion-cli.js','render',entry,COMP,video,'--codec=h264','--pixel-format=yuv420p','--concurrency='+(process.env.CONCURRENCY??3),'--audio-codec=pcm-16','--separate-audio-to='+mix];
  if(browser)args.push('--browser-executable='+browser);
  run(process.execPath,args);
  // Encode AAC exactly once, from the lossless PCM mix (avoids the ~43 ms Remotion AAC delay).
  run(ffmpeg,['-hide_banner','-loglevel','error','-y','-i',video,'-i',mix,'-map','0:v:0','-map','1:a:0','-vf','scale=in_range=auto:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','fast','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart',final]);
  run(ffmpeg,['-hide_banner','-loglevel','error','-y','-i',final,'-vf','scale=540:960','-c:v','libx264','-crf','24','-preset','fast','-c:a','copy','-movflags','+faststart',preview]);
  fs.copyFileSync(`public/audio/${ID}/narration.wav`,`${out}/narration.wav`);
  console.log('Final ready: '+final);
}else console.log(`Narration timing verified: ${(total/30).toFixed(2)} seconds, ${timeline.length} segments.`);

