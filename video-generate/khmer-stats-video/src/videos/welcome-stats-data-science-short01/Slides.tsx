import React from 'react';
import {interpolate,spring} from 'remotion';
import {C,KHMER} from '../../theme';
import {Slide} from './config';

// All charts below are illustrative shapes for teaching; no real dataset or study result is shown.
export const prog=(f:number,a=0,b=30)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const pop=(f:number,a:number)=>spring({frame:Math.max(0,f-a),fps:30,config:{damping:13}});
const colors=[C.teal,C.sky,C.violet,C.amber];

const Panel:React.FC<{color:string;active:boolean;label:string;kh:string;children:React.ReactNode;delay:number;frame:number}>=({color,active,label,kh,children,delay,frame})=>{
  const s=pop(frame,delay);
  return <div style={{flex:1,padding:'20px 18px',borderRadius:22,border:`2px solid ${active?color:'#ffffff22'}`,background:active?color+'14':'#ffffff06',transform:`scale(${.9+.1*s})`,opacity:s,boxShadow:active?`0 0 34px ${color}33`:'none'}}>
    <div style={{fontFamily:KHMER,fontWeight:700,fontSize:29,color:active?color:C.text,lineHeight:1.5}}>{kh}</div>
    <div style={{fontSize:22,fontWeight:800,color:C.dim,marginBottom:8}}>{label}</div>
    {children}
  </div>;
};

const Bars:React.FC<{frame:number}>=({frame})=>{
  const v=[3,5,8,6,4,2];const p=prog(frame,10,40);
  return <svg width="100%" height="300" viewBox="0 0 300 230" aria-label="Illustrative histogram with mean marker">
    <path d="M20 190H290" stroke="#ffffff55" strokeWidth="2"/>
    {v.map((h,i)=><rect key={i} x={30+i*43} y={190-h*20*p} width={34} height={h*20*p} rx={6} fill={C.teal} opacity={.85}/>)}
    <line x1={150} x2={150} y1={20} y2={196} stroke={C.amber} strokeWidth={3} strokeDasharray="7 6" opacity={prog(frame,40,55)}/>
    <text x={158} y={34} fill={C.amber} fontSize={20} fontWeight={800} opacity={prog(frame,40,55)}>mean</text>
    <text x={155} y={222} fill={C.dim} fontSize={17} textAnchor="middle">illustrative data</text>
  </svg>;
};
const SampleDots:React.FC<{frame:number}>=({frame})=>{
  const pick=[2,7,11,16,22,27,31,38];
  return <svg width="100%" height="300" viewBox="0 0 300 230" aria-label="Population with highlighted sample">
    {Array.from({length:40},(_,i)=>{const on=pick.includes(i)&&frame>45;return <circle key={i} cx={30+(i%8)*34} cy={30+Math.floor(i/8)*34} r={on?11:9} fill={on?C.sky:'#ffffff44'} opacity={prog(frame,20+i*.5,32+i*.5)}/>;})}
    <text x={150} y={205} fill={C.sky} fontSize={19} fontWeight={800} textAnchor="middle" opacity={prog(frame,50,65)}>sample → population</text>
  </svg>;
};

const Regression:React.FC<{frame:number}>=({frame})=>{
  const pts=[[30,170],[60,150],[85,160],[110,120],[140,118],[165,95],[190,92],[220,70],[245,62],[270,40]];
  const line=prog(frame,25,60);
  return <svg width="100%" height="270" viewBox="0 0 300 220" aria-label="Illustrative scatter with fitted line">
    <path d="M20 195V15M20 195H290" stroke="#ffffff55" strokeWidth="2"/>
    {pts.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={7} fill={C.sky} opacity={prog(frame,i*2,i*2+10)}/>)}
    <line x1={25} y1={178} x2={25+250*line} y2={178-145*line} stroke={C.amber} strokeWidth={5} strokeLinecap="round"/>
    <text x={160} y={214} fill={C.dim} fontSize={16} textAnchor="middle">x → predict y</text>
  </svg>;
};
const Clusters:React.FC<{frame:number;start:number}>=({frame,start})=>{
  const groups=[[70,70],[220,65],[150,165]];
  const t=prog(frame,start,start+30);
  return <svg width="100%" height="270" viewBox="0 0 300 220" aria-label="Illustrative points forming three groups">
    {Array.from({length:24},(_,i)=>{const g=i%3;const a=i*2.4;const [cx,cy]=groups[g];const x=cx+Math.cos(a)*(18+(i%4)*7),y=cy+Math.sin(a)*(14+(i%4)*6);
      return <circle key={i} cx={x} cy={y} r={7} fill={t>.5?[C.teal,C.violet,C.amber][g]:'#ffffffaa'} opacity={prog(frame,i,i+10)}/>;})}
    {groups.map(([x,y],g)=><circle key={g} cx={x} cy={y} r={48} fill="none" stroke={[C.teal,C.violet,C.amber][g]} strokeWidth={3} strokeDasharray="6 6" opacity={t}/>)}
  </svg>;
};

