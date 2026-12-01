import React from 'react';
import {interpolate} from 'remotion';
import {C,KHMER} from '../../theme';

export const p01=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export const easeOut=(t:number)=>1-Math.pow(1-t,3);
// Deterministic pseudo-random so every render is identical.
export const rnd=(i:number,salt:number)=>{const x=Math.sin(i*12.9898+salt*78.233)*43758.5453;return x-Math.floor(x);};

/** Effect 1: drifting aurora colour orbs. */
export const AuroraBackground:React.FC<{frame:number}>=({frame})=>{
  const orbs=[{c:'#2dd4bf',x:20,y:25,r:560,s:.011},{c:'#60a5fa',x:78,y:40,r:620,s:.008},{c:'#a78bfa',x:45,y:78,r:580,s:.009},{c:'#fbbf24',x:85,y:90,r:400,s:.013}];
  return <div style={{position:'absolute',inset:0,overflow:'hidden'}}>
    {orbs.map((o,i)=>{
      const dx=Math.sin(frame*o.s+i*2)*90,dy=Math.cos(frame*o.s*1.3+i)*110;
      return <div key={i} style={{position:'absolute',left:`${o.x}%`,top:`${o.y}%`,width:o.r,height:o.r,marginLeft:-o.r/2,marginTop:-o.r/2,borderRadius:'50%',background:`radial-gradient(circle,${o.c}38 0%,${o.c}00 68%)`,transform:`translate(${dx}px,${dy}px)`}}/>;
    })}
  </div>;
};

const GLYPHS=['</>','{ }','AI','#','( )','</','HTML','CSS','JS','</p>'];
const GCOL=['#2dd4bf','#60a5fa','#fbbf24','#a78bfa'];
/** Effect 2: low-opacity code glyphs rising behind the content. */
export const CodeParticles:React.FC<{frame:number}>=({frame})=><div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}>
  {Array.from({length:24},(_,i)=>{
    const speed=.6+rnd(i,1)*1.1,period=2100/speed,t=((frame+rnd(i,3)*period)%period)/period;
    return <div key={i} style={{position:'absolute',left:20+rnd(i,2)*980,top:1950-t*2050,fontFamily:'monospace',fontWeight:700,fontSize:22+rnd(i,4)*22,color:GCOL[i%4],opacity:Math.sin(t*Math.PI)*.12}}>{GLYPHS[i%GLYPHS.length]}</div>;
  })}
</div>;

/** Effect 3: soft vignette that focuses the eye on the centre. */
export const Vignette:React.FC=()=><div style={{position:'absolute',inset:0,pointerEvents:'none',background:'radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(2,8,22,.55) 100%)'}}/>;

/** Effect 4: diagonal colour wipe on each scene change. */
export const SceneWipe:React.FC<{frame:number;color?:string}>=({frame,color='#2dd4bf'})=>{
  if(frame>18)return null;
  const t=p01(frame,0,16),x=interpolate(t,[0,1],[-120,120]);
  return <div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}>
    <div style={{position:'absolute',top:0,bottom:0,width:'45%',left:`${x}%`,transform:'skewX(-12deg)',background:`linear-gradient(90deg,transparent,${color}55,${color}bb,${color}55,transparent)`,opacity:1-t*.4}}/>
  </div>;
};

/** Effect 6: words slide up and de-blur one after another. */
export const KineticText:React.FC<{text:string;frame:number;start?:number;stagger?:number;highlight?:string[];highlightColor?:string;style?:React.CSSProperties}>=({text,frame,start=4,stagger=4,highlight=[],highlightColor=C.teal,style})=>{
  const words=text.split(' ');
  return <div style={style}>
    {words.map((w,i)=>{
      const t=easeOut(p01(frame,start+i*stagger,start+i*stagger+12));
      return <span key={i} style={{display:'inline-block',marginRight:'0.28em',opacity:t,transform:`translateY(${(1-t)*26}px)`,filter:`blur(${(1-t)*7}px)`,color:highlight.includes(w)?highlightColor:undefined}}>{w}</span>;
    })}
  </div>;
};

/** Effect 7: caption whose current phrase portion lights up as it is spoken.
 *  Highlighting follows measured phrase progress; it is approximate within a phrase, not word-aligned. */
export const KaraokeCaption:React.FC<{text:string;progress:number}>=({text,progress})=>{
  const words=text.split(' '),n=words.length,active=progress*n;
  return <div style={{fontFamily:KHMER,fontSize:34,lineHeight:1.65,textAlign:'center'}}>
    {words.map((w,i)=>{
      const state=i+1<=active?'done':i<active?'now':'next';
      return <span key={i} style={{display:'inline-block',marginRight:'0.4em',color:state==='done'?'#ffffff':state==='now'?'#fbbf24':'#ffffff8c',transform:state==='now'?'scale(1.06)':'none'}}>{w}</span>;
    })}
  </div>;
};

