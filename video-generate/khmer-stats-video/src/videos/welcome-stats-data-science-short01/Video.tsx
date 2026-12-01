import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {C,FONT,KHMER} from '../../theme';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {AnimatedLightbulb,FloatingQuestionMark} from '../../presenter/Overlays';
import {SpeechGestureTimeline} from '../../presenter/Timeline';
import {durationInFrames,gestureEvents,segments,slides,Slide,tailFrames,FPS} from './config';
import {Roadmap,TeachingVisual,prog} from './Slides';

const POSES='presenter/presenter-poses-v2.png',ID_IMG='images/my-profile.jpg';
const AUDIO='audio/welcome-stats-data-science-short01/narration.wav';

const Scene:React.FC<{slide:Slide;index:number;start:number;frames:number}>=({slide,index,start,frames})=>{
  const frame=useCurrentFrame(),global=start+frame;
  const s=segments[index];
  const event=SpeechGestureTimeline(gestureEvents,global);
  const cueIndex=Math.max(0,s.cues.findIndex((c,i)=>frame/FPS>=c.start&&(i===s.cues.length-1||frame/FPS<s.cues[i+1].start)));
  const cueStartFrame=Math.floor((s.cues[cueIndex]?.start??0)*FPS);
  const enter=prog(frame,0,12);
  const big=slide.kind==='title'||slide.kind==='closing';
  if(big)return <AbsoluteFill style={{opacity:enter}}>
    {slide.kind==='title'&&<div style={{position:'absolute',top:240,left:76,right:110,textAlign:'center'}}>
      <div style={{display:'inline-block',fontSize:22,letterSpacing:4,fontWeight:800,color:C.amber,border:`2px solid ${C.amber}`,borderRadius:40,padding:'6px 22px',opacity:prog(frame,0,10)}}>SHORT 01 · WELCOME</div>
      <div style={{fontSize:62,fontWeight:800,lineHeight:1.15,marginTop:26,opacity:prog(frame,4,16),transform:`translateY(${(1-prog(frame,4,16))*20}px)`}}>Welcome to<br/><span style={{color:C.teal}}>Statistics</span> for<br/>Data Science</div>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:34,lineHeight:1.6,marginTop:18,color:C.text,opacity:prog(frame,10,22)}}>{slide.title}</div>
    </div>}
    {slide.kind==='closing'&&<div style={{position:'absolute',top:250,left:76,right:110,textAlign:'center'}}>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:76,lineHeight:1.5,color:C.amber,transform:`scale(${.8+.2*prog(frame,0,12)})`}}>{slide.title}</div>
      <div style={{fontSize:36,fontWeight:800,color:C.teal,marginTop:6}}>{slide.english}</div>
    </div>}
    <div style={{position:'absolute',left:265,top:slide.kind==='title'?660:540,width:550,height:550}}><AnimatedPresenter identity={ID_IMG} poseSheet={POSES} event={event}/></div>
    {slide.kind==='closing'&&<div style={{position:'absolute',left:800,top:560}}><AnimatedLightbulb frame={frame}/></div>}
    <div style={{position:'absolute',left:76,right:110,top:slide.kind==='title'?1225:1110}}>
      {slide.kind==='title'?<Roadmap frame={frame}/>:<>
        <div style={{textAlign:'center',fontSize:30,fontWeight:800,letterSpacing:2,opacity:prog(frame,10,25)}}>{slide.takeaway}</div>
        <div style={{display:'flex',justifyContent:'center',marginTop:22,opacity:prog(frame,20,35)}}><div style={{padding:'14px 30px',borderRadius:40,border:`2px solid ${C.teal}`,color:C.teal,fontSize:27,fontWeight:800,transform:`scale(${1+.03*Math.sin(frame/7)})`}}>{slide.note} →</div></div>
      </>}
    </div>
  </AbsoluteFill>;
  return <AbsoluteFill style={{opacity:enter,transform:`translateY(${(1-enter)*12}px)`}}>
    <div style={{position:'absolute',top:235,left:76,right:110}}><div style={{fontFamily:KHMER,fontWeight:700,fontSize:slide.title.length>24?46:52,lineHeight:1.6}}>{slide.title}</div><div style={{fontSize:29,color:C.teal,marginTop:8,fontWeight:800}}>{slide.english}</div></div>
    <div style={{position:'absolute',top:435,left:76,right:110,height:485,padding:24,boxSizing:'border-box',borderRadius:26,border:'1px solid #ffffff25',background:'#0b2548cc'}}><TeachingVisual slide={slide} frame={frame} frames={frames} cueIndex={cueIndex} cueStartFrame={cueStartFrame}/></div>
    <div style={{position:'absolute',left:60,top:950,width:390,height:390}}><AnimatedPresenter identity={ID_IMG} poseSheet={POSES} event={event}/></div>
    {slide.kind==='audience'&&cueIndex===0&&<div style={{position:'absolute',left:380,top:930,transform:'scale(.6)'}}><FloatingQuestionMark frame={frame}/></div>}
    {slide.kind==='simplify'&&<div style={{position:'absolute',left:330,top:930,transform:'scale(.6)'}}><AnimatedLightbulb frame={frame-10}/></div>}
    <div style={{position:'absolute',left:485,top:995,width:470,opacity:prog(frame,8,22)}}><div style={{fontSize:20,letterSpacing:2,color:C.amber,marginBottom:15,fontWeight:800}}>KEY IDEA</div><div style={{fontSize:34,fontWeight:800,lineHeight:1.4}}>{slide.takeaway}</div><div style={{fontSize:23,color:C.dim,lineHeight:1.6,marginTop:18}}>{slide.note}</div></div>
  </AbsoluteFill>;
};

