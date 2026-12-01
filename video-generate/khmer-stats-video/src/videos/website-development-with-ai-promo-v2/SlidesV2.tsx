import React from 'react';
import {Img,spring,staticFile} from 'remotion';
import {C,FONT,KHMER} from '../../theme';
import {Slide,HANDS_ON_PCT,TOTAL_WEEKS,TOTAL_SESSIONS,POSTER_HOURS,START_DATE} from '../website-development-with-ai-promo/config';
import {TeachingVisual} from '../website-development-with-ai-promo/Slides';
import {CountUp,ProgressRing,Shine,p01} from './Effects';

const pop=(f:number,a:number)=>spring({frame:Math.max(0,f-a),fps:30,config:{damping:13}});

type P={slide:Slide;frame:number;frames:number;cueIndex:number;cueStartFrame:number};

// Effects 10 + 12: poster floats in 3D; roadmap connector line draws itself and nodes light up.
const PosterRoadmap:React.FC<P>=({frame,frames})=>{
  const stages=[
    ['១. រៀបចំផែនការ','Plan & Brief','LO1–LO2',C.teal],
    ['២. មាតិកា & AI','Brand & AI Assets','LO3–LO6',C.sky],
    ['៣. បង្កើតគេហទំព័រ','HTML/CSS & JS','LO7–LO12',C.violet],
    ['៤. ដាក់ឱ្យដំណើរការ','QA & Live URL','LO13–LO16',C.amber],
  ] as const;
  const lineP=p01(frame,6,Math.round(frames*.8));
  const active=Math.min(3,Math.floor(lineP*4.0));
  return <div style={{height:'100%',display:'flex',gap:20,alignItems:'center'}}>
    <div style={{width:365,height:'100%',perspective:900}}>
      <Shine frame={frame} start={14} style={{width:'100%',height:'100%',borderRadius:20,border:`2.5px solid ${C.teal}`,background:'#ffffff',boxShadow:`0 0 30px ${C.teal}40`,transform:`rotateY(${Math.sin(frame/28)*9}deg) rotateX(${Math.cos(frame/34)*3}deg) translateY(${Math.sin(frame/20)*4}px)`}}>
        <Img src={staticFile('images/website-dev-ai-poster.jpg')} style={{width:'100%',height:'100%',objectFit:'contain'}}/>
      </Shine>
    </div>
    <div style={{flex:1,height:'100%',position:'relative'}}>
      <div style={{fontSize:18,fontWeight:800,color:C.amber,letterSpacing:1.5,height:44}}>ROADMAP · FROM IDEA TO PUBLISHED WEBSITE</div>
      <div style={{position:'absolute',left:11,top:78,width:4,height:292,background:'#ffffff1f',borderRadius:2}}/>
      <div style={{position:'absolute',left:11,top:78,width:4,height:292*lineP,background:`linear-gradient(${C.teal},${C.amber})`,borderRadius:2}}/>
      <div style={{display:'flex',flexDirection:'column',gap:10,marginTop:0}}>
        {stages.map(([kh,en,lo,col],i)=>{
          const s=pop(frame,4+i*9),on=i<=active;
          return <div key={en} style={{display:'flex',alignItems:'center',gap:12,opacity:s,transform:`translateX(${(1-s)*40}px)`}}>
            <div style={{width:26,height:26,borderRadius:13,background:on?col:'#0b2548',border:`3px solid ${col}`,boxShadow:on?`0 0 14px ${col}`:'none',flexShrink:0,zIndex:2}}/>
            <div style={{flex:1,padding:'9px 14px',borderRadius:16,border:`2px solid ${on?col:'#ffffff22'}`,background:on?col+'18':'#ffffff06',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <div>
                <div style={{fontFamily:KHMER,fontWeight:700,fontSize:22,lineHeight:1.5,color:on?col:C.text}}>{kh}</div>
                <div style={{fontSize:17,fontWeight:800,color:C.dim}}>{en}</div>
              </div>
              <div style={{padding:'5px 10px',borderRadius:10,background:col+'28',border:`1.5px solid ${col}`,fontSize:16,fontWeight:800,color:col}}>{lo}</div>
            </div>
          </div>;
        })}
      </div>
    </div>
  </div>;
};

// Effects 8 + 9 + 13: counting ring and a checklist whose ticks pop in one by one (items from the official poster).
const HandsOnV2:React.FC<P>=({frame,frames})=>{
  const items=[
    'បង្កើតមាតិកា និងរូបភាពដោយប្រើ AI',
    'អភិវឌ្ឍគេហទំព័រ Responsive',
    'បន្ថែមមុខងារអន្តរកម្ម (Interactive)',
    'សាកល្បង និងដាក់ឱ្យដំណើរការ',
    'រៀបចំផែនការគេហទំព័រ',
  ];
  const ring=p01(frame,4,40),step=Math.max(8,Math.round(frames*.15));
  return <div style={{height:'100%',display:'flex',gap:22,alignItems:'center'}}>
    <div style={{width:230,display:'flex',flexDirection:'column',alignItems:'center',gap:12}}>
      <ProgressRing pct={HANDS_ON_PCT} progress={ring} size={210} color={C.amber}>
        <CountUp to={HANDS_ON_PCT} frame={frame} start={4} dur={36} suffix="%" style={{fontFamily:FONT,fontSize:60,fontWeight:800,color:C.text}}/>
        <div style={{fontSize:17,fontWeight:800,color:C.amber,letterSpacing:1.5}}>HANDS-ON</div>
      </ProgressRing>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:23,lineHeight:1.5,color:C.amber,textAlign:'center'}}>ការអនុវត្តផ្ទាល់</div>
      <div style={{fontSize:16,fontWeight:800,color:C.dim,textAlign:'center'}}>Weeks 1–3 · LO1–LO6</div>
    </div>
    <div style={{flex:1,display:'flex',flexDirection:'column',gap:11}}>
      <div style={{fontSize:18,fontWeight:800,color:C.teal,letterSpacing:1.5}}>អ្វីដែលអ្នកនឹងបង្កើត · WHAT YOU WILL BUILD</div>
      {items.map((t,i)=>{
        const at=14+i*step,s=pop(frame,at);
        return <div key={t} style={{display:'flex',alignItems:'center',gap:14,padding:'10px 14px',borderRadius:16,border:`2px solid ${s>.5?C.teal+'aa':'#ffffff22'}`,background:s>.5?'#2dd4bf14':'#ffffff06'}}>
          <div style={{width:34,height:34,borderRadius:17,background:s>.5?C.teal:'#ffffff1f',display:'flex',alignItems:'center',justifyContent:'center',transform:`scale(${.6+.4*s})`,fontSize:22,fontWeight:800,color:'#041226',flexShrink:0}}>{s>.5?'✓':''}</div>
          <div style={{fontFamily:KHMER,fontWeight:700,fontSize:22,lineHeight:1.5,color:C.text}}>{t}</div>
        </div>;
      })}
    </div>
  </div>;
};

