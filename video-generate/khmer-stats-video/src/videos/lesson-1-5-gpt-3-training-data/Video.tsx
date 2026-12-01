import React from 'react';
import {AbsoluteFill,Audio,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT,KHMER} from '../../theme';
import narration from './narration.json';
import data from './data.json';

export const compositionId='Lesson15GPT3TrainingData';
export const title='How Much Text Did GPT-3 Train On?';
export const fps=30;
type Cue={start:number;end:number;text:string};
type Segment={id:string;durationSeconds?:number;cues?:Cue[]};
let cursor=0;
const scenes=(narration.segments as Segment[]).map(s=>{
  const start=cursor;
  cursor+=Math.ceil((s.durationSeconds??1)*fps);
  return {...s,start,end:cursor,cues:s.cues??[]};
});
export const durationInFrames=cursor+Math.round(narration.tailSeconds*fps);
const slug='lesson-1-5-gpt-3-training-data';
const cream='#fff2d5', dark='#102d2d', ink='#14352f', muted='#46605a', hot='#ac452d';
const rise=(f:number,n=20)=>1-(1-interpolate(f,[0,n],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}))**3;
const box:React.CSSProperties={border:'2px solid #e5c98c',borderRadius:18,background:cream,color:ink,padding:'22px 24px',position:'relative',overflow:'hidden'};
const row:React.CSSProperties={display:'flex',alignItems:'center',gap:13};
const tag:React.CSSProperties={fontFamily:FONT,fontSize:23,color:muted,fontWeight:800,letterSpacing:1};
const chip:React.CSSProperties={display:'inline-block',border:'1px solid #7d9c89',background:'#d9e5ca',borderRadius:10,color:ink,
  padding:'8px 13px',fontFamily:FONT,fontSize:26,fontWeight:800};
const total=data.sources.reduce((a,b)=>a+b.tokens,0);
const ChartBar:React.FC<{label:string;value:number;t:number;emphasis?:boolean}>=({label,value,t,emphasis})=>
  <div style={{display:'grid',gridTemplateColumns:'245px 1fr 70px',alignItems:'center',gap:12,fontFamily:FONT,fontSize:24,fontWeight:800,opacity:.42+.58*t}}>
    <span>{label}</span><div style={{height:15,background:'#e5d4ac',borderLeft:'2px solid #47625c'}}>
      <div style={{height:'100%',width:`${value/500*100*t}%`,background:emphasis?hot:'#427467'}}/>
    </div><span style={{color:emphasis?hot:ink,textAlign:'right'}}>{value}B</span>
  </div>;

