import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {C,FONT,KHMER} from '../../theme';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {AnimatedLightbulb,FloatingQuestionMark} from '../../presenter/Overlays';
import {SpeechGestureTimeline} from '../../presenter/Timeline';
import {durationInFrames,gestureEvents,segments,slides,Slide,tailFrames,FPS} from './config';
import {HookCards,EnrollSimulator,TeachingVisual,prog} from './Slides';

const POSES='presenter/presenter-poses-v2.png',ID_IMG='images/my-profile.jpg';
const AUDIO='audio/website-development-with-ai-promo/narration.wav';

const Scene:React.FC<{slide:Slide;index:number;start:number;frames:number}>=({slide,index,start,frames})=>{
  const frame=useCurrentFrame(),global=start+frame;
  const s=segments[index];
  const event=SpeechGestureTimeline(gestureEvents,global);
  const cueIndex=Math.max(0,s.cues.findIndex((c,i)=>frame/FPS>=c.start&&(i===s.cues.length-1||frame/FPS<s.cues[i+1].start)));
  const cueStartFrame=Math.floor((s.cues[cueIndex]?.start??0)*FPS);
  const enter=prog(frame,0,12);
  const big=slide.kind==='hook'||slide.kind==='enrollCTA';
  if(big)return <AbsoluteFill style={{opacity:enter}}>
    {slide.kind==='hook'&&<div style={{position:'absolute',top:225,left:76,right:110,textAlign:'center'}}>
      <div style={{display:'inline-block',fontSize:21,letterSpacing:3.5,fontWeight:800,color:C.amber,border:`2px solid ${C.amber}`,borderRadius:40,padding:'6px 22px',opacity:prog(frame,0,10)}}>DATA INSIGHT CAMBODIA · ONLINE COURSE</div>
      <div style={{fontSize:56,fontWeight:800,lineHeight:1.15,marginTop:18,opacity:prog(frame,4,16),transform:`translateY(${(1-prog(frame,4,16))*20}px)`}}>Website Development<br/>with <span style={{color:C.teal}}>AI</span></div>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:32,lineHeight:1.6,marginTop:14,color:C.text,opacity:prog(frame,10,22)}}>{slide.title}</div>
    </div>}
    {slide.kind==='enrollCTA'&&<div style={{position:'absolute',top:230,left:76,right:110,textAlign:'center'}}>
      <div style={{display:'inline-block',fontSize:20,letterSpacing:3,fontWeight:800,color:C.teal,border:`2px solid ${C.teal}`,borderRadius:40,padding:'6px 20px'}}>80% HANDS-ON · 16 SESSIONS · BEGINNER LEVEL</div>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:52,lineHeight:1.5,color:C.amber,marginTop:16,transform:`scale(${.88+.12*prog(frame,0,12)})`}}>{slide.title}</div>
      <div style={{fontSize:27,fontWeight:800,color:C.text,marginTop:8}}>{slide.english}</div>
    </div>}
    <div style={{position:'absolute',left:265,top:slide.kind==='hook'?615:545,width:550,height:550}}><AnimatedPresenter identity={ID_IMG} poseSheet={POSES} event={event}/></div>
    {slide.kind==='hook'&&<div style={{position:'absolute',left:750,top:620,transform:'scale(.8)'}}><FloatingQuestionMark frame={frame}/></div>}
    {slide.kind==='enrollCTA'&&<div style={{position:'absolute',left:790,top:565}}><AnimatedLightbulb frame={frame}/></div>}
    <div style={{position:'absolute',left:76,right:110,top:slide.kind==='hook'?1185:1115}}>
      {slide.kind==='hook'?<HookCards frame={frame}/>:<EnrollSimulator frame={frame}/>}
    </div>
  </AbsoluteFill>;

  return <AbsoluteFill style={{opacity:enter,transform:`translateY(${(1-enter)*12}px)`}}>
    <div style={{position:'absolute',top:235,left:76,right:110}}>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:slide.title.length>28?42:48,lineHeight:1.6}}>{slide.title}</div>
      <div style={{fontSize:27,color:C.teal,marginTop:6,fontWeight:800}}>{slide.english}</div>
    </div>
    <div style={{position:'absolute',top:435,left:76,right:110,height:485,padding:22,boxSizing:'border-box',borderRadius:26,border:'1px solid #ffffff25',background:'#0b2548cc'}}>
      <TeachingVisual slide={slide} frame={frame} frames={frames} cueIndex={cueIndex} cueStartFrame={cueStartFrame}/>
    </div>
    <div style={{position:'absolute',left:60,top:950,width:390,height:390}}><AnimatedPresenter identity={ID_IMG} poseSheet={POSES} event={event}/></div>
    <div style={{position:'absolute',left:485,top:990,width:475,opacity:prog(frame,8,22)}}>
      <div style={{fontSize:20,letterSpacing:2,color:C.amber,marginBottom:12,fontWeight:800}}>COURSE HIGHLIGHT</div>
      <div style={{fontSize:31,fontWeight:800,lineHeight:1.35}}>{slide.takeaway}</div>
      <div style={{fontSize:22,color:C.dim,lineHeight:1.55,marginTop:14}}>{slide.note}</div>
    </div>
  </AbsoluteFill>;
};

export const WebsiteDevelopmentWithAIPromo:React.FC=()=>{
  const f=useCurrentFrame();
  const active=segments.find(s=>f>=s.start&&f<s.start+s.frames)??segments[segments.length-1];
  const local=(f-active.start)/FPS;
  const text=f<active.start+active.frames?active.cues.find((c,i)=>local>=c.start&&(i===active.cues.length-1||local<active.cues[i+1].start))?.text??'':'';
  const n=segments.indexOf(active)+1;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 60% 30%,#113b57 0%,#0b254c 40%,#06152f 100%)',fontFamily:FONT,color:C.text}}>
    <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(#ffffff03 1px,transparent 1px),linear-gradient(90deg,#ffffff03 1px,transparent 1px)',backgroundSize:'90px 90px'}}/>
    <div style={{position:'absolute',left:76,right:110,top:170,display:'flex',justifyContent:'space-between',color:C.dim,fontSize:21,letterSpacing:2,fontWeight:800}}><span>DATA INSIGHT CAMBODIA · WEBSITE DEV WITH AI</span><span>{String(n).padStart(2,'0')} / {String(segments.length).padStart(2,'0')}</span></div>
    {segments.map((s,i)=><Sequence key={s.id} from={s.start} durationInFrames={s.frames+(i===segments.length-1?tailFrames:0)}><Scene slide={slides[i]} index={i} start={s.start} frames={s.frames}/></Sequence>)}
    {text&&<div style={{position:'absolute',top:1390,left:76,right:120,padding:'22px 28px',minHeight:145,boxSizing:'border-box',borderRadius:24,border:'1px solid #ffffff28',background:'#030d23ee',fontFamily:KHMER,fontSize:34,lineHeight:1.65,textAlign:'center'}}>{text}</div>}
    <div style={{position:'absolute',left:76,right:120,top:1635,height:4,background:'#ffffff18'}}><div style={{height:4,width:`${f/durationInFrames*100}%`,background:C.teal}}/></div>
    <Audio src={staticFile(AUDIO)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(prog(f,0,30),1-prog(f,durationInFrames-45,durationInFrames))}/>
  </AbsoluteFill>;
};

