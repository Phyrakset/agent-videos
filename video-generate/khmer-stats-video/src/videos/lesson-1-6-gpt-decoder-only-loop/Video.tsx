import React from 'react';
import {AbsoluteFill,Audio,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT,KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId='Lesson16GPTDecoderOnlyLoop';
export const title='Inside GPT: The Decoder-Only Loop';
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
const slug='lesson-1-6-gpt-decoder-only-loop';
const ink='#242b3f', muted='#504e5c', red='#9d2c3c', navy='#2b3a5d', white='#fffaf0', accent='#ead1ca';
const rise=(f:number,n=20)=>1-(1-interpolate(f,[0,n],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}))**3;
const box:React.CSSProperties={border:'2px solid #a79b92',borderRadius:15,background:white,color:ink,padding:'21px 25px',position:'relative',overflow:'hidden'};
const row:React.CSSProperties={display:'flex',alignItems:'center',gap:12};
const tag:React.CSSProperties={fontFamily:FONT,fontSize:22,color:red,fontWeight:800,letterSpacing:1.3};
const chip:React.CSSProperties={display:'inline-block',border:'1px solid #777e98',background:'#e3e8ee',borderRadius:8,color:navy,
  padding:'8px 14px',fontFamily:FONT,fontSize:27,fontWeight:800};
const tokens=['We','drink','water','daily'];
const Tape:React.FC<{count:number;newest?:boolean;progress?:number}>=({count,newest=false,progress=1})=><div style={{...row,flexWrap:'wrap'}}>
  {tokens.slice(0,count).map((token,i)=><span key={token} style={{...chip,color:newest&&i===count-1?red:navy,
    background:newest&&i===count-1?accent:'#e3e8ee',
    transform:newest&&i===count-1?`scale(${1+.1*Math.sin(progress*Math.PI)})`:undefined}}>{token}</span>)}
</div>;

const Workbench:React.FC<{scene:number;beat:number;phase:number;local:number;tail:number}>=({scene,beat,phase,local,tail})=>{
  const t=rise(phase,25);
  if(scene===0)return <div style={{...box,transform:`translateY(${(1-rise(local,26))*25}px)`}}>
    <div style={tag}>GENERATIVE PRETRAINED TRANSFORMER</div>
    <div style={{...row,marginTop:20,alignItems:'stretch'}}>
      {['2018 · GPT','2020 · GPT-3','ChatGPT · GPT-3.5'].map((label,i)=><div key={label} style={{...chip,flex:1,
        opacity:beat>=i+2?1:.28,background:beat===i+2?accent:'#e3e8ee'}}>{label}</div>)}
    </div>
    <div style={{fontSize:25,fontWeight:700,marginTop:15,opacity:beat===4?t:0}}>Fine-Tuning + Human Feedback</div>
  </div>;
  if(scene===1){
    const target=beat===2?t:beat>2?1:0;
    return <div style={{...box,height:264}}>
      <div style={tag}>SELF-SUPERVISED LEARNING · ឧទាហរណ៍បង្ហាញ</div>
      <div style={{marginTop:14}}><Tape count={3}/></div>
      <div style={{...row,marginTop:27,fontSize:25,fontWeight:800}}>
        <div style={{...chip,flex:1}}>Input · We drink</div><span>→</span>
        <div style={{...chip,flex:1,background:accent,color:red}}>Target · {target>.95?'water':'_____'}</div>
      </div>
      {target>0&&target<.95&&<span style={{...chip,position:'absolute',left:220+target*336,top:56+target*90,
        color:red,background:accent}}>water</span>}
    </div>;
  }
  if(scene===2)return <div style={box}>
    <div style={{...row,marginBottom:15,opacity:beat>0?.45:1}}><span style={{...tag,width:190}}>ORIGINAL</span><span style={chip}>Encoder</span><span>+</span><span style={chip}>Decoder</span></div>
    <div style={{...row,clipPath:`inset(0 ${(1-(beat===1?t:1))*38}% 0 0 round 9px)`,opacity:beat===0?.45:1}}>
      <span style={{...tag,width:190}}>GPT</span><span style={{...chip,background:accent,color:red}}>Decoder-Only</span>
    </div>
    {beat===2&&<div style={{...row,marginTop:16,opacity:t}}><Tape count={2}/><span style={{...chip,color:red}}>→ Next Token</span></div>}
  </div>;
  if(scene===3){
    const count=beat===0&&phase<18?2:beat<2||beat===2&&phase<45?3:4;
    const loop=beat===1?t:beat>=2?1:0;
    const pop=beat===0?rise(phase-18,20):beat===2?rise(phase-45,20):1;
    return <div style={{...box,height:259}}>
      <div style={tag}>AUTOREGRESSIVE GENERATION · ឧទាហរណ៍បង្ហាញ</div>
      <div style={{...row,marginTop:17}}><Tape count={count} newest={count>2} progress={pop}/><span style={{...chip,background:accent,color:red}}>Decoder</span></div>
      <svg viewBox="0 0 820 107" width="100%" height="100">
        <path d="M608 6 C620 94 200 95 126 28" pathLength={1} strokeDasharray={1} strokeDashoffset={1-loop}
          fill="none" stroke={red} strokeWidth="4"/>
        <path d="M128 45 L121 25 L146 29" stroke={red} strokeWidth="4" fill="none" opacity={loop}/>
      </svg>
      <div style={{position:'absolute',bottom:15,fontSize:24,fontWeight:800,color:red}}>Predict → Append → Predict Again</div>
    </div>;
  }
  if(scene===4)return <div style={box}>
    <div style={tag}>{beat===0?'ORIGINAL TRANSFORMER':'GPT-3 175B · LARGEST MODEL'}</div>
    {beat===0?<div style={{...row,marginTop:17,alignItems:'stretch'}}>
      {['Encoder','Decoder'].map(label=><div key={label} style={{flex:1,...chip}}>
        <div>6 {label} layers</div>
        {Array.from({length:6},(_,i)=><div key={i} style={{height:6,marginTop:6,background:red,
          opacity:rise(phase-i*4,17),width:`${48+i*8}%`}}/>)}
      </div>)}
    </div>:<div style={{...row,marginTop:17}}>
      <div style={{...chip,flex:1,opacity:beat===3?.55:1}}><div style={{fontSize:57,color:red}}>96</div>Transformer Layers</div>
      <div style={{...chip,flex:1,opacity:beat===2?.55:1}}><div style={{fontSize:57,color:red}}>175B</div>Parameters</div>
    </div>}
  </div>;
  return <div style={box}>
    {beat<3?<><div style={tag}>EMERGENT BEHAVIOR</div><div style={{...row,marginTop:17}}>
      {['Spelling','Classification','Translation'].map((label,i)=><span key={label} style={{...chip,flex:1,
        background:i===2&&beat>0?accent:'#e3e8ee'}}>{label}</span>)}
    </div><div style={{marginTop:13,fontSize:24,opacity:beat>0?1:0}}>Pretraining → Next-Token Prediction</div></>:
      <><div style={tag}>QUICK CHECK · NEXT INPUT</div><div style={{marginTop:17}}>
        <Tape count={tail>=42?3:2} newest={tail>=42} progress={rise(tail-42)}/>
      </div><div style={{marginTop:12,color:red,fontSize:26,fontWeight:800,opacity:rise(tail-42)}}>✓ Input + Generated Token</div></>}
  </div>;
};
const heads=['តើក្នុង GPT មានអ្វីខ្លះ?','ពាក្យគោលដៅមកពីអត្ថបទដើម','GPT ប្រើ Decoder-Only','Token ថ្មីចូលទៅក្នុង Input វិញ',
  'Layers និង Parameters','ពី Text Completion ទៅការងារផ្សេងៗ'];