// Effects 8 + 11 + 16: counting numbers, shine sweep, pulsing start-date card.
const ScheduleV2:React.FC<P>=({frame})=>{
  const pulse=1+.025*Math.sin(frame/6);
  const base:React.CSSProperties={padding:'18px 20px',borderRadius:22,display:'flex',flexDirection:'column',justifyContent:'center'};
  const card=(i:number,col:string,extra?:React.CSSProperties):React.CSSProperties=>({...base,border:`2.5px solid ${col}`,background:col+'16',boxShadow:`0 0 24px ${col}26`,transform:`scale(${(.86+.14*pop(frame,4+i*8))*(extra?.transform?1:1)})`,opacity:pop(frame,4+i*8)});
  return <div style={{height:'100%',display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
    <Shine frame={frame} start={20} style={card(0,C.teal)}>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.5,color:C.teal}}>រយៈពេលសិក្សា</div>
      <div style={{fontFamily:FONT,fontSize:50,fontWeight:800,color:C.text}}><CountUp to={POSTER_HOURS} frame={frame} start={6} suffix=" HOURS"/></div>
      <div style={{fontSize:18,fontWeight:700,color:C.dim}}><CountUp to={TOTAL_SESSIONS} frame={frame} start={10}/> sessions · <CountUp to={TOTAL_WEEKS} frame={frame} start={12}/> weeks</div>
    </Shine>
    <Shine frame={frame} start={30} style={card(1,C.sky)}>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.5,color:C.sky}}>កម្រិតសិក្សា</div>
      <div style={{fontFamily:FONT,fontSize:34,fontWeight:800,color:C.text,marginTop:4}}>BEGINNER LEVEL</div>
      <div style={{fontSize:18,fontWeight:700,color:C.dim,marginTop:4}}>No coding experience required</div>
    </Shine>
    <Shine frame={frame} start={40} style={{...card(2,C.amber),transform:`scale(${(.86+.14*pop(frame,20))*pulse})`}}>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.5,color:C.amber}}>ថ្ងៃចូលរៀន</div>
      <div style={{fontFamily:FONT,fontSize:38,fontWeight:800,color:C.text,marginTop:4}}>{START_DATE.toUpperCase()}</div>
      <div style={{fontSize:18,fontWeight:700,color:C.dim,marginTop:4}}>ONLINE CLASS (Weekday)</div>
    </Shine>
    <Shine frame={frame} start={50} style={card(3,C.violet)}>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.5,color:C.violet}}>លទ្ធផលសិក្សា</div>
      <div style={{fontFamily:FONT,fontSize:50,fontWeight:800,color:C.text}}><CountUp to={16} frame={frame} start={14}/> OUTCOMES</div>
      <div style={{fontSize:18,fontWeight:700,color:C.dim}}>LO1 → LO16 · portfolio & guide</div>
    </Shine>
  </div>;
};

export const TeachingVisualV2:React.FC<P>=(props)=>{
  switch(props.slide.kind){
    case 'posterIntro':return <PosterRoadmap {...props}/>;
    case 'handsOnAI':return <HandsOnV2 {...props}/>;
    case 'scheduleDetails':return <ScheduleV2 {...props}/>;
    default:return <TeachingVisual {...props}/>;
  }
};

