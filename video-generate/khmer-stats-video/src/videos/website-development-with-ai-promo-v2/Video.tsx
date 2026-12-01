import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {C,FONT,KHMER} from '../../theme';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {AnimatedLightbulb,FloatingQuestionMark} from '../../presenter/Overlays';
import {SpeechGestureTimeline} from '../../presenter/Timeline';
// Same measured narration timing as the approved first edition (audio is reused unchanged).
import {durationInFrames,gestureEvents,segments,slides,Slide,tailFrames,FPS} from '../website-development-with-ai-promo/config';
import {HookCards,EnrollSimulator} from '../website-development-with-ai-promo/Slides';
import {TeachingVisualV2} from './SlidesV2';
import {AuroraBackground,BrandPill,CodeParticles,Confetti,KaraokeCaption,KineticText,PointerCursor,Ripple,SceneWipe,Vignette,p01} from './Effects';

const POSES='presenter/presenter-poses-v2.png',ID_IMG='images/my-profile.jpg';
const AUDIO='audio/website-development-with-ai-promo/narration.wav';
// Button centre of the enrollment box (verified on rendered stills), used for the tap/ripple/confetti.
const BTN:[number,number]=[831,1199];

const Scene:React.FC<{slide:Slide;index:number;start:number;frames:number}>=({slide,index,start,frames})=>{
  const frame=useCurrentFrame(),global=start+frame;
  const s=segments[index];
  const event=SpeechGestureTimeline(gestureEvents,global);
  const cueIndex=Math.max(0,s.cues.findIndex((c,i)=>frame/FPS>=c.start&&(i===s.cues.length-1||frame/FPS<s.cues[i+1].start)));
  const cueStartFrame=Math.floor((s.cues[cueIndex]?.start??0)*FPS);
  const enter=p01(frame,0,12);
  const push=1+.02*p01(frame,0,frames);          // Effect 5: slow camera push-in
  const big=slide.kind==='hook'||slide.kind==='enrollCTA';
  const content=big?<>
    {slide.kind==='hook'&&<div style={{position:'absolute',top:225,left:76,right:110,textAlign:'center'}}>
      <div style={{display:'inline-block',fontSize:21,letterSpacing:3.5,fontWeight:800,color:C.amber,border:`2px solid ${C.amber}`,borderRadius:40,padding:'6px 22px',opacity:p01(frame,0,10)}}>DATA INSIGHT CAMBODIA · ONLINE COURSE</div>
      <KineticText text="Website Development" frame={frame} start={4} style={{fontSize:56,fontWeight:800,lineHeight:1.15,marginTop:18}}/>
      <KineticText text="with AI" frame={frame} start={16} highlight={['AI']} style={{fontSize:56,fontWeight:800,lineHeight:1.15}}/>
      <KineticText text={slide.title} frame={frame} start={26} stagger={5} style={{fontFamily:KHMER,fontWeight:700,fontSize:32,lineHeight:1.6,marginTop:14,color:C.text}}/>
    </div>}
    {slide.kind==='enrollCTA'&&<div style={{position:'absolute',top:230,left:76,right:110,textAlign:'center'}}>
      <div style={{display:'inline-block',fontSize:20,letterSpacing:3,fontWeight:800,color:C.teal,border:`2px solid ${C.teal}`,borderRadius:40,padding:'6px 20px'}}>80% HANDS-ON · 16 SESSIONS · BEGINNER LEVEL</div>
      <KineticText text={slide.title} frame={frame} start={2} stagger={6} style={{fontFamily:KHMER,fontWeight:700,fontSize:52,lineHeight:1.5,color:C.amber,marginTop:16}}/>
      <KineticText text={slide.english} frame={frame} start={18} stagger={3} style={{fontSize:27,fontWeight:800,color:C.text,marginTop:8}}/>
    </div>}
    <div style={{position:'absolute',left:265,top:slide.kind==='hook'?615:545,width:550,height:550}}><AnimatedPresenter identity={ID_IMG} poseSheet={POSES} event={event}/></div>
    {slide.kind==='hook'&&<div style={{position:'absolute',left:750,top:620,transform:'scale(.8)'}}><FloatingQuestionMark frame={frame}/></div>}
    {slide.kind==='enrollCTA'&&<div style={{position:'absolute',left:790,top:565}}><AnimatedLightbulb frame={frame}/></div>}
    <div style={{position:'absolute',left:76,right:110,top:slide.kind==='hook'?1185:1115}}>
      {slide.kind==='hook'?<HookCards frame={frame}/>:<EnrollSimulator frame={frame}/>}
    </div>
    {slide.kind==='enrollCTA'&&<>
      {/* Effects 14 + 15 + 16: pointer taps the button, ripple, confetti, pulsing glow */}
      {frame>=44&&<div style={{position:'absolute',left:BTN[0]-120,top:BTN[1]-36,width:240,height:72,borderRadius:22,boxShadow:`0 0 ${18+14*Math.sin(frame/5)}px ${C.teal}`,pointerEvents:'none'}}/>}
      <PointerCursor frame={frame} from={[560,1010]} to={BTN} start={16} end={34} pressAt={34}/>
      <Ripple frame={frame} start={34} x={BTN[0]} y={BTN[1]}/>
      <Confetti frame={frame} start={44} x={BTN[0]} y={BTN[1]}/>
    </>}
  </>:<>
    <div style={{position:'absolute',top:235,left:76,right:110}}>
      <KineticText text={slide.title} frame={frame} start={2} stagger={5} style={{fontFamily:KHMER,fontWeight:700,fontSize:slide.title.length>28?42:48,lineHeight:1.6}}/>
      <div style={{fontSize:27,color:C.teal,marginTop:6,fontWeight:800,opacity:p01(frame,10,24)}}>{slide.english}</div>
    </div>
    <div style={{position:'absolute',top:435,left:76,right:110,height:485,padding:22,boxSizing:'border-box',borderRadius:26,border:'1px solid #ffffff25',background:'#0b2548cc'}}>
      <TeachingVisualV2 slide={slide} frame={frame} frames={frames} cueIndex={cueIndex} cueStartFrame={cueStartFrame}/>
    </div>
    <div style={{position:'absolute',left:60,top:950,width:390,height:390}}><AnimatedPresenter identity={ID_IMG} poseSheet={POSES} event={event}/></div>
    <div style={{position:'absolute',left:485,top:990,width:475,opacity:p01(frame,8,22)}}>
      <div style={{fontSize:20,letterSpacing:2,color:C.amber,marginBottom:12,fontWeight:800}}>COURSE HIGHLIGHT</div>
      <div style={{fontSize:31,fontWeight:800,lineHeight:1.35}}>{slide.takeaway}</div>
      <div style={{fontSize:22,color:C.dim,lineHeight:1.55,marginTop:14}}>{slide.note}</div>
    </div>
  </>;
  return <AbsoluteFill style={{opacity:enter}}>
    <AbsoluteFill style={{transform:`scale(${push})`,transformOrigin:'50% 45%'}}>{content}</AbsoluteFill>
    <SceneWipe frame={frame}/>
  </AbsoluteFill>;
};

