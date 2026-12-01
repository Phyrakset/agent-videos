import React from 'react';
import {Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme';
import {AvatarClip, Layout, PresenterEvent} from './types';

export const AvatarVideoSegment: React.FC<{clip: AvatarClip}> = ({clip}) => {
  if (!clip.reviewed) throw new Error(`Avatar clip ${clip.id} has not passed identity and motion review`);
  return <Sequence from={clip.startFrame} durationInFrames={clip.durationInFrames} layout="none"><OffthreadVideo src={staticFile(clip.src)} muted style={{width:'100%',height:'100%',objectFit:'contain'}}/></Sequence>;
};

export const poseForEvent = (event?:PresenterEvent) => {
  if(event?.expression==='neutral'||event?.behavior==='celebrating'||event?.behavior==='call_to_action')return 5;
  if(event?.behavior==='pointing_left')return 3;
  if(event?.behavior==='pointing_right')return 2;
  if(event?.behavior==='thinking'||event?.expression==='thoughtful')return 4;
  if(event?.behavior==='asking_question')return 0;
  return 1;
};

/** Generated identity-based key poses: actual expressions and arm positions.
 * The sheet is displayed with CSS viewports; its source pixels are unchanged.
 * This is pose-based animation, not synthesized continuous human video. */
export const PresenterPose: React.FC<{sheet:string;pose:number;frame:number}> = ({sheet,pose,frame}) => <div style={{position:'absolute',left:0,right:0,top:'50%',aspectRatio:'1',backgroundImage:`url("${staticFile(sheet)}")`,backgroundSize:'300% 200%',backgroundPosition:`${(pose%3)*50}% ${Math.floor(pose/3)*100}%`,backgroundRepeat:'no-repeat',transform:`translateY(calc(-50% + ${Math.sin(frame/25)*2}px)) scale(${1+.004*Math.sin(frame/50)})`}}/>;

export const AnimatedPresenter: React.FC<{identity:string;event?:PresenterEvent;clips?:AvatarClip[];poseSheet?:string}> = ({identity,event,clips=[],poseSheet}) => {
  const frame=useCurrentFrame();
  const active=clips.find(c=>c.reviewed && frame>=c.startFrame && frame<c.startFrame+c.durationInFrames);
  const local=frame-(event?.startFrame??0);
  const settle=interpolate(local,[0,15],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const tilt=(event?.behavior==='asking_question'?-.8:event?.behavior==='pointing_right'?.55:event?.behavior==='pointing_left'?-.55:0)*settle;
  const nod=event?.behavior==='emphasizing'?Math.sin(Math.min(local,30)/30*Math.PI)*5:0;
  // A gentle camera push animates the original photograph, preserving its pixels.
  // Blinks, mouth and facial expressions are never faked with photographic warps.
  return <div style={{width:'100%',height:'100%',overflow:'hidden',background:'transparent'}}>
    {active?<AvatarVideoSegment clip={active}/>:poseSheet?<PresenterPose sheet={poseSheet} pose={poseForEvent(event)} frame={frame}/>:<Img src={staticFile(identity)} style={{width:'100%',height:'100%',objectFit:'contain',transform:`translateY(${nod}px) rotate(${tilt}deg) scale(${1.018+.008*Math.sin(frame/100)})`}}/>}
  </div>;
};

/** Coordinates are inside the 1080x1920 safe stage, captions start at 1390. */
export const presenterBoxes: Record<Layout,React.CSSProperties> = {
  full:{left:240,top:430,width:600,height:740},
  lower_third:{left:355,top:930,width:370,height:390},
  split_left:{left:76,top:690,width:390,height:570},
  split_right:{left:594,top:690,width:390,height:570},
};
export const diagramBoxes: Record<Layout,React.CSSProperties> = {
  full:{left:110,top:1195,width:850,height:120},
  lower_third:{left:86,top:420,width:900,height:460},
  split_left:{left:510,top:510,width:470,height:760},
  split_right:{left:76,top:510,width:470,height:760},
};
export const PresenterLayout: React.FC<{layout:Layout;previousLayout?:Layout;transitionFrame?:number;presenter:React.ReactNode;children?:React.ReactNode;overlay?:React.ReactNode}> = ({layout,previousLayout=layout,transitionFrame=20,presenter,children,overlay}) => {
  const t=interpolate(transitionFrame,[0,16],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const ease=t*t*(3-2*t);
  const box:React.CSSProperties={};
  for(const key of ['left','top','width','height'] as const)box[key]=Number(presenterBoxes[previousLayout][key])+(Number(presenterBoxes[layout][key])-Number(presenterBoxes[previousLayout][key]))*ease;
  return <>
  <div style={{position:'absolute',...box}}>{presenter}</div>
  <div style={{position:'absolute',...diagramBoxes[layout],opacity:previousLayout===layout?1:interpolate(transitionFrame,[16,24],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>{children}</div>
  <div style={{position:'absolute',left:layout==='full'?770:layout==='lower_third'?760:310,top:layout==='full'?360:layout==='lower_third'?1000:800,opacity:previousLayout===layout?1:interpolate(transitionFrame,[16,24],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>{overlay}</div>
</>;
};

export const PresenterWithChart: React.FC<{frame:number;compact?:boolean}> = ({frame,compact=false}) => {
  const counts=[40,35,25];
  const p=Math.max(0,Math.min(1,frame/35));
  return <div style={{fontFamily:FONT,padding:compact?22:30,border:'2px solid #2dd4bf55',borderRadius:28,background:'#102d50',height:'100%',boxSizing:'border-box'}}>
    <div style={{color:C.teal,fontSize:compact?25:30,fontWeight:800}}>Analyze & present</div>
    <div style={{fontSize:compact?20:23,color:C.dim,marginTop:14}}>Illustrative survey · n = 100</div>
    <svg width="100%" height={compact?220:310} viewBox="0 0 400 300" aria-label="Illustrative survey: A 40, B 35, C 25, total 100">
      <path d="M35 30V252H390" fill="none" stroke="#ffffff55" strokeWidth="2"/>
      {counts.map((v,i)=><g key={i}><rect x={65+i*105} y={250-v*4.5*p} width={65} height={v*4.5*p} fill={[C.teal,C.sky,C.violet][i]} rx="10"/><text x={97+i*105} y={238-v*4.5*p} fill="white" textAnchor="middle" fontSize="24">{v}</text><text x={97+i*105} y="284" fill="white" textAnchor="middle" fontSize="24">{['A','B','C'][i]}</text></g>)}
    </svg>
    {!compact&&<div style={{fontSize:23,color:C.dim,lineHeight:1.6}}>100 responses<br/><span style={{color:C.text}}>40 + 35 + 25 = 100</span></div>}
  </div>;
};
export const PresenterWithComparison: React.FC<{left:string;right:string;active:'left'|'right'|'both'}> = ({left,right,active}) => <div style={{display:'flex',gap:20}}>{[left,right].map((text,i)=><div key={i} style={{flex:1,padding:24,borderRadius:20,fontSize:28,border:`2px solid ${active==='both'||active===(i===0?'left':'right')?C.teal:'#ffffff25'}`,background:'#102d50'}}>{text}</div>)}</div>;