const Archive:React.FC<{scene:number;beat:number;phase:number;local:number;tail:number}>=({scene,beat,phase,local,tail})=>{
  const t=rise(phase,25);
  if(scene===0)return <div style={{...box,height:221}}>
    <div style={tag}>GPT-3 · DATA ARCHIVE</div>
    <div style={{...row,marginTop:22}}>
      {['WEB','BOOKS','WIKIPEDIA'].map((label,i)=><div key={label} style={{...chip,flex:1,padding:'15px 8px',textAlign:'center',
        opacity:rise(local-i*10,23),transform:`translateY(${(1-rise(local-i*10,23))*43}px)`}}>{label}</div>)}
    </div>
    <div style={{fontSize:26,fontWeight:700,marginTop:18,opacity:beat>=2?t:.2}}>ប្រភពចម្រុះ · ប្រធានបទ និងរបៀបសរសេរខុសគ្នា</div>
  </div>;
  if(scene===1)return <div style={box}>
    <div style={tag}>TOKEN · ឧទាហរណ៍បង្ហាញ</div>
    <div style={{...row,marginTop:14,fontFamily:FONT,fontSize:38,fontWeight:800}}>
      {beat===0?'Unkind cat.':['Un','kind',' cat','.'].map((item,i)=><span key={item} style={{...chip,fontSize:35,
        transform:`translateX(${(1-t)*-i*17}px)`,color:i===3?hot:ink}}>{item}</span>)}
    </div>
    <div style={{fontSize:25,fontWeight:700,marginTop:13}}>ពាក្យពេញ · ផ្នែកនៃពាក្យ · សញ្ញាវណ្ណយុត្តិ</div>
  </div>;
  if(scene===2)return <div style={box}>
    <div style={{...row,justifyContent:'space-between',marginBottom:13}}>
      <div style={tag}>AVAILABLE · BILLION TOKENS</div>
      <div style={{...chip,opacity:beat>=2?1:0,color:hot}}>{total}B total</div>
    </div>
    <div style={{display:'grid',gap:11}}>
      {data.sources.map((source,i)=><ChartBar key={source.label} label={source.label} value={source.tokens}
        t={rise(local-i*9,22)} emphasis={beat>=3&&i===0}/>)}
    </div>
    <div style={{marginTop:12,display:'flex',justifyContent:'space-between',fontFamily:FONT,fontSize:20,color:muted}}>
      <span>Common scale · 0–500B Tokens</span><span>Brown et al., Table 2.2</span>
    </div>
  </div>;
  if(scene===3)return <div style={{...box,clipPath:`inset(0 ${(1-rise(local,27))*43}% 0 0 round 18px)`}}>
    <div style={tag}>AVAILABLE DATA / TRAINING EXPOSURES</div>
    <div style={{display:'grid',gap:14,marginTop:17}}>
      <ChartBar label="Available" value={total} t={1}/>
      <ChartBar label="Seen in training" value={data.seen} t={rise(local,34)} emphasis/>
    </div>
    <div style={{marginTop:17,fontWeight:800,fontSize:27,color:hot,opacity:beat>=3?.5+.5*t:1}}>
      {beat>=3?`≈${data.crawlShare}% Common Crawl · Training Mix`:beat===2?'ប្រើខ្លះម្តងទៀត · ប្រើខ្លះតែមួយផ្នែក':'ជ្រើសពីប្រភពទាំងប្រាំ'}
    </div>
  </div>;
  if(scene===4)return <div style={box}>
    <div style={tag}>ARCHIVE DRAWER</div>
    <div style={{...row,marginTop:16,alignItems:'stretch'}}>
      <span style={{...chip,flex:1}}>Filtered Common Crawl<br/><span style={{color:hot}}>≈{data.storageGB} GB</span></span>
      {beat>=1&&<span style={{...chip,flex:1,opacity:beat===1?t:1}}>The Pile<br/><span style={{fontSize:22}}>Public comparison</span></span>}
    </div>
    <div style={{marginTop:14,fontSize:25,color:muted}}>{beat>=3?'លក្ខខណ្ឌប្រើប្រាស់អាចខុសគ្នា':beat>=2?'អត្ថបទស្រាវជ្រាវ · សំណួរអំពីកូដ':''}</div>
  </div>;
  if(scene===5)return <div style={box}>
    <div style={tag}>REUSE MODEL WEIGHTS</div>
    <div style={{...row,marginTop:17,alignItems:'stretch'}}>
      {['Small practice model','Load Model Weights','Fine-Tuning'].map((label,i)=><div key={label} style={{...chip,flex:1,
        opacity:beat>=i?1:.38,transform:`translateY(${beat===i?(1-t)*22:0}px)`,background:beat>=i?'#d9e5ca':'#e4d6b7'}}>
        <div style={{fontSize:19,color:hot}}>{String(i+1).padStart(2,'0')}</div>{label}
      </div>)}
    </div>
    <div style={{fontSize:25,fontWeight:700,marginTop:15,opacity:beat===3?t:0}}>Base Model + ទិន្នន័យតូចសម្រាប់ការងារជាក់លាក់</div>
  </div>;
  const shown=tail>=42;
  return <div style={box}>
    <div style={tag}>QUICK CHECK · TOKENS SEEN DURING TRAINING</div>
    <div style={{...row,marginTop:16}}>
      <div style={{...chip,flex:1,opacity:shown?.45:1}}>{total}B</div>
      <div style={{...chip,flex:1,background:shown?'#b7dbb0':'#d9e5ca'}}>{shown?'✓ ':''}{data.seen}B</div>
    </div>
    <div style={{marginTop:14,color:hot,fontSize:25,fontWeight:800,opacity:rise(tail-42)}}>✓ ចំនួន Token សរុបដែលគំរូបានឃើញពេលបង្វឹក</div>
  </div>;
};
const heads=['GPT-3 ហាត់រៀនពីអត្ថបទប៉ុន្មាន?','តើ Token ជាអ្វី?','ទិន្នន័យដែលមានស្រាប់','ទិន្នន័យដែលបានប្រើពេលបង្វឹក',
  'ប្រភពផ្សេងៗនៃទិន្នន័យ','ប្រើ Model Weights ដែលមានស្រាប់','សាកឆ្លើយមើល'];
