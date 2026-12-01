import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../components/Background';
import {C,FONT,KHMER} from '../theme';
import data from './demo.json';
import {AvatarClip, PresenterEvent} from './types';
import {FacialExpressionTimeline, PresenterGestureController} from './Timeline';
import {AnimatedPresenter, PresenterLayout, PresenterWithChart, PresenterWithComparison} from './Presenter';
import {AnimatedLightbulb, BrainstormingOverlay, FloatingQuestionMark, PointingTarget} from './Overlays';
import {DataCollectionSlide, ProcessSteps, SampleInsight} from './Slides';

export const presenterDemoFrames=data.durationInFrames;
export const AnimatedPresenterDemo: React.FC = () => {
  const f=useCurrentFrame();
  const cue=data.segments.find(s=>f>=s.startFrame&&f<s.startFrame+s.speechDurationSeconds*30);
  return <AbsoluteFill style={{background:C.bg0,fontFamily:FONT,color:C.text}}>
    <Background/>
    <div style={{position:'absolute',left:76,right:110,top:170,fontSize:23,letterSpacing:3,color:C.dim}}>STATISTICS / ស្ថិតិ</div>
    <div style={{position:'absolute',left:76,right:110,top:240,fontFamily:KHMER,fontSize:57,fontWeight:700,lineHeight:1.6}}>តើស្ថិតិជាអ្វី?</div>
    <PresenterGestureController events={data.events as PresenterEvent[]}>{(event,local)=>{
      const layout=event?.layout??'full';
      const eventIndex=data.events.findIndex(e=>e.id===event?.id);
      const previousLayout=eventIndex>0?(data.events[eventIndex-1].layout as PresenterEvent['layout']):layout;
      const expression=FacialExpressionTimeline(data.events as PresenterEvent[],f);
      const overlay=event?.overlay==='question_mark'||event?.behavior==='asking_question'?<FloatingQuestionMark frame={local}/>:event?.overlay==='lightbulb'?<AnimatedLightbulb frame={local}/>:event?.behavior==='celebrating'?<div style={{color:C.amber,fontSize:100,transform:`scale(${1+.05*Math.sin(local/6)})`}}>✦</div>:event?.behavior==='call_to_action'?<div style={{color:C.teal,fontSize:36,fontWeight:800}}>Comment ↓</div>:null;
      return <PresenterLayout layout={layout} previousLayout={previousLayout} transitionFrame={local} presenter={<AnimatedPresenter identity={data.avatar.identity} event={event?{...event,expression}:undefined} clips={data.avatar.clips as AvatarClip[]} poseSheet={(data.avatar as {poseSheet?:string}).poseSheet}/>} overlay={overlay}>
        {layout==='full'?<ProcessSteps active={event?.id==='rest'?2:0}/>:event?.behavior==='comparing'?<PresenterWithComparison left="Sample" right="Population" active="both"/>:event?.id==='idea'||event?.id==='collect'?<DataCollectionSlide frame={f-data.segments[1].startFrame} compact={layout==='lower_third'}/>:<><div style={{height:530}}><PresenterWithChart frame={local}/></div><SampleInsight frame={local}/></>}
      </PresenterLayout>;
    }}</PresenterGestureController>
    {cue&&<div style={{position:'absolute',left:76,right:120,top:1390,minHeight:150,padding:'22px 28px',borderRadius:24,border:'1px solid #ffffff30',background:'#030d23ee',fontFamily:KHMER,fontSize:34,lineHeight:1.65,textAlign:'center'}}>{cue.text}</div>}
    <div style={{position:'absolute',left:76,right:120,top:1630,height:4,background:'#ffffff20'}}><div style={{width:`${100*f/presenterDemoFrames}%`,height:4,background:C.teal}}/></div>
    <Audio src={staticFile(data.audio)}/>
  </AbsoluteFill>;
};
