import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
const root=process.cwd(), file='src/short03voiced/narration.json';
const m=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
const mode=process.argv[2]??'check';
const norm=s=>s.replace(/\s+/gu,' ').trim();
if(norm(fs.readFileSync('src/short03voiced/script.txt','utf8'))!==norm(m.segments.map(s=>s.text).join(' ')))throw Error('Narration differs from locked script');
for(const [name,hash] of Object.entries(JSON.parse(fs.readFileSync('src/short03voiced/original-assets.json','utf8')))){
 if(crypto.createHash('sha256').update(fs.readFileSync(name)).digest('hex')!==hash)throw Error(`Original asset modified: ${name}`);
}
const probe=process.env.FFPROBE??(process.platform==='win32'?'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe':'ffprobe');
if(mode==='sync'){
 for(const s of m.segments){
  if(!s.audio)throw Error(`Missing audio: ${s.id}`);
  const absolute=path.resolve('public',s.audio);
  if(!absolute.startsWith(path.resolve('public')+path.sep))throw Error('Audio path must be inside public');
  const result=spawnSync(probe,['-v','error','-show_entries','format=duration','-of','json',absolute],{encoding:'utf8'});
  if(result.status!==0)throw Error(result.stderr||`Cannot probe ${s.audio}`);
  const duration=Number(JSON.parse(result.stdout).format.duration);
  if(!Number.isFinite(duration)||duration<=0)throw Error('Invalid duration');
  const hash=crypto.createHash('sha256').update(fs.readFileSync(absolute)).digest('hex');
  if(s.audioHash!==hash){s.pronunciationApproved=false;s.cues=[];}
  s.audioHash=hash;s.durationSeconds=duration;
 }
 m.status='audio-present-awaiting-pronunciation-and-alignment-review';
 fs.writeFileSync(file,JSON.stringify(m,null,2)+'\n');
}
let frame=0;const timeline=[],captions=[];
for(const s of m.segments){
 if(!Number.isFinite(s.durationSeconds)||s.durationSeconds<=0)throw Error(`Bad duration ${s.id}`);
 const frames=Math.ceil(s.durationSeconds*30);
 timeline.push({id:s.id,scene:s.scene,startFrame:frame,durationInFrames:frames,text:s.text,audio:s.audio});
 if(s.cues.length){
  if(norm(s.cues.map(c=>c.text).join(' '))!==norm(s.text))throw Error(`Cue text differs: ${s.id}`);
  let end=0;for(const c of s.cues){if(c.start<end||c.end<=c.start||c.end>s.durationSeconds+.01)throw Error(`Invalid cue ${s.id}`);end=c.end;captions.push({start:frame/30+c.start,end:frame/30+c.end,text:c.text});}
 }else {
  const chunks=[];let line='';for(const word of s.text.split(' ')){if(line.length+word.length>66&&line){chunks.push(line);line='';}line+=(line?' ':'')+word;}if(line)chunks.push(line);
  chunks.forEach((text,i)=>captions.push({start:(frame+Math.ceil(i*frames/chunks.length))/30,end:(frame+Math.ceil((i+1)*frames/chunks.length))/30,text}));
 }
 frame+=frames;
}
fs.mkdirSync('out/short03voiced',{recursive:true});
fs.writeFileSync('out/short03voiced/timeline.json',JSON.stringify({timing:m.segments.every(s=>s.audio&&s.cues.length)?'audio-aligned':'ESTIMATED - NOT SPEECH ALIGNED',fps:30,durationInFrames:frame+Math.ceil(m.tailSeconds*30),segments:timeline},null,2));
const stamp=t=>{const ms=Math.round(t*1000);return `${String(Math.floor(ms/3600000)).padStart(2,'0')}:${String(Math.floor(ms/60000)%60).padStart(2,'0')}:${String(Math.floor(ms/1000)%60).padStart(2,'0')},${String(ms%1000).padStart(3,'0')}`;};
fs.writeFileSync('out/short03voiced/subtitles.srt',captions.map((c,i)=>`${i+1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join('\n'));
if(mode==='final'){
 const voiceProfile=JSON.parse(fs.readFileSync('src/short03voiced/voice-model.json','utf8'));
 const review=voiceProfile.sampleReview;
 const approvedProfile=review?.approved===true && review.referenceHash===m.referenceHash && review.voiceModel===m.voiceModel && crypto.createHash('sha256').update(fs.readFileSync('out/short03voiced/voice-sample.wav')).digest('hex')===review.sampleSHA256;
 if(approvedProfile)console.log('Using user-approved Khmer/English voice profile. Individual phrase corrections remain available.');
 for(const s of m.edition==='music-only'?[]:m.segments){
  if(!s.audio||!(s.pronunciationApproved||approvedProfile)||!s.cues.length)throw Error(`Final blocked: ${s.id} needs audio, Khmer pronunciation approval, and speech-aligned cues`);
  const hash=crypto.createHash('sha256').update(fs.readFileSync(path.resolve('public',s.audio))).digest('hex');
  if(hash!==s.audioHash)throw Error(`Audio changed: run sync and revalidate ${s.id}`);
 }
 const qa=JSON.parse(fs.readFileSync('src/short03voiced/qa.json','utf8').replace(/^\uFEFF/,''));
 for(const field of ['khmerShaping','mobileSafeAreas','statistics','previewFrames',...(m.edition==='music-only'?[]:['speechSync'])])if(qa[field]!==true)throw Error(`Final blocked: QA ${field}`);
 const args=['node_modules/@remotion/cli/remotion-cli.js','render','src/index.ts','DataScienceShort03Narrated','out/short03voiced/data-science-short03-narrated-final.mp4','--codec=h264','--pixel-format=yuv420p','--concurrency=2','--audio-codec=pcm-16','--separate-audio-to=out/short03voiced/final-mix.wav'];
 if(process.env.REMOTION_BROWSER_EXECUTABLE)args.push('--browser-executable='+process.env.REMOTION_BROWSER_EXECUTABLE);
 const result=spawnSync(process.execPath,args,{stdio:'inherit'});
 if(result.status!==0)process.exit(result.status??1);
 const ffmpeg=process.env.FFMPEG??(process.platform==='win32'?'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe':'ffmpeg');
 const final='out/short03voiced/data-science-short03-narrated-final.mp4',compatible='out/short03voiced/data-science-short03-narrated-compatible.mp4';
 const encode=spawnSync(ffmpeg,['-hide_banner','-loglevel','error','-y','-i',final,'-i','out/short03voiced/final-mix.wav','-map','0:v:0','-map','1:a:0','-vf','scale=in_range=auto:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart',compatible],{stdio:'inherit'});
 if(encode.status!==0)process.exit(encode.status??1);
 fs.copyFileSync(compatible,final);fs.unlinkSync(compatible);process.exit(0);
}
console.log(`Script and original assets verified; ${(frame/30+m.tailSeconds).toFixed(2)} seconds. Status: ${m.status}`);