export const WelcomeStatsDataScienceShort01:React.FC=()=>{
  const f=useCurrentFrame();
  const active=segments.find(s=>f>=s.start&&f<s.start+s.frames)??segments[segments.length-1];
  const local=(f-active.start)/FPS;
  const text=f<active.start+active.frames?active.cues.find((c,i)=>local>=c.start&&(i===active.cues.length-1||local<active.cues[i+1].start))?.text??'':'';
  const n=segments.indexOf(active)+1;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 60% 30%,#113b57 0%,#0b254c 40%,#06152f 100%)',fontFamily:FONT,color:C.text}}>
    <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(#ffffff03 1px,transparent 1px),linear-gradient(90deg,#ffffff03 1px,transparent 1px)',backgroundSize:'90px 90px'}}/>
    <div style={{position:'absolute',left:76,right:110,top:170,display:'flex',justifyContent:'space-between',color:C.dim,fontSize:21,letterSpacing:2,fontWeight:800}}><span>STATISTICS FOR DATA SCIENCE / 01</span><span>{String(n).padStart(2,'0')} / {String(segments.length).padStart(2,'0')}</span></div>
    {segments.map((s,i)=><Sequence key={s.id} from={s.start} durationInFrames={s.frames+(i===segments.length-1?tailFrames:0)}><Scene slide={slides[i]} index={i} start={s.start} frames={s.frames}/></Sequence>)}
    {text&&<div style={{position:'absolute',top:1390,left:76,right:120,padding:'22px 28px',minHeight:145,boxSizing:'border-box',borderRadius:24,border:'1px solid #ffffff28',background:'#030d23ee',fontFamily:KHMER,fontSize:34,lineHeight:1.65,textAlign:'center'}}>{text}</div>}
    <div style={{position:'absolute',left:76,right:120,top:1635,height:4,background:'#ffffff18'}}><div style={{height:4,width:`${f/durationInFrames*100}%`,background:C.teal}}/></div>
    <Audio src={staticFile(AUDIO)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(prog(f,0,30),1-prog(f,durationInFrames-45,durationInFrames))}/>
  </AbsoluteFill>;
};
