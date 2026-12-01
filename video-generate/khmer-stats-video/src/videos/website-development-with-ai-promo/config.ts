import manifest from './narration.json';
import {Behavior,Expression,PresenterEvent} from '../../presenter/types';

export const VIDEO_TITLE='Website Development with AI';
export const VIDEO_TITLE_KH='វគ្គសិក្សា៖ បង្កើតគេហទំព័រដោយប្រើ AI';
export const COMPOSITION_ID='WebsiteDevelopmentWithAIPromo';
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

// Verified course facts & numbers from poster and E. COURSE OUTLINE
export const HANDS_ON_PCT=80;
export const THEORY_PCT=100-HANDS_ON_PCT; // 20%
export const TOTAL_WEEKS=8;
export const SESSIONS_PER_WEEK=2;
export const TOTAL_SESSIONS=TOTAL_WEEKS*SESSIONS_PER_WEEK; // 16 sessions (LO1–LO16)
export const POSTER_HOURS=24;
export const START_DATE='25 Nov 2026';

export type SlideKind='hook'|'posterIntro'|'handsOnAI'|'responsiveBuild'|'interactiveQA'|'scheduleDetails'|'enrollCTA';
export type Slide={id:string;kind:SlideKind;title:string;english:string;takeaway:string;note:string;behavior:Behavior;expression:Expression;followBehavior?:Behavior;switchAt?:number};

const defs:Omit<Slide,'id'>[]=[
  {kind:'hook',title:VIDEO_TITLE_KH,english:'Website Development with AI · Data Insight Cambodia',takeaway:'No Coding Experience Required',note:'Build your personal or business website from scratch with AI.',behavior:'asking_question',expression:'curious',followBehavior:'explaining',switchAt:0.55},
  {kind:'posterIntro',title:'ពីគំនិត ទៅជាគេហទំព័រពិតប្រាកដ',english:'From Your Idea to a Published Website',takeaway:'Idea → Design → Code → Live URL',note:'Guided step-by-step project across 16 structured sessions (LO1–LO16).',behavior:'explaining',expression:'confident',followBehavior:'pointing_right'},
  {kind:'handsOnAI',title:'អនុវត្តផ្ទាល់ ៨០% ជាមួយ AI',english:'80% Hands-On Practice: Plan, Copy & Visuals',takeaway:'Weeks 1–3 (LO1–LO6): Plan & Create',note:'Research 3 sites, wireframe, brand guide, copy & AI image prompts.',behavior:'pointing_right',expression:'confident',followBehavior:'explaining'},
  {kind:'responsiveBuild',title:'បង្កើត Responsive Website',english:'Desktop & Mobile Layouts with HTML, CSS & JS',takeaway:'Weeks 4–5 (LO7–LO9): Build & Adapt',note:'Inspect HTML/CSS structure, connect navigation & save Git checkpoints.',behavior:'pointing_right',expression:'confident',followBehavior:'thinking',switchAt:0.55},
  {kind:'interactiveQA',title:'មុខងារអន្តរកម្ម និងការដាក់ឱ្យដំណើរការ',english:'Interactive Features, QA Audit & Live HTTPS Launch',takeaway:'Weeks 5–8 (LO9–LO16): Test & Publish',note:'Mobile menu, live filter/search (5+ tests), 2-user testing & HTTPS deploy.',behavior:'thinking',expression:'thoughtful',followBehavior:'pointing_right'},
  {kind:'scheduleDetails',title:'ព័ត៌មានវគ្គសិក្សាអនឡាញ',english:'16 Sessions • 8 Weeks • Starts 25 Nov 2026',takeaway:'24 Hours • Beginner Level • Weekday Online',note:'Step-by-step from LO1 to LO16 — no prior coding experience needed.',behavior:'pointing_right',expression:'confident',followBehavior:'explaining'},
  {kind:'enrollCTA',title:'ចុះឈ្មោះឥឡូវនេះ! Comment "AI"',english:'Comment "AI" Below to Get Full Details & Reserve Your Seat!',takeaway:'JOIN WEBSITE DEVELOPMENT WITH AI',note:'Data Insight Cambodia • Starts 25 Nov 2026',behavior:'pointing_right',expression:'confident',followBehavior:'celebrating'},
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