const notes=['GPT · Generative Pretrained Transformer','ពាក្យគោលដៅមានស្រាប់','ប្រើ Token ដែលមានរួច','Autoregressive Generation','ចំនួនពីរមានន័យខុសគ្នា','តើ Input បន្ទាប់មានអ្វីខ្លះ?'];
export const Lesson16GPTDecoderOnlyLoop:React.FC=()=>{
  const frame=useCurrentFrame();
  const index=scenes.findIndex((s,i)=>frame<s.end||i===scenes.length-1);
  const s=scenes[index],local=frame-s.start,seconds=local/fps;
  const beat=Math.max(0,s.cues.findIndex((_,i)=>seconds<(s.cues[i+1]?.start??Infinity)));
  const cue=s.cues[beat],phase=local-(cue?.start??0)*fps;
  const cap=cue&&seconds>=cue.start&&seconds<cue.end?cue.text:'';
  const right=[0,2,4].includes(index);
  const poses:Behavior[]=['asking_question','pointing_right','pointing_left','pointing_right','pointing_left','call_to_action'];
  return <AbsoluteFill style={{background:'linear-gradient(115deg,#fbf0df,#eee1d0 65%)',color:ink,fontFamily:KHMER}}>
    <AbsoluteFill style={{backgroundImage:'repeating-linear-gradient(90deg,transparent 0 88px,#8c555914 89px 90px)'}}/>
    <div style={{position:'absolute',left:0,right:0,top:158,height:4,background:red}}/>
    <div style={{position:'absolute',top:177,left:76,right:111,display:'flex',justifyContent:'space-between',...tag}}>
      <span>Lesson 1.6</span><span>MODEL WORKBENCH</span>
    </div>
    <div style={{position:'absolute',top:244,left:76,right:110,opacity:.35+.65*rise(local),transform:`translateY(${(1-rise(local))*17}px)`}}>
      <div style={{fontSize:index===0?61:50,lineHeight:1.5,fontWeight:800}}>{heads[index]}</div>
      <div style={{...tag,marginTop:7,fontSize:index===0?33:22}}>{index===0?title:`BENCH / ${String(index).padStart(2,'0')}`}</div>
    </div>
    <div style={{position:'absolute',top:429,left:76,right:110}}><Workbench scene={index} beat={beat} phase={phase} local={local} tail={frame-s.end}/></div>
    <div style={{position:'absolute',left:right?index===0?467:556:84,top:index===0?749:871,width:index===0?478:408,height:index===0?478:408,
      opacity:index===0?.4+.6*rise(local-7):1}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id:s.id,behavior:poses[index],expression:index===0?'curious':index===5?'happy':'confident',
        headMotion:'subtle',layout:right?'split_right':'split_left',startFrame:s.start,endFrame:s.end,
      }}/>
    </div>
    <div style={{position:'absolute',top:index===0?955:995,left:right?78:516,width:index===0?350:431,paddingLeft:13,
      borderLeft:`5px solid ${red}`,color:navy,fontSize:34,fontWeight:800,lineHeight:1.55}}>{notes[index]}</div>
    {cap&&<div style={{position:'absolute',top:1325,left:76,right:111,padding:'16px 24px',borderRadius:14,
      background:navy,color:white,fontSize:35,lineHeight:1.6,textAlign:'center'}}>{cap}</div>}
    <div style={{position:'absolute',top:1593,left:76,right:111,height:4,background:'#9d2c3c33'}}>
      <div style={{height:4,width:`${(frame+1)/durationInFrames*100}%`,background:red}}/>
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(rise(frame,30),rise(durationInFrames-frame,45))}/>
  </AbsoluteFill>;
};
