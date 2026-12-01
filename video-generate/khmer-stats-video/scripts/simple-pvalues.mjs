import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill} from '@remotion/renderer';
const id='p-values-simple-coins',out=`out/${id}`,entry='src/index-simple-pvalues.tsx',browser='C:/Program Files/Google/Chrome/Application/chrome.exe';
const m=JSON.parse(fs.readFileSync(`src/videos/${id}/narration.json`));
const run=(cmd,args)=>{const r=spawnSync(cmd,args,{stdio:'inherit'});if(r.status!==0)throw Error(cmd+' failed');};
let cursor=0;const ss=m.segments.map(s=>{const start=cursor,frames=Math.ceil((s.durationSeconds??20)*30);cursor+=frames;return {...s,start,frames};});const total=cursor+45;
const ff='node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
if(process.argv[2]==='stills'){
 const url=await bundle({entryPoint:entry});const b=await openBrowser('chrome',{browserExecutable:browser});try{const c=await selectComposition({serveUrl:url,id:'PValuesSimpleCoins',puppeteerInstance:b});fs.mkdirSync(out+'/stills',{recursive:true});for(const s of ss){const cues=s.cues;const f=s.start+(cues.length?Math.floor(cues[cues.length-1].start*30)+20:180);await renderStill({serveUrl:url,composition:c,puppeteerInstance:b,frame:Math.min(s.start+s.frames-1,f),output:`${out}/stills/${s.id}.png`});}}finally{await b.close({silent:true});}
}else{
 if(!m.durationInFrames)throw Error('Generate narration first');
 run(process.execPath,['node_modules/@remotion/cli/remotion-cli.js','render',entry,'PValuesSimpleCoins',out+'/video-only.mp4','--codec=h264','--pixel-format=yuv420p','--concurrency=2','--audio-codec=pcm-16','--separate-audio-to='+out+'/final-mix.wav','--browser-executable='+browser]);
 const encode=(name,start,frames,small=false)=>run(ff,['-v','error','-y','-ss',String(Math.max(0,start/30-.001)),'-i',out+'/video-only.mp4','-ss',String(start/30),'-i',out+'/final-mix.wav','-t',String(frames/30),'-map','0:v:0','-map','1:a:0','-vf',small?'scale=540:960:out_range=tv,format=yuv420p':'scale=out_range=tv,format=yuv420p','-frames:v',String(frames),'-c:v','libx264','-preset','fast','-crf',small?'24':'18','-c:a','aac','-b:a','192k','-movflags','+faststart',`${out}/${name}.mp4`]);
 encode(id+'-full-final',0,total);encode(id+'-preview',0,total,true);
 const parts=[{n:1,start:0,frames:ss[4].start},{n:2,start:ss[4].start,frames:total-ss[4].start}];
 const stamp=t=>{const n=Math.round(t*1000);return `${String(Math.floor(n/3600000)).padStart(2,'0')}:${String(Math.floor(n/60000)%60).padStart(2,'0')}:${String(Math.floor(n/1000)%60).padStart(2,'0')},${String(n%1000).padStart(3,'0')}`;};
 for(const p of parts){const slug=`${id}-part-${p.n}`;encode(slug+'-final',p.start,p.frames);const group=ss.slice((p.n-1)*4,p.n*4);const caps=group.flatMap(s=>s.cues.map(c=>({...c,start:(s.start-p.start)/30+c.start,end:(s.start-p.start)/30+c.end})));fs.writeFileSync(`${out}/${slug}.srt`,caps.map((c,i)=>`${i+1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join('\n'));fs.writeFileSync(`${out}/${slug}-script-kh.txt`,group.map(s=>s.text).join('\n\n'));run(ff,['-v','error','-y','-ss',String(p.start/30),'-i',`public/audio/${id}/narration.wav`,'-t',String(p.frames/30),'-c:a','pcm_s16le',`${out}/${slug}-voiceover.wav`]);}
 fs.writeFileSync(out+'/parts.json',JSON.stringify(parts,null,2));for(const f of ['script.txt','sources.md','calculations.json'])fs.copyFileSync(`src/videos/${id}/${f}`,`${out}/${f}`);fs.copyFileSync(`public/audio/${id}/narration.wav`,out+'/narration.wav');fs.writeFileSync(out+'/WATCH-IN-ORDER.md','# P-Value យល់ងាយ — coin example\n\n'+parts.map(p=>`${p.n}. [Part ${p.n}](${id}-part-${p.n}-final.mp4) — ${(p.frames/30).toFixed(1)} seconds`).join('\n')+`\n\n[Full lesson](${id}-full-final.mp4)\n\n[Preview](${id}-preview.mp4)\n`);
}