export const WebsiteDevelopmentWithAIPromoV2:React.FC=()=>{
  const f=useCurrentFrame();
  const active=segments.find(sg=>f>=sg.start&&f<sg.start+sg.frames)??segments[segments.length-1];
  const local=(f-active.start)/FPS;
  const inSeg=f<active.start+active.frames;
  const cue=inSeg?active.cues.find((c,i)=>local>=c.start&&(i===active.cues.length-1||local<active.cues[i+1].start)):undefined;
  const progress=cue?Math.min(1,Math.max(0,(local-cue.start)/Math.max(.1,cue.end-cue.start))):0;
  const n=segments.indexOf(active)+1;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 60% 30%,#113b57 0%,#0b254c 40%,#06152f 100%)',fontFamily:FONT,color:C.text}}>
    <AuroraBackground frame={f}/>
    <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(#ffffff03 1px,transparent 1px),linear-gradient(90deg,#ffffff03 1px,transparent 1px)',backgroundSize:'90px 90px'}}/>
    <CodeParticles frame={f}/>
    <Vignette/>
    <div style={{position:'absolute',left:76,right:110,top:170,display:'flex',justifyContent:'space-between',color:C.dim,fontSize:21,letterSpacing:2,fontWeight:800}}><span>DATA INSIGHT CAMBODIA · WEBSITE DEV WITH AI</span><span>{String(n).padStart(2,'0')} / {String(segments.length).padStart(2,'0')}</span></div>
    {segments.map((sg,i)=><Sequence key={sg.id} from={sg.start} durationInFrames={sg.frames+(i===segments.length-1?tailFrames:0)}>
      <Scene slide={slides[i]} index={i} start={sg.start} frames={sg.frames}/>
      {/* Effect 18: soft tap sound on every scene change */}
      <Sequence from={0} durationInFrames={20}><Audio src={staticFile('audio/tap.wav')} volume={.22}/></Sequence>
    </Sequence>)}
    {/* click sound when the simulated Join button is pressed */}
    <Sequence from={segments[segments.length-1].start+34} durationInFrames={20}><Audio src={staticFile('audio/tap.wav')} volume={.35}/></Sequence>
    {cue&&<div style={{position:'absolute',top:1390,left:76,right:120,padding:'22px 28px',minHeight:145,boxSizing:'border-box',borderRadius:24,border:'1px solid #ffffff28',background:'#030d23ee'}}><KaraokeCaption text={cue.text} progress={progress}/></div>}
    <BrandPill frame={f}/>
    <div style={{position:'absolute',left:76,right:120,top:1635,height:4,background:'#ffffff18'}}><div style={{height:4,width:`${f/durationInFrames*100}%`,background:`linear-gradient(90deg,${C.teal},${C.amber})`}}/></div>
    <Audio src={staticFile(AUDIO)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(p01(f,0,30),1-p01(f,durationInFrames-45,durationInFrames))}/>
  </AbsoluteFill>;
};