const Icon:React.FC<{i:number;color:string}>=({i,color})=>{
  const d=[
    'M8 22 L32 10 L56 22 L32 34Z M18 27 V40 C24 46 40 46 46 40 V27',
    'M14 50 V18 H50 V50 M22 26 H42 M22 34 H42 M22 42 H34',
    'M28 12 A14 14 0 1 1 27.9 12 M38 36 L52 50',
    'M12 40 C20 20 44 20 52 40 M40 18 L52 28 L40 38',
  ][i];
  return <svg width="64" height="60" viewBox="0 0 64 60"><path d={d} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
};

export const TeachingVisual:React.FC<{slide:Slide;frame:number;frames:number;cueIndex:number;cueStartFrame:number}>=({slide,frame,frames,cueIndex,cueStartFrame})=>{
  if(slide.kind==='twoBranches'){
    const second=frame>frames*.45;
    return <div style={{display:'flex',gap:18,height:'100%'}}>
      <Panel frame={frame} delay={4} color={C.teal} active={!second} kh="ស្ថិតិពិពណ៌នា" label="Descriptive Stats"><Bars frame={frame}/></Panel>
      <Panel frame={frame} delay={Math.round(frames*.4)} color={C.sky} active={second} kh="ស្ថិតិអនុមាណ" label="Inferential Statistics"><SampleDots frame={frame-Math.round(frames*.4)}/></Panel>
    </div>;
  }
  if(slide.kind==='advanced'){
    const split=Math.round(frames*.55);
    return <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
      <div style={{display:'flex',gap:8,marginBottom:16}}>{['Descriptive','Inferential','Regression','Clustering'].map((t,i)=><div key={t} style={{flex:1,textAlign:'center',fontSize:19,fontWeight:800,padding:'9px 2px',borderRadius:12,color:i<2?C.dim:colors[i],border:`2px solid ${i<2?'#ffffff22':colors[i]}`,background:i<2?'transparent':colors[i]+'15',opacity:prog(frame,i*4,i*4+12)}}>{i<3?`${t} →`:t}</div>)}</div>
      <div style={{display:'flex',gap:18,flex:1}}>
        <Panel frame={frame} delay={8} color={C.amber} active={frame<split} kh="Regression" label="predict a number"><Regression frame={frame-8}/></Panel>
        <Panel frame={frame} delay={split-10} color={C.violet} active={frame>=split} kh="Clustering" label="find groups"><Clusters frame={frame} start={split}/></Panel>
      </div>
    </div>;
  }
  if(slide.kind==='audience'){
    const items=[['សិស្ស','Students'],['និស្សិត','University students'],['អ្នកស្រាវជ្រាវ','Researchers'],['ប្តូរជំនាញ','Career changers']];
    const lit=Math.min(3,Math.floor(frame/Math.max(1,(cueIndex>0?cueStartFrame:frames*.8))*4));
    const toDS=cueIndex>0;
    return <div style={{height:'100%',display:'flex',flexDirection:'column'}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>{items.map(([kh,en],i)=>{const s=pop(frame,4+i*8);const on=toDS||i<=lit;return <div key={en} style={{display:'flex',alignItems:'center',gap:14,padding:'16px 18px',borderRadius:20,border:`2px solid ${on?colors[i]:'#ffffff22'}`,background:on?colors[i]+'14':'#ffffff06',transform:`scale(${.85+.15*s})`,opacity:s}}>
        <Icon i={i} color={colors[i]}/><div><div style={{fontFamily:KHMER,fontWeight:700,fontSize:30,lineHeight:1.8}}>{kh}</div><div style={{fontSize:20,color:C.dim,fontWeight:800}}>{en}</div></div></div>;})}</div>
      <div style={{textAlign:'center',fontSize:46,color:C.amber,marginTop:14,opacity:toDS?1:.25}}>↓</div>
      <div style={{alignSelf:'center',padding:'14px 34px',borderRadius:40,fontSize:36,fontWeight:800,border:`3px solid ${toDS?C.teal:'#ffffff22'}`,color:toDS?C.teal:C.dim,background:toDS?'#2dd4bf18':'transparent',transform:`scale(${toDS?1+.04*Math.sin(frame/8):1})`}}>DATA SCIENCE</div>
    </div>;
  }
  if(slide.kind==='series'){
    const eps=[['ស្ថិតិពិពណ៌នា','Descriptive Statistics'],['ស្ថិតិអនុមាណ','Inferential Statistics'],['Regression','Modeling relationships'],['Clustering','Finding groups']];
    return <div style={{display:'flex',flexDirection:'column',gap:8}}>
      <div style={{fontSize:21,letterSpacing:2,color:C.amber,fontWeight:800}}>TOPICS AHEAD</div>
      {eps.map(([kh,en],i)=>{const s=prog(frame,6+i*10,20+i*10);return <div key={en} style={{display:'flex',alignItems:'center',gap:18,padding:'6px 18px',borderRadius:18,background:'#ffffff08',border:`2px solid ${colors[i]}66`,opacity:s,transform:`translateX(${(1-s)*60}px)`}}>
        <svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill={colors[i]+'30'} stroke={colors[i]} strokeWidth="2"/><path d="M18 14L32 23L18 32Z" fill={colors[i]}/></svg>
        <div style={{flex:1}}><div style={{fontFamily:KHMER,fontWeight:700,fontSize:28,lineHeight:1.75}}>{kh}</div><div style={{fontSize:19,color:C.dim,fontWeight:800}}>{en}</div></div>
      </div>;})}
    </div>;
  }
  if(slide.kind==='simplify'){
    const t=prog(frame,frames*.25,frames*.25+20);
    const labels=[['ងាយៗ','Simple'],['ខ្លីខ្លឹម','Concise'],['ងាយយល់','Easy to understand']];
    return <div style={{height:'100%',display:'flex',flexDirection:'column',alignItems:'center'}}>
      <div style={{position:'relative',width:'100%',height:150}}>
        <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'serif',fontSize:44,color:C.dim,opacity:1-t,filter:`blur(${t*6}px)`,transform:`scale(${1-t*.2})`}}>{'σ² = Σ(xᵢ − x̄)² ⁄ (n − 1)'}</div>
        <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:38,fontWeight:800,color:C.teal,opacity:t}}>Step by step</div>
      </div>
      <div style={{fontSize:42,color:C.amber}}>↓</div>
      <div style={{display:'flex',gap:14,width:'100%',marginTop:12}}>{labels.map(([kh,en],i)=>{const s=pop(frame,frames*.3+i*9);return <div key={en} style={{flex:1,textAlign:'center',padding:'20px 8px',borderRadius:20,border:`2px solid ${colors[i]}`,background:colors[i]+'15',transform:`scale(${.6+.4*s})`,opacity:s}}>
        <div style={{fontFamily:KHMER,fontWeight:700,fontSize:31,lineHeight:1.5,color:colors[i]}}>{kh}</div><div style={{fontSize:19,color:C.dim,fontWeight:800}}>{en}</div></div>;})}</div>
    </div>;
  }
  return null;
};

export const Roadmap:React.FC<{frame:number;active?:number}>=({frame,active})=>{
  const items=['Descriptive','Inferential','Regression','Clustering'];
  return <div style={{display:'flex',alignItems:'center',gap:6}}>{items.map((t,i)=>{const s=pop(frame,10+i*7);const on=active===undefined||active===i;return <React.Fragment key={t}>
    <div style={{flex:1,textAlign:'center',fontSize:21,fontWeight:800,padding:'16px 4px',borderRadius:16,border:`2px solid ${on?colors[i]:'#ffffff22'}`,color:on?colors[i]:C.dim,background:on?colors[i]+'15':'transparent',transform:`scale(${.8+.2*s})`,opacity:s}}>{t}</div>
    {i<3&&<div style={{color:C.dim,fontSize:22,opacity:s}}>→</div>}</React.Fragment>;})}</div>;
};
