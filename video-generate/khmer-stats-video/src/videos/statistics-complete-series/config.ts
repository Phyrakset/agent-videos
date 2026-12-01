import narration from './narration.json';
import content from './content.json';
import {PresenterEvent} from '../../presenter/types';
export const FPS=30;
export const lastMatch=<T,>(a:T[],test:(v:T)=>boolean)=>{let found=-1;a.forEach((v,i)=>{if(test(v))found=i;});return found;};
const raw=narration as unknown as {tailSeconds:number;segments:{id:string;text:string;durationSeconds?:number;cues:{start:number;end:number;text:string}[]}[]};
export const TITLE='What is Statistics? — Complete Beginner Lesson';
export const partTitles=['ស្ថិតិ និងទិន្នន័យ','Mean • Median • Mode','ការរាយប៉ាយ និងក្រាហ្វ','ពីគំរូទៅប្រជាជន','Confidence Intervals','Hypothesis Testing'];
export const partEnglish=['Questions, data and two branches','Calculate and interpret the center','Spread, sample SD and frequencies','A survey and representative sampling','Understand estimates and uncertainty','P-values and a knowledge check'];
let cursor=0;
export const scenes=raw.segments.map((s,i)=>{
 const frames=Math.ceil(((s as {durationSeconds?:number}).durationSeconds??12)*FPS),start=cursor;cursor+=frames;
 const slide=content[i];let offset=0;
 const cueOffsets=s.cues.map(c=>{const from=offset;offset+=c.text.length+1;return from;});
 let speechOffset=0;
 const beats=slide.beats.map((b)=>{
  const first=speechOffset;speechOffset+=b.speech.length+1;
  const ci=Math.max(0,lastMatch(cueOffsets,o=>o<=first));
  // A short transition sentence can be merged into the preceding phrase.
  // Wait for the next complete measured phrase instead of revealing the next step early.
  const aligned=Math.min(ci+(first>(cueOffsets[ci]??0)?1:0),Math.max(0,s.cues.length-1));
  return {...b,frame:s.cues.length?Math.floor((s.cues[aligned]?.start??0)*FPS):slide.beats.indexOf(b)*120};
 });
 return {...s,...slide,frames,start,beats,index:i};
});
export const tailFrames=Math.round(narration.tailSeconds*FPS);
export const durationInFrames=cursor+tailFrames;
export const narrationReady=raw.segments.every(s=>s.durationSeconds!==undefined);
export const speechAvailable=raw.segments.some(s=>s.durationSeconds!==undefined);
export const parts=partTitles.map((title,i)=>{
 const group=scenes.filter(s=>s.part===i+1),start=group[0].start;
 const end=group[group.length-1].start+group[group.length-1].frames+(i===5?tailFrames:0);
 return {number:i+1,title,english:partEnglish[i],start,end,frames:end-start};
});
export const postingTitles=[
 '1A · What is Statistics? Population and sample','1B · Collect, analyze, describe or infer',
 '2A · Calculate mean and median','2B · Mode and sensitivity to extreme values',
 '3A · Understand spread and squared deviations','3B · Finish sample SD; frequency tables and charts',
 '4A · Newspaper survey: counts and percentages','4B · Representative sampling and variability',
 '5A · Point estimate and confidence interval','5B · What 95% confidence means',
 '6A · Hypotheses and the p-value','6B · Interpret the test; Descriptive or Inferential?',
];
export const postingParts=postingTitles.map((title,i)=>{
 const group=scenes.slice(i*2,i*2+2),start=group[0].start,end=group[1].start+group[1].frames+(i===11?tailFrames:0);
 return {number:i+1,label:`${Math.floor(i/2)+1}${i%2?'B':'A'}`,title,start,end,frames:end-start};
});
export const gestures:PresenterEvent[]=scenes.flatMap(s=>s.beats.map((b,i)=>({
 id:`${s.id}-${i}`,startFrame:s.start+b.frame,endFrame:s.start+(s.beats[i+1]?.frame??s.frames)+(s.index===23&&i===s.beats.length-1?tailFrames:0),
 behavior:s.index===23&&i===2?'celebrating':(s.index===23||s.index===0)&&i===0?'asking_question':i===1?'pointing_right':i===2?'explaining':'thinking',
 expression:s.index===23&&i===2?'happy':(s.index===23||s.index===0)&&i===0?'curious':i===0?'thoughtful':'confident',
 headMotion:'subtle',layout:'split_left'
})));
