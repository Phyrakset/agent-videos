import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {C,FONT,KHMER} from '../../theme';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {SpeechGestureTimeline} from '../../presenter/Timeline';
import {scenes,gestures,postingParts,durationInFrames,tailFrames,partTitles,FPS,lastMatch,speechAvailable} from './config';
import {TeachingVisual} from './Visuals';
const ease=(x:number)=>Math.max(0,Math.min(1,x));
const Scene:React.FC<{index:number}>=({index})=>{
 const f=useCurrentFrame(),s=scenes[index],beat=Math.max(0,lastMatch(s.beats,b=>b.frame<=f)),b=s.beats[beat];
 const event=SpeechGestureTimeline(gestures,s.start+f);
 const first=index%2===0,posting=postingParts[Math.floor(index/2)];
 return <AbsoluteFill style={{opacity:ease(f/10)}}>
 <div style={{position:'absolute',left:76,right:100,top:170,display:'flex',justifyContent:'space-between',color:C.amber,fontSize:22,fontWeight:800,letterSpacing:1}}><span>WHAT IS STATISTICS? • PART {posting.label}</span><span>CLIP {posting.number} / 12</span></div>
 <div style={{position:'absolute',left:76,right:100,top:235}}>
 {first&&<div style={{fontFamily:KHMER,fontSize:25,color:C.sky,marginBottom:12}}>{partTitles[s.part-1]} · {posting.label}</div>}
 <div style={{fontFamily:KHMER,fontSize:s.title.length>30?40:46,fontWeight:800,lineHeight:1.5}}>{s.title}</div>
 <div style={{fontSize:25,color:C.teal,fontWeight:700,marginTop:10,lineHeight:1.4}}>{s.english}</div></div>
 <div style={{position:'absolute',left:76,right:100,top:450,height:520,padding:'24px 20px',boxSizing:'border-box',borderRadius:25,border:'1px solid #ffffff25',background:'#0b2548aa'}}>
 <div style={{opacity:.55+.45*ease((f-b.frame)/10),transform:`translateY(${6*(1-ease((f-b.frame)/10))}px)`}}><TeachingVisual index={index} beat={beat}/></div>
 {[12,13].includes(index)&&<div style={{position:'absolute',left:140+beat*235,top:330,opacity:.7*(1-ease((f-b.frame-18)/22)),transform:`scale(${.8+.2*ease((f-b.frame)/12)})`,width:35,height:35,border:'3px solid white',borderRadius:'50%',pointerEvents:'none'}}/>}</div>
 {index===23&&beat===2&&<div style={{position:'absolute',left:140,right:160,top:840,padding:'18px 24px',borderRadius:22,border:`2px solid ${C.sky}`,background:'#102e50',fontSize:28,fontWeight:800,textAlign:'center',opacity:ease((f-b.frame)/15),transform:`translateY(${12*(1-ease((f-b.frame)/15))}px)`}}>Comment: Descriptive ឬ Inferential?</div>}
 <div style={{position:'absolute',left:58,top:1000,width:365,height:365}}><AnimatedPresenter identity="images/my-profile.jpg" poseSheet="presenter/presenter-poses-v2.png" event={event}/></div>
 <div style={{position:'absolute',left:435,right:110,top:1025}}>
 <div style={{fontSize:18,color:C.amber,letterSpacing:2,fontWeight:800}}>STEP {beat+1} / {s.beats.length}</div>
 <div style={{fontFamily:KHMER,fontSize:29,lineHeight:1.6,fontWeight:800,marginTop:12,color:C.teal}}>{b.label}</div>
 <div style={{fontSize:25,lineHeight:1.5,color:C.text,marginTop:14}}>{b.detail}</div>
 <div style={{display:'flex',gap:10,marginTop:25}}>{s.beats.map((_,i)=><div key={i} style={{height:5,flex:1,background:i<=beat?C.teal:'#ffffff22'}}/>)}</div>
 </div>
 </AbsoluteFill>;
};
export const StatisticsCompleteSeries:React.FC=()=>{
 const f=useCurrentFrame(),s=scenes.find(s=>f>=s.start&&f<s.start+s.frames)??scenes[scenes.length-1];
 const local=(f-s.start)/FPS,cue=s.cues.find((c,i)=>local>=c.start&&(i===s.cues.length-1?local<c.end:local<s.cues[i+1].start));
 const part=postingParts[Math.floor(s.index/2)];
 return <AbsoluteFill style={{fontFamily:FONT,color:C.text,background:'radial-gradient(ellipse at 65% 25%,#103e58,#0b254c 45%,#06152f)'}}>
 <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(#ffffff04 1px,transparent 1px),linear-gradient(90deg,#ffffff04 1px,transparent 1px)',backgroundSize:'90px 90px'}}/>
 {scenes.map((s,i)=><Sequence key={s.id} from={s.start} durationInFrames={s.frames+(i===scenes.length-1?tailFrames:0)}><Scene index={i}/></Sequence>)}
 {cue&&<div style={{position:'absolute',left:76,right:120,top:1390,padding:'22px 28px',minHeight:145,boxSizing:'border-box',background:'#030d23ee',border:'1px solid #ffffff25',borderRadius:24,fontFamily:KHMER,fontSize:34,lineHeight:1.65,textAlign:'center'}}>{cue.text}</div>}
 <div style={{position:'absolute',left:76,right:120,top:1635,height:4,background:'#ffffff20'}}><div style={{height:4,width:`${ease((f-part.start)/part.frames)*100}%`,background:C.teal}}/></div>
 {speechAvailable&&<Audio src={staticFile('audio/statistics-complete-series/narration.wav')}/>}
 <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(ease((f-part.start)/30),ease((part.end-f)/35))}/>
 </AbsoluteFill>;
};
