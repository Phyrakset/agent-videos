import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT, KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId='Lesson17RoadmapForBuildingAnLLM';
export const title='The Roadmap for Building an LLM';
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
const slug='lesson-1-7-roadmap-for-building-an-llm';
const ink='#e8fbfc', cyan='#83f0f6', yellow='#ffe49a', dim='#b0d3df', bg='#123349';
const rise=(f:number,n=20)=>1-(1-interpolate(f,[0,n],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}))**3;
const box:React.CSSProperties={border:'2px solid #83f0f680',borderRadius:19,background:'#123c52',padding:'23px 25px',position:'relative',overflow:'hidden'};
const row:React.CSSProperties={display:'flex',alignItems:'center',gap:14};
const tag:React.CSSProperties={fontFamily:FONT,fontSize:23,color:cyan,fontWeight:800,letterSpacing:1.2};
const stageLabels=['Build','Pretraining','Fine-Tuning'];
const block=(active:boolean):React.CSSProperties=>({
  flex:1,minWidth:0,boxSizing:'border-box',padding:'10px 12px',border:`1px solid ${active?cyan:'#78aabd'}`,
  background:active?'#22576b':'#153448',color:active?ink:dim,borderRadius:10,fontFamily:FONT,
  textAlign:'center',fontSize:25,fontWeight:800,lineHeight:1.4,
});
const Blueprint:React.FC<{scene:number;beat:number;phase:number;local:number;tail:number}>=({scene,beat,phase,local,tail})=>{
  const t=rise(phase,25);
  if(scene===0)return <div style={{...box,padding:'29px 24px 26px'}}>
    <div style={tag}>RAW TEXT → TRAINING ROADMAP</div>
    <div style={{...row,marginTop:20,position:'relative'}}>
      {stageLabels.map((label,i)=>{
        const entry=rise(local-i*10,27);
        return <div key={label} style={{...block(beat>0),opacity:entry,transform:`translateY(${(1-entry)*29}px)`}}>
          <div style={{...tag,color:yellow,fontSize:20}}>0{i+1}</div>{label}
        </div>;
      })}
    </div>
  </div>;
  if(scene===1)return <div style={box}>
    <div style={tag}>01 · BUILD THE ARCHITECTURE</div>
    <div style={{...row,marginTop:19,alignItems:'stretch'}}>
      {['Data Preparation','Attention','GPT Architecture'].map((label,i)=>{
        const active=i===0||beat>0;
        const enter=beat===1&&i>0?rise(phase-(i-1)*12,28):1;
        return <div key={label} style={{...block(active),opacity:active?.4+.6*enter:.38,
          transform:`translateY(${(1-enter)*(i===1?30:-30)}px)`}}>{label}</div>;
      })}
    </div>
    <div style={{marginTop:17,fontSize:27,color:yellow,fontWeight:800,opacity:beat===2?t:0}}>✓ Model + Data Pipeline</div>
  </div>;
  if(scene===2)return <div style={{...box,clipPath:`inset(0 ${(1-rise(local,27))*44}% 0 0 round 18px)`}}>
    <div style={tag}>02 · PRETRAIN AND EVALUATE</div>
    <div style={{...row,marginTop:18}}>
      {['Small Dataset','Foundation Model','Evaluation'].map((label,i)=><div key={label} style={{...block(beat>=i),
        opacity:beat>=i?1:.42}}>{label}</div>)}
    </div>
    <div style={{marginTop:17,padding:'8px 12px',border:'1px dashed #ffe49a',color:yellow,fontFamily:FONT,fontSize:24,fontWeight:800,
      opacity:beat>=3?beat===3?t:1:0,transform:`translateX(${beat===3?(1-t)*25:0}px)`}}>Alternate path → Load Model Weights</div>
  </div>;
  if(scene===3)return <div style={box}>
    <div style={tag}>03 · FINE-TUNING</div>
    <div style={{...row,marginTop:19}}><div style={block(true)}>Foundation Model</div><span style={{color:yellow,fontSize:32}}>→</span><div style={block(true)}>Fine-Tuning</div></div>
    <div style={{...row,marginTop:18}}>
      {['Text Classifier','Instruction-Following Assistant'].map((label,i)=>{
        const entry=beat===2?rise(phase-i*10,25):0;
        return <div key={label} style={{...block(true),color:yellow,opacity:entry,
          transform:`scale(${1+.07*Math.sin(entry*Math.PI)})`}}>✓ {label}</div>;
      })}
    </div>
  </div>;
  const reveal=tail>=43;
  return <div style={box}>
    <div style={tag}>QUICK CHECK · FOUNDATION MODEL</div>
    <div style={{...row,marginTop:18}}>
      {stageLabels.map((label,i)=><div key={label} style={{...block(reveal&&i===1),opacity:reveal&&i!==1?.47:1}}>
        {reveal&&i===1?'✓ ':''}{label}
      </div>)}
    </div>
    <div style={{fontSize:25,color:yellow,fontWeight:800,marginTop:17,opacity:rise(tail-43)}}>✓ Pretraining → Foundation Model</div>
  </div>;
};
const heads=['ពី Raw Text ទៅ Assistant','រៀបចំទិន្នន័យ និងបង្កើតគំរូ','បង្វឹក និងវាយតម្លៃគំរូ','បង្វឹកបន្តសម្រាប់ការងារជាក់លាក់','តើ Foundation Model មកពីណា?'];
const notes=['ផែនទីបីដំណាក់កាល','រៀបចំមុនចាប់ផ្ដើមបង្វឹក','ពិនិត្យលទ្ធផលដោយ Evaluation','ចាប់ផ្ដើមពី Foundation Model','គិតមុនពេលចម្លើយបង្ហាញ'];
export const Lesson17RoadmapForBuildingAnLLM:React.FC=()=>{
  const frame=useCurrentFrame();
  const index=scenes.findIndex((s,i)=>frame<s.end||i===scenes.length-1);
  const s=scenes[index],local=frame-s.start,seconds=local/fps;
  const beat=Math.max(0,s.cues.findIndex((_,i)=>seconds<(s.cues[i+1]?.start??Infinity)));
  const cue=s.cues[beat],phase=local-(cue?.start??0)*fps;
  const cap=cue&&seconds>=cue.start&&seconds<cue.end?cue.text:'';
  const right=[1,3].includes(index);
  const poses:Behavior[]=['asking_question','pointing_left','thinking','pointing_left','call_to_action'];
  return <AbsoluteFill style={{background:'linear-gradient(135deg,#194e69,#102b3f 70%)',color:ink,fontFamily:KHMER}}>
    <AbsoluteFill style={{backgroundImage:'linear-gradient(#83f0f620 1px,transparent 1px),linear-gradient(90deg,#83f0f620 1px,transparent 1px)',backgroundSize:'76px 76px'}}/>
    <div style={{position:'absolute',top:160,left:76,right:112,display:'flex',justifyContent:'space-between',alignItems:'center',...tag}}>
      <span style={{border:'1px solid #83f0f6',padding:'4px 12px',borderRadius:7}}>Lesson 1.7</span><span>BUILD BLUEPRINT</span>
    </div>
    <div style={{position:'absolute',top:231,left:76,right:112,opacity:.35+.65*rise(local),
      transform:`translateY(${(1-rise(local))*21}px)`}}>
      <div style={{fontSize:index===0?59:50,lineHeight:1.5,fontWeight:800}}>{heads[index]}</div>
      <div style={{...tag,marginTop:10,color:yellow,fontSize:index===0?33:22}}>{index===0?title:`SCHEMATIC / ${String(index).padStart(2,'0')}`}</div>
    </div>
    <div style={{position:'absolute',top:425,left:76,right:112}}><Blueprint scene={index} beat={beat} phase={phase} local={local} tail={frame-s.end}/></div>
    <div style={{position:'absolute',left:index===0?285:right?558:86,top:index===0?742:861,width:index===0?476:410,height:index===0?476:410}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id:s.id,behavior:poses[index],expression:index===0?'curious':index===2?'thoughtful':index===4?'happy':'confident',
        headMotion:'subtle',layout:right?'split_right':'split_left',startFrame:s.start,endFrame:s.end,
      }}/>
    </div>
    {index>0&&<div style={{position:'absolute',top:989,left:right?77:522,width:423,paddingLeft:13,
      borderLeft:`5px solid ${yellow}`,color:yellow,fontSize:33,fontWeight:800,lineHeight:1.6}}>{notes[index]}</div>}
    {cap&&<div style={{position:'absolute',top:1328,left:76,right:112,padding:'16px 25px',border:'1px solid #83f0f690',
      borderRadius:14,background:bg,fontSize:35,lineHeight:1.6,textAlign:'center'}}>{cap}</div>}
    <div style={{position:'absolute',top:1593,left:76,right:112,display:'flex',gap:7}}>
      {scenes.map((scene,i)=><div key={scene.id} style={{height:4,flex:1,background:i<=index?cyan:'#537e91'}}/>)}
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(rise(frame,30),rise(durationInFrames-frame,45))}/>
  </AbsoluteFill>;
};
