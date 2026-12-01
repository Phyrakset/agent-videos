import {bundle} from '@remotion/bundler';
import {selectComposition,renderStill} from '@remotion/renderer';
import fs from 'node:fs';
const browserExecutable=process.env.REMOTION_BROWSER_EXECUTABLE??(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined);
const serveUrl=await bundle({entryPoint:'src/index.ts'});
const composition=await selectComposition({serveUrl,id:'DataScienceShort03',browserExecutable});
const m=JSON.parse(fs.readFileSync('src/short03/narration.json','utf8').replace(/^\uFEFF/,''));
let f=0;const starts=new Map();for(const s of m.segments){if(!starts.has(s.scene))starts.set(s.scene,f);f+=Math.ceil(s.durationSeconds*30);}
for(const [scene,start] of starts){const output=`out/short03/${scene}.png`;await renderStill({serveUrl,composition,frame:start+85,output,browserExecutable});console.log(output);}

for(const id of ['s10','s11','s14','s16','s17','s20','s21','s24','s25']){let start=0;for(const s of m.segments){if(s.id===id){await renderStill({serveUrl,composition,frame:start+45,output:`out/short03/detail-${id}.png`,browserExecutable});break;}start+=Math.ceil(s.durationSeconds*30);}}
