import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill} from '@remotion/renderer';
const out='out/p-values-simple-coins',t=JSON.parse(fs.readFileSync(out+'/timeline.json'));
const m=JSON.parse(fs.readFileSync('src/videos/p-values-simple-coins/narration.json')); let at=0; const s=m.segments.map(x=>{const start=at;at+=Math.ceil(x.durationSeconds*30);return {...x,start};}),coin=s[2].start,quiz=s[7].start;
const url=await bundle({entryPoint:'src/index-simple-pvalues.tsx'}),b=await openBrowser('chrome',{browserExecutable:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{const c=await selectComposition({serveUrl:url,id:'PValuesSimpleCoins',puppeteerInstance:b});for(const [name,frame] of [['coin-early',coin+8],['coin-middle',coin+40],['coin-settled',coin+100],['quiz-hold',quiz+Math.round(s[7].cues[0].end*30)+15],['quiz-answer',quiz+Math.round(s[7].cues[1].start*30)+12]])await renderStill({serveUrl:url,composition:c,puppeteerInstance:b,frame,output:`${out}/stills/${name}.png`});}finally{await b.close({silent:true});}

