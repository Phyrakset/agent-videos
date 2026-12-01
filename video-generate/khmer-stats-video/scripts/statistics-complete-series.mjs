// New detailed lesson; preserve old editions. Master + zero-based numbered clips.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill} from '@remotion/renderer';
const ID='statistics-complete-series',COMP='StatisticsCompleteSeries',out='out/'+ID,mode=process.argv[2]??'check';
const m=JSON.parse(fs.readFileSync(`src/videos/${ID}/narration.json`,'utf8'));
const content=JSON.parse(fs.readFileSync(`src/videos/${ID}/content.json`,'utf8'));
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
for(const [f,h] of Object.entries(JSON.parse(fs.readFileSync(out+'/preserved-files.json','utf8'))))if(sha(f)!==h)throw Error('Protected original changed: '+f);
let cursor=0;const timeline=m.segments.map((s,i)=>{const start=cursor,frames=Math.ceil((s.durationSeconds??12)*30);cursor+=frames;return {...s,start,frames,part:content[i].part};});
const total=cursor+Math.round(m.tailSeconds*30),ready=m.segments.every(s=>s.durationSeconds);
const clipNames=['what-is-statistics','collect-describe-infer','mean-median','mode-extreme-values','spread-squared-deviations','sample-sd-frequency','survey-percentages','sampling-variability','estimate-confidence-interval','95-percent-confidence','hypotheses-pvalue','test-interpretation-quiz'];
const clipTitles=['What is Statistics? Population and sample','Collect, analyze, describe or infer','Calculate mean and median','Mode and extreme values','Spread and squared deviations','Sample SD, frequencies and charts','Survey counts and percentages','Sampling quality and variability','Point estimate and confidence interval','What 95% confidence means','Hypotheses and p-values','Interpret the test; check your understanding'];
const parts=Array.from({length:12},(_,i)=>{const group=timeline.slice(i*2,i*2+2),start=group[0].start,end=group[1].start+group[1].frames+(i===11?Math.round(m.tailSeconds*30):0),label=`${Math.floor(i/2)+1}${i%2?'B':'A'}`;return {number:i+1,label,title:clipTitles[i],startFrame:start,endFrame:end,durationInFrames:end-start,durationSeconds:(end-start)/30,slug:`statistics-part-${String(Math.floor(i/2)+1).padStart(2,'0')}${i%2?'b':'a'}-${clipNames[i]}`};});
const browser='C:/Program Files/Google/Chrome/Application/chrome.exe';
const ffmpeg='node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
const run=(cmd,args)=>{const r=spawnSync(cmd,args,{stdio:'inherit'});if(r.status!==0)throw Error('Failed: '+cmd);};
if(mode==='draft-stills'||mode==='stills'){
 if(mode==='stills'&&!ready)throw Error('Audio not ready');
 const url=await bundle({entryPoint:path.resolve('src/index.ts')});
 const instance=await openBrowser('chrome',{browserExecutable:browser});
 try{const comp=await selectComposition({serveUrl:url,id:COMP,puppeteerInstance:instance});
 for(const [i,s] of timeline.entries()){
 if(process.argv[3]&&s.id!==process.argv[3])continue;
 const shots=mode==='draft-stills'?[['draft',s.start+Math.min(s.frames-1,280)]]:s.cues.map((c,j)=>[`cue-${j}`,Math.min(s.start+s.frames-1,s.start+Math.floor((c.start+.1)*30))]);
 // Every phrase state is saved for reproducible review of numbers/long captions.
 for(const [name,frame] of shots){await renderStill({serveUrl:url,composition:comp,puppeteerInstance:instance,frame,output:`${out}/${s.id}-${name}.png`,imageFormat:'png'});}
 console.log('Reviewed-frame assets '+s.id);
 }
 }finally{await instance.close({silent:true});}
}else if(mode==='final'){
 if(!ready)throw Error('Generate measured narration first');
 for(const s of m.segments)if(sha('public/'+s.audio)!==s.audioHash)throw Error('Changed narration '+s.id);
 const qa=JSON.parse(fs.readFileSync(out+'/visual-review.json','utf8'));
 if(!['khmerShaping','mobileSafeAreas','presenterNoBackground','diagramReadability','titleCorrect','statisticalAccuracy'].every(k=>qa[k]===true))throw Error('Visual QA incomplete');
 fs.writeFileSync(out+'/timeline.json',JSON.stringify({fps:30,durationInFrames:total,segments:timeline},null,2));
 fs.writeFileSync(out+'/parts.json',JSON.stringify(parts,null,2));
 const video=out+'/video-only.mp4',mix=out+'/final-mix.wav';
 run(process.execPath,['node_modules/@remotion/cli/remotion-cli.js','render','src/index.ts',COMP,video,'--codec=h264','--pixel-format=yuv420p','--concurrency=3','--audio-codec=pcm-16','--separate-audio-to='+mix,'--browser-executable='+browser]);
  const encode=(file,start,seconds,small=false)=>{
   const startFrame=Math.round(start*30),frames=Math.round(seconds*30);
   // A 1 ms preroll avoids rounding a fractional seek beyond its first frame.
   // The encoder's 30-fps timebase snaps this subframe PTS residue to zero.
   // Audio seeks its exact sample boundary; enforce the exact frame count.
   run(ffmpeg,['-hide_banner','-loglevel','error','-y','-ss',String(Math.max(0,startFrame/30-.001)),'-i',video,'-ss',String(startFrame/30),'-i',mix,'-t',String(frames/30),'-map','0:v:0','-map','1:a:0','-vf',`${small?'scale=540:960:in_range=auto:out_range=tv':'scale=in_range=auto:out_range=tv'},format=yuv420p`,'-frames:v',String(frames),'-c:v','libx264','-crf',small?'24':'18','-preset','fast','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart',file]);
  };
 encode(out+'/statistics-complete-lesson-final.mp4',0,total/30);
 encode(out+'/statistics-complete-lesson-preview.mp4',0,total/30,true);
 const stamp=t=>{const ms=Math.round(t*1000);return `${String(Math.floor(ms/3600000)).padStart(2,'0')}:${String(Math.floor(ms/60000)%60).padStart(2,'0')}:${String(Math.floor(ms/1000)%60).padStart(2,'0')},${String(ms%1000).padStart(3,'0')}`;};
 for(const p of parts){
 encode(`${out}/${p.slug}-final.mp4`,p.startFrame/30,p.durationSeconds);
 run(ffmpeg,['-hide_banner','-loglevel','error','-y','-ss',String(p.startFrame/30),'-i',`public/audio/${ID}/narration.wav`,'-t',String(p.durationSeconds),'-c:a','pcm_s16le',`${out}/${p.slug}-voiceover.wav`]);
 const group=timeline.filter(s=>s.start>=p.startFrame&&s.start<p.endFrame),captions=group.flatMap(s=>s.cues.map(c=>({start:(s.start-p.startFrame)/30+c.start,end:(s.start-p.startFrame)/30+c.end,text:c.text})));
 fs.writeFileSync(`${out}/${p.slug}.srt`,captions.map((c,i)=>`${i+1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join('\n'));
 fs.writeFileSync(`${out}/${p.slug}-script-kh.txt`,group.map(s=>s.text).join('\n\n'));
 fs.writeFileSync(`${out}/${p.slug}-timeline.json`,JSON.stringify({...p,segments:group.map(s=>({...s,start:s.start-p.startFrame}))},null,2));
 console.log('Clip ready: '+p.slug+' '+p.durationSeconds.toFixed(2)+'s');
 }
 for(const [source,dest] of [['script.txt','script-kh.txt'],['sources.md','sources.md'],['calculations.json','calculations.json']])fs.copyFileSync(`src/videos/${ID}/${source}`,out+'/'+dest);
 fs.copyFileSync(`public/audio/${ID}/narration.wav`,out+'/narration.wav');
 fs.writeFileSync(out+'/WATCH-IN-ORDER.md','# What is Statistics? — detailed Khmer lesson\n\n'+parts.map(p=>`${p.label}. [${p.title}](${p.slug}-final.mp4) — ${p.durationSeconds.toFixed(1)} seconds`).join('\n')+'\n\nEach clip has a zero-based SRT and Khmer narration script. The master contains all twelve paired clips in order.');
 console.log('MASTER AND TWELVE CLIPS READY');
}else console.log(JSON.stringify({ready,frames:total,parts},null,2));
