import manifest from './narration.json';
import {Behavior,Expression,PresenterEvent} from '../../presenter/types';

export const VIDEO_TITLE='What is Statistics? (Descriptive vs Inferential)';
export const VIDEO_TITLE_KH='តើស្ថិតិជាអ្វី? (ស្ថិតិពិពណ៌នា និង ស្ថិតិអនុមាន)';
export const COMPOSITION_ID='WhatIsStatisticsShort02V2';
export const FPS=30;

type Cue={start:number;end:number;text:string};
type Seg={id:string;text:string;cues:Cue[];durationSeconds?:number};
const raw=manifest as unknown as {tailSeconds:number;segments:Seg[]};
let cursor=0;
// Timing comes only from measured narration WAV durations written by scripts/video-narration.py.
export const segments=raw.segments.map(s=>{
  const start=cursor,frames=Math.ceil((s.durationSeconds??1)*FPS);cursor+=frames;
  return {...s,start,frames};
});
export const narrationReady=raw.segments.every(s=>s.durationSeconds!==undefined);
export const tailFrames=Math.round(raw.tailSeconds*FPS);
export const durationInFrames=cursor+tailFrames;

// Independently verified descriptive dataset: [2, 3, 3, 4, 8]
export const descValues=[2,3,3,4,8];
export const descMean=descValues.reduce((a,b)=>a+b,0)/descValues.length; // 20 / 5 = 4.0
export const descMedian=descValues[2]; // 3
export const descMode=3; // appears 2 times
export const descSampleSD=Math.sqrt(descValues.reduce((s,v)=>s+(v-descMean)**2,0)/(descValues.length-1)); // sqrt(5.5) ≈ 2.35
export const freqTable=[{val:2,freq:1},{val:3,freq:2},{val:4,freq:1},{val:8,freq:1}];

// Independently verified survey dataset: n = 100 people
export const surveyData=[
  {label:'General',count:45,color:'#2dd4bf'},
  {label:'Sports',count:30,color:'#60a5fa'},
  {label:'Business',count:25,color:'#fbbf24'},
];
export const surveyTotal=surveyData.reduce((a,b)=>a+b.count,0); // 100
export const generalProp=surveyData[0].count/surveyTotal; // 0.45 (45%)
// Two-sided 95% Wilson score confidence interval for p = 0.45, n = 100
const z=1.959963984540054,n=surveyTotal,p=generalProp,denom=1+z*z/n;
const center=(p+z*z/(2*n))/denom,half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/denom;
export const wilsonCI:[number,number]=[center-half,center+half]; // [0.3561, 0.5476] -> 35.6%–54.8%

export type SlideKind='hook'|'definition'|'descCenter'|'descSpread'|'inferSample'|'inferTools'|'surveyExample'|'summary';
export type Slide={id:string;kind:SlideKind;title:string;english:string;takeaway:string;note:string;behavior:Behavior;expression:Expression;followBehavior?:Behavior;switchAt?:number};

const defs:Omit<Slide,'id'>[]=[
  {kind:'hook',title:VIDEO_TITLE_KH,english:VIDEO_TITLE,takeaway:'Surveys • Medical Research • Data',note:'Statistics is everywhere — what is it exactly?',behavior:'explaining',expression:'confident',followBehavior:'asking_question'},
  {kind:'definition',title:'និយមន័យ និង ២ ផ្នែកសំខាន់ៗ',english:'Collect • Analyze • Present → Two Branches',takeaway:'Descriptive vs Inferential',note:'Organize observed data or infer about a wider population.',behavior:'explaining',expression:'confident',followBehavior:'pointing_right'},
  {kind:'descCenter',title:'១ • ស្ថិតិពិពណ៌នា (Descriptive)',english:'Summarize Sample Center: Mean, Median, Mode',takeaway:'Mean 4.0 • Median 3 • Mode 3',note:'Illustrative sample [2, 3, 3, 4, 8]: 20 ÷ 5 = 4.0.',behavior:'pointing_right',expression:'confident',followBehavior:'explaining'},
  {kind:'descSpread',title:'គម្លាតស្តង់ដារ តារាងប្រេកង់ និងក្រាហ្វ',english:'Standard Deviation, Frequency Table & Chart',takeaway:'Sample SD s = 2.35 (n = 5)',note:'s = √[Σ(xᵢ − x̄)² / (n − 1)] = √(22/4) ≈ 2.35.',behavior:'pointing_right',expression:'thoughtful',followBehavior:'explaining',switchAt:0.5},
  {kind:'inferSample',title:'២ • ស្ថិតិអនុមាន (Inferential)',english:'Sample Data → Population Conclusion',takeaway:'Observe Sample → Infer Population',note:'Use a representative sample to generalize with quantified uncertainty.',behavior:'explaining',expression:'confident',followBehavior:'pointing_right'},
  {kind:'inferTools',title:'ឧបករណ៍នៃស្ថិតិអនុមាន',english:'Hypothesis Testing • P-values • Confidence Intervals',takeaway:'Test Claims & Estimate Ranges',note:'Evaluate evidence against H₀ and construct interval estimates.',behavior:'thinking',expression:'thoughtful',followBehavior:'pointing_right',switchAt:0.45},
  {kind:'surveyExample',title:'ឧទាហរណ៍៖ គំរូ ១០០ នាក់',english:'Newspaper survey · summarize observed responses',takeaway:'Descriptive: summarize the sample',note:'Illustrative data: 45 + 30 + 25 = 100 respondents. One choice per person.',behavior:'pointing_right',expression:'confident',followBehavior:'explaining'},
  {kind:'surveyExample',title:'ពីគំរូទៅប្រជាជនគោលដៅ',english:'Inferential: estimate beyond the observed sample',takeaway:'Estimate + uncertainty',note:'Illustrative 95% Wilson CI: 35.6%–54.8%. Assumes an independent representative random sample from a large population.',behavior:'pointing_right',expression:'confident',followBehavior:'thinking'},
  {kind:'summary',title:'ចងចាំភាពខុសគ្នា',english:'Describe what you observed · infer with care',takeaway:'Sampling quality matters',note:'An uncertainty interval does not remove selection bias. Inference concerns a defined target population, not every individual.',behavior:'thinking',expression:'thoughtful',followBehavior:'celebrating'},
];

export const slides:Slide[]=defs.map((d,i)=>({...d,id:`s${String(i+1).padStart(2,'0')}`}));
if(slides.length!==segments.length)throw Error('Slide and narration counts differ');

export const gestureEvents:PresenterEvent[]=segments.flatMap((s,si)=>{
  const slide=slides[si];
  const starts=s.cues.length>1||!slide.followBehavior?s.cues.map(c=>Math.floor(c.start*FPS)):[0,Math.round(s.frames*(slide.switchAt??.45))];
  return starts.map((st,i)=>{
    const behavior=i===0?slide.behavior:(slide.followBehavior??slide.behavior);
    const expression:Expression=i===0?slide.expression:behavior==='asking_question'?'curious':behavior==='celebrating'?'happy':behavior==='thinking'?'thoughtful':'confident';
    return {id:`${s.id}-beat-${i}`,startFrame:s.start+st,endFrame:i<starts.length-1?s.start+starts[i+1]:s.start+s.frames+(si===segments.length-1?tailFrames:0),behavior,expression,headMotion:behavior==='asking_question'?'slight_tilt':'subtle',layout:'split_left'} as PresenterEvent;
  });
}).map((e,i)=>i===0?{...e,startFrame:0}:e).map((e,i,all)=>i<all.length-1?{...e,endFrame:all[i+1].startFrame}:e);

