import {bundle} from '@remotion/bundler';
import {selectComposition,renderStill} from '@remotion/renderer';
import fs from 'node:fs';
const browserExecutable=process.env.REMOTION_BROWSER_EXECUTABLE??(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined);
const serveUrl=await bundle({entryPoint:'src/index.ts'});
const composition=await selectComposition({serveUrl,id:'StatisticsShort02',browserExecutable});
const m=JSON.parse(fs.readFileSync('src/short02/narration.json','utf8').replace(/^\uFEFF/,''));
let f=0;const starts=new Map();for(const s of m.segments){if(!starts.has(s.scene))starts.set(s.scene,f);f+=Math.ceil(s.durationSeconds*30);}
for(const [scene,start] of starts){const output=`out/short02/${scene}.png`;await renderStill({serveUrl,composition,frame:start+85,output,browserExecutable});console.log(output);}
const surveyStart=m.segments.slice(0,12).reduce((a,s)=>a+Math.ceil(s.durationSeconds*30),0);
await renderStill({serveUrl,composition,frame:surveyStart+60,output:'out/short02/survey-inference.png',browserExecutable});