const notes=['ប្រភពច្រើន · របៀបសរសេរច្រើន','រាប់ជា Token','ទំហំសំណុំទិន្នន័យ','ចំនួនដែលបានឃើញពេលបង្វឹក','អានលក្ខខណ្ឌរបស់ប្រភព','បន្តពី Base Model','ទុកពេលគិតមុនមើលចម្លើយ'];
export const Lesson15GPT3TrainingData:React.FC=()=>{
  const frame=useCurrentFrame();
  const index=scenes.findIndex((s,i)=>frame<s.end||i===scenes.length-1);
  const s=scenes[index],local=frame-s.start,seconds=local/fps;
  const beat=Math.max(0,s.cues.findIndex((_,i)=>seconds<(s.cues[i+1]?.start??Infinity)));
  const cue=s.cues[beat],phase=local-(cue?.start??0)*fps;
  const cap=cue&&seconds>=cue.start&&seconds<cue.end?cue.text:'';
  const pointLeft=[2,3].includes(index);
  const poses:Behavior[]=['asking_question','explaining','pointing_left','pointing_left','thinking','pointing_right','call_to_action'];
  return <AbsoluteFill style={{background:'linear-gradient(115deg,#21564c,#102c2e 65%)',color:cream,fontFamily:KHMER}}>
    <div style={{position:'absolute',left:0,top:0,bottom:0,width:42,background:'#f4c780'}}/>
    <div style={{position:'absolute',left:53,top:0,bottom:0,width:3,background:'#f4c78055'}}/>
    <div style={{position:'absolute',top:162,left:84,right:112,display:'flex',justifyContent:'space-between',...tag,color:'#f9d492'}}>
      <span>Lesson 1.5</span><span>TRAINING DATA ARCHIVE</span>
    </div>
    <div style={{position:'absolute',top:232,left:84,right:112,opacity:.45+.55*rise(local)}}>
      <div style={{fontSize:index===0?54:50,lineHeight:1.5,fontWeight:800}}>{heads[index]}</div>
      <div style={{...tag,color:'#f9d492',marginTop:9,fontSize:index===0?31:22}}>{index===0?title:`ARCHIVE FILE / ${String(index).padStart(2,'0')}`}</div>
    </div>
    <div style={{position:'absolute',top:427,left:84,right:112}}><Archive scene={index} beat={beat} phase={phase} local={local} tail={frame-s.end}/></div>
    <div style={{position:'absolute',left:pointLeft?550:index===0?480:95,top:index===0?741:871,width:index===0?470:405,height:index===0?470:405}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id:s.id,behavior:poses[index],expression:index===0?'curious':index===4?'thoughtful':index===6?'happy':'confident',
        headMotion:'subtle',layout:pointLeft?'split_right':'split_left',startFrame:s.start,endFrame:s.end,
      }}/>
    </div>
    <div style={{position:'absolute',top:index===0?965:995,left:pointLeft||index===0?86:521,width:index===0?330:419,paddingLeft:13,
      borderLeft:'5px solid #f9d492',color:'#f9d492',fontSize:32,fontWeight:800,lineHeight:1.55}}>{notes[index]}</div>
    {cap&&<div style={{position:'absolute',top:1325,left:84,right:112,padding:'16px 24px',border:'1px solid #d5bf85',
      borderRadius:14,background:dark,fontSize:35,lineHeight:1.6,textAlign:'center'}}>{cap}</div>}
    <div style={{position:'absolute',top:1592,left:84,right:112,height:4,background:'#f4c78044'}}>
      <div style={{height:4,width:`${(frame+1)/durationInFrames*100}%`,background:'#f4c780'}}/>
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(rise(frame,30),rise(durationInFrames-frame,45))}/>
  </AbsoluteFill>;
};
