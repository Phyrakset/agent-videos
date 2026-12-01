import manifest from './narration.json';
import {Behavior,Expression,PresenterEvent} from '../../presenter/types';

export const VIDEO_TITLE='Welcome to Statistics for Data Science';
export const VIDEO_TITLE_KH='សូមស្វាគមន៍មកកាន់ ស្ថិតិសម្រាប់ Data Science';
export const COMPOSITION_ID='WelcomeStatsDataScienceShort01';
export const FPS=30;

type Cue={start:number;end:number;text:string};
type Seg={id:string;text:string;cues:Cue[];durationSeconds?:number};
const raw=manifest as unknown as {tailSeconds:number;segments:Seg[]};
let cursor=0;
// Timing comes only from measured narration WAV durations written by scripts/video-narration.py.
export const segments=raw.segments.map(s=>{
  // Before narration exists, use a 1-second placeholder so Root.tsx (and the other compositions) still load.
  const start=cursor,frames=Math.ceil((s.durationSeconds??1)*FPS);cursor+=frames;
  return {...s,start,frames};
});
export const narrationReady=raw.segments.every(s=>s.durationSeconds!==undefined);
export const tailFrames=Math.round(raw.tailSeconds*FPS);
export const durationInFrames=cursor+tailFrames;

export type SlideKind='title'|'twoBranches'|'advanced'|'audience'|'series'|'simplify'|'closing';
export type Slide={id:string;kind:SlideKind;title:string;english:string;takeaway:string;note:string;behavior:Behavior;expression:Expression;followBehavior?:Behavior;switchAt?:number};
const defs:Omit<Slide,'id'>[]=[
  {kind:'title',title:VIDEO_TITLE_KH,english:VIDEO_TITLE,takeaway:'Full course roadmap',note:'From the basics to advanced methods',behavior:'celebrating',expression:'happy',followBehavior:'explaining'},
  {kind:'twoBranches',title:'ពីមូលដ្ឋានគ្រឹះ',english:'Descriptive vs Inferential Statistics',takeaway:'Summarize → Infer',note:'Describe the data you have; use a sample to draw conclusions about a larger population.',behavior:'explaining',expression:'confident',followBehavior:'pointing_right'},
  {kind:'advanced',title:'ដល់កម្រិតខ្ពស់',english:'Regression & Clustering',takeaway:'Predict • Group',note:'Regression models a relationship; clustering finds groups without labels.',behavior:'pointing_right',expression:'confident'},
  {kind:'audience',title:'វគ្គនេះសម្រាប់អ្នកណា?',english:'Who is this course for?',takeaway:'Everyone can start',note:'Students, researchers and career changers.',behavior:'asking_question',expression:'curious',followBehavior:'explaining'},
  {kind:'series',title:'វីដេអូជាភាគៗ',english:'A short-video series',takeaway:'One lesson at a time',note:'Hard theory, broken into small steps.',behavior:'thinking',expression:'thoughtful'},
  {kind:'simplify',title:'ពិបាក → ងាយយល់',english:'Hard theory → easy knowledge',takeaway:'Simple • Short • Clear',note:'Short, focused explanations.',behavior:'explaining',expression:'confident'},
  {kind:'closing',title:'តោះ! ចាប់ផ្តើម',english:"Let's start learning together!",takeaway:'STATISTICS FOR DATA SCIENCE',note:'Follow the series',behavior:'celebrating',expression:'happy'},
];
export const slides:Slide[]=defs.map((d,i)=>({...d,id:`s${String(i+1).padStart(2,'0')}`}));
if(slides.length!==segments.length)throw Error('Slide and narration counts differ');

export const gestureEvents:PresenterEvent[]=segments.flatMap((s,si)=>{
  const slide=slides[si];
  // Gesture beats start at measured phrase boundaries; single-phrase slides with a follow-up gesture
  // switch when that slide's second visual is revealed (switchAt fraction of the measured segment).
  const starts=s.cues.length>1||!slide.followBehavior?s.cues.map(c=>Math.floor(c.start*FPS)):[0,Math.round(s.frames*(slide.switchAt??.45))];
  return starts.map((st,i)=>{
    const behavior=i===0?slide.behavior:(slide.followBehavior??slide.behavior);
    const expression:Expression=i===0?slide.expression:slide.expression==='curious'?'confident':slide.expression;
    return {id:`${s.id}-beat-${i}`,startFrame:s.start+st,endFrame:i<starts.length-1?s.start+starts[i+1]:s.start+s.frames+(si===segments.length-1?tailFrames:0),behavior,expression,headMotion:behavior==='asking_question'?'slight_tilt':'subtle',layout:'split_left'} as PresenterEvent;
  });
}).map((e,i,all)=>i===0?{...e,startFrame:0}:e).map((e,i,all)=>i<all.length-1?{...e,endFrame:all[i+1].startFrame}:e);
