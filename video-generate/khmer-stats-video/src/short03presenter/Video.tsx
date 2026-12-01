import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {C,FONT,KHMER} from '../theme';
import {AnimatedPresenter} from '../presenter/Presenter';
import {AnimatedLightbulb,FloatingQuestionMark} from '../presenter/Overlays';
import {SpeechGestureTimeline} from '../presenter/Timeline';
import {progress} from '../short02/Statistics';
import {durationInFrames,gestureEvents,segments,slides,Slide} from './config';
import {StepFlow,TeachingVisual} from './Slides';

const TeachingScene:React.FC<{slide:Slide;start:number;frames:number}>=({slide,start,frames})=>{
  const frame=useCurrentFrame(),global=start+frame;
  const s=segments.find(s=>s.id===slide.id)!;
  const cue=s.cues.find(c=>frame/30>=c.start&&frame/30<c.end)?.text??s.cues.filter(c=>c.start<=frame/30).slice(-1)[0]?.text??s.text;
  const event=SpeechGestureTimeline(gestureEvents,global);
  const big=slide.kind==='intro'||slide.kind==='closing';
  const right=slide.behavior==='pointing_left';
  const enter=progress(frame,0,12);
  return <AbsoluteFill style={{opacity:enter,transform:`translateY(${(1-enter)*12}px)`}}>
    <div style={{position:'absolute',top:235,left:76,right:110}}><div style={{fontFamily:KHMER,fontWeight:700,fontSize:slide.title.length>33?44:51,lineHeight:1.6}}>{slide.title}</div><div style={{fontSize:29,color:C.teal,marginTop:12,fontWeight:800}}>{slide.english}</div></div>
    {big?<>
      <div style={{position:'absolute',left:240,top:435,width:600,height:600}}><AnimatedPresenter identity="images/my-profile.jpg" poseSheet="presenter/presenter-poses-v2.png" event={event}/></div>
      <div style={{position:'absolute',left:790,top:420}}>{slide.kind==='intro'?<FloatingQuestionMark frame={frame}/>:<AnimatedLightbulb frame={frame}/>}</div>
      <div style={{position:'absolute',left:76,right:110,top:1090}}><StepFlow items={slide.items} active={Math.min(slide.items.length-1,Math.floor(frame/frames*slide.items.length))}/><div style={{color:C.teal,fontSize:30,textAlign:'center',marginTop:30}}>{slide.note}</div></div>
    </>:<>
      <div style={{position:'absolute',top:435,left:76,right:110,height:485,padding:26,boxSizing:'border-box',borderRadius:26,border:'1px solid #ffffff25',background:'#0b2548cc'}}><TeachingVisual slide={slide} frame={frame} frames={frames} cue={cue}/></div>
      <div style={{position:'absolute',left:right?594:60,top:950,width:390,height:390}}><AnimatedPresenter identity="images/my-profile.jpg" poseSheet="presenter/presenter-poses-v2.png" event={event}/></div>
      <div style={{position:'absolute',left:right?76:485,top:985,width:470}}><div style={{fontSize:20,letterSpacing:2,color:C.amber,marginBottom:15}}>KEY IDEA</div><div style={{fontSize:31,fontWeight:800,lineHeight:1.45}}>{slide.takeaway}</div><div style={{fontSize:23,color:C.dim,lineHeight:1.6,marginTop:20}}>{slide.note}</div></div>
    </>}
  </AbsoluteFill>;
};

export const DataScienceShort03Presenter:React.FC=()=>{
  const f=useCurrentFrame();
  const active=segments.find(s=>f>=s.start&&f<s.start+s.frames);
  const text=active?.cues.find(c=>(f-active.start)/30>=c.start&&(f-active.start)/30<c.end)?.text??'';
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 60% 30%,#113b57 0%,#0b254c 40%,#06152f 100%)',fontFamily:FONT,color:C.text}}>
    <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(#ffffff03 1px,transparent 1px),linear-gradient(90deg,#ffffff03 1px,transparent 1px)',backgroundSize:'90px 90px'}}/>
    <div style={{position:'absolute',left:76,right:110,top:170,display:'flex',justifyContent:'space-between',color:C.dim,fontSize:21,letterSpacing:2}}><span>DATA SCIENCE / 03</span><span>{String(Math.min(25,Number(active?.id.slice(1)??25))).padStart(2,'0')} / 25</span></div>
    {segments.map((s,i)=><Sequence key={s.id} from={s.start} durationInFrames={s.frames+(i===24?45:0)}><TeachingScene slide={slides[i]} start={s.start} frames={s.frames}/></Sequence>)}
    {text&&<div style={{position:'absolute',top:1390,left:76,right:120,padding:'22px 28px',minHeight:145,borderRadius:24,border:'1px solid #ffffff28',background:'#030d23ee',fontFamily:KHMER,fontSize:34,lineHeight:1.65,textAlign:'center'}}>{text}</div>}
    <div style={{position:'absolute',left:76,right:120,top:1635,height:4,background:'#ffffff18'}}><div style={{height:4,width:`${f/durationInFrames*100}%`,background:C.teal}}/></div>
    <Audio src={staticFile('audio/short03presenter/narration.wav')}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(progress(f,0,30),1-progress(f,durationInFrames-45,durationInFrames))}/>
  </AbsoluteFill>;
};