/** Effect 8: number counts up from zero. */
export const CountUp:React.FC<{to:number;frame:number;start:number;dur?:number;suffix?:string;style?:React.CSSProperties}>=({to,frame,start,dur=28,suffix='',style})=>
  <span style={style}>{Math.round(to*easeOut(p01(frame,start,start+dur)))}{suffix}</span>;

/** Effect 9: circular progress ring. */
export const ProgressRing:React.FC<{pct:number;progress:number;size:number;color:string;children?:React.ReactNode}>=({pct,progress,size,color,children})=>{
  const r=size/2-14,circ=2*Math.PI*r;
  return <div style={{position:'relative',width:size,height:size}}>
    <svg width={size} height={size} style={{transform:'rotate(-90deg)'}}>
      <circle cx={size/2} cy={size/2} r={r} stroke="#ffffff1f" strokeWidth={16} fill="none"/>
      <circle cx={size/2} cy={size/2} r={r} stroke={color} strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ*(1-pct/100*progress)}/>
    </svg>
    <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>{children}</div>
  </div>;
};

/** Effect 11: light sweep across a card. */
export const Shine:React.FC<{frame:number;start:number;children:React.ReactNode;style?:React.CSSProperties}>=({frame,start,children,style})=>{
  const t=p01(frame,start,start+26);
  return <div style={{position:'relative',overflow:'hidden',...style}}>
    {children}
    {t>0&&t<1&&<div style={{position:'absolute',top:0,bottom:0,width:'35%',left:`${-40+t*170}%`,transform:'skewX(-18deg)',background:'linear-gradient(90deg,transparent,#ffffff3d,transparent)',pointerEvents:'none'}}/>}
  </div>;
};

/** Effect 15: confetti burst from a point. */
const CONF=['#2dd4bf','#60a5fa','#fbbf24','#a78bfa','#fb7185','#ffffff'];
export const Confetti:React.FC<{frame:number;start:number;x:number;y:number}>=({frame,start,x,y})=>{
  const t=frame-start;
  if(t<0||t>95)return null;
  return <div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}>
    {Array.from({length:72},(_,i)=>{
      const ang=-Math.PI/2+(rnd(i,1)-.5)*Math.PI*1.3,sp=13+rnd(i,2)*17;
      const px=x+Math.cos(ang)*sp*t*.9,py=y+Math.sin(ang)*sp*t+.5*t*t;
      return <div key={i} style={{position:'absolute',left:px,top:py,width:8+rnd(i,3)*8,height:12+rnd(i,4)*10,background:CONF[i%CONF.length],borderRadius:2,opacity:1-p01(t,62,95),transform:`rotate(${t*(6+rnd(i,5)*26)}deg)`}}/>;
    })}
  </div>;
};

/** Effect 14 (part): click ripple. */
export const Ripple:React.FC<{frame:number;start:number;x:number;y:number}>=({frame,start,x,y})=>{
  const t=p01(frame,start,start+20);
  if(t<=0||t>=1)return null;
  return <div style={{position:'absolute',left:x-70*t,top:y-70*t,width:140*t,height:140*t,borderRadius:'50%',border:'4px solid #ffffff',opacity:1-t,pointerEvents:'none'}}/>;
};

/** Effect 14 (part): on-screen pointer that glides to a target then presses. */
export const PointerCursor:React.FC<{frame:number;from:[number,number];to:[number,number];start:number;end:number;pressAt:number}>=({frame,from,to,start,end,pressAt})=>{
  const t=easeOut(p01(frame,start,end));
  const x=from[0]+(to[0]-from[0])*t,y=from[1]+(to[1]-from[1])*t;
  const press=frame>=pressAt&&frame<pressAt+8?.82:1;
  const show=frame>=start&&frame<pressAt+12;
  if(!show)return null;
  return <svg width="64" height="64" viewBox="0 0 64 64" style={{position:'absolute',left:x-6,top:y-4,transform:`scale(${press})`,filter:'drop-shadow(0 4px 6px rgba(0,0,0,.5))',pointerEvents:'none'}}>
    <path d="M8 4 L8 46 L19 36 L27 54 L35 50 L27 33 L42 33 Z" fill="#ffffff" stroke="#06152f" strokeWidth="3" strokeLinejoin="round"/>
  </svg>;
};

/** Effect 17: brand lower-third pill with pulsing dot. */
export const BrandPill:React.FC<{frame:number}>=({frame})=>{
  const pulse=.55+.45*Math.sin(frame/7);
  return <div style={{position:'absolute',left:76,top:1556,display:'flex',alignItems:'center',gap:12,padding:'8px 20px',borderRadius:30,background:'#030d23d9',border:'1px solid #ffffff2a',fontSize:20,fontWeight:800,letterSpacing:1.5,color:C.text}}>
    <span style={{width:12,height:12,borderRadius:6,background:C.coral,opacity:pulse,boxShadow:`0 0 ${10*pulse}px ${C.coral}`}}/>
    DATA INSIGHT CAMBODIA · ONLINE CLASS · 25 NOV 2026
  </div>;
};


