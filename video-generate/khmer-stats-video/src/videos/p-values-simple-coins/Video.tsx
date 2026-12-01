import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame,interpolate,spring} from 'remotion';
import narration from './narration.json';
import slides from './slides.json';
import {FONT,KHMER,C} from '../../theme';
import {AnimatedPresenter} from '../../presenter/Presenter';
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
let at=0;
export const scenes=narration.segments.map((s,i)=>{const frames=Math.ceil(((s as {durationSeconds?:number}).durationSeconds??20)*30),start=at;at+=frames;return {...s,...slides[i],start,frames};});
export const durationInFrames=at+45;
export const parts=[1,2].map(n=>{const ss=scenes.filter(s=>s.part===n),start=ss[0].start,last=ss[ss.length-1];return {n,start,frames:last.start+last.frames-start+(n===2?45:0)};});
const Coin:React.FC<{head:boolean;delay:number;f:number}>=({head,delay,f})=>{const p=spring({frame:f-delay,fps:30,config:{damping:16}});return <div style={{width:118,height:118,borderRadius:70,background:head?'#f8c35b':'#55d6ca',border:'7px solid #ffffff50',display:'grid',placeItems:'center',color:'#092039',fontWeight:900,fontSize:48,transform:`translateY(${(1-p)*-80}px) rotateY(${(1-p)*540}deg)`,opacity:clamp(p)}}>{head?'H':'T'}</div>;};
const Visual:React.FC<{i:number;step:number;f:number}>=({i,step,f})=>{
 const text=(s:string,size=42)=><div style={{fontSize:size,fontWeight:800,lineHeight:1.6,textAlign:'center',fontFamily:KHMER}}>{s}</div>;
 if(i===0||i===1)return <><div style={{display:'flex',gap:70,justifyContent:'center',marginBottom:35}}><Coin head delay={0} f={f}/><Coin head={false} delay={8} f={f}/></div>{text(i===0?'ក្បាល 50%  ·  កន្ទុយ 50%':'H0៖ កាក់ស្មើ')}{text(i===0?'តើទិន្នន័យប្រាប់អ្វី?':'H1៖ កាក់មិនស្មើ',32)}{i===1&&step>=2&&text('ការបោះនីមួយៗឯករាជ្យ',28)}</>;
 if(i===2)return <><div style={{display:'flex',gap:18,justifyContent:'center',marginBottom:45}}>{[0,1,2,3,4].map(k=><Coin key={k} head delay={k*16} f={f}/>)}</div>{text('5 / 5 ក្បាល')}{step>=1&&text('ចម្លែក ≠ បញ្ជាក់ថាមិនស្មើ',32)}</>;
 if(i===3||i===4||i===5)return <><div style={{display:'grid',gridTemplateColumns:'repeat(8,1fr)',gap:9,marginBottom:25}}>{Array.from({length:32},(_,k)=>{const extreme=k===0||k===31;return <div key={k} style={{background:i>=4&&extreme?'#f8c35b':'#163954',color:i>=4&&extreme?'#092039':'#b8cfdf',borderRadius:10,padding:'13px 2px',fontSize:19,fontWeight:800,textAlign:'center',opacity:clamp((f-k*2)/12),transform:`scale(${i>=4&&extreme?1.04:1})`}}>{k.toString(2).padStart(5,'0').replace(/0/g,'H').replace(/1/g,'T')}</div>;})}</div>{text(i===3?'2 × 2 × 2 × 2 × 2 = 32':i===4?'HHHHH  +  TTTTT':'2 ÷ 32 = 0.0625',i===3?37:43)}{text(i===3?'៣២ របៀប · ឱកាសស្មើគ្នា':i===4?'ខ្លាំងស្មើគ្នា ទាំងពីរទិស':'= 6.25%',30)}</>;
 if(i===6)return <>{text('កំណត់ α = 0.05 ទុកមុន',32)}<div style={{margin:'32px 0',padding:26,border:'2px solid #f8c35b',borderRadius:22}}>{text('0.0625 > 0.05',58)}</div>{step>=1&&text('មិនបដិសេធ H0',43)}{step>=2&&text('ភស្តុតាងមិនទាន់គ្រប់គ្រាន់',30)}</>;
 return <>{text('P-Value មានន័យអ្វី?',37)}{['A · ឱកាសដែល H0 ពិត','B · ឱកាសលទ្ធផលខ្លាំងបែបនេះ បើ H0 ពិត'].map((s,k)=><div key={k} style={{marginTop:22,padding:25,borderRadius:20,background:step>=1&&k===1?'#12675e':'#153551',border:`2px solid ${step>=1&&k===1?'#55d6ca':'#ffffff25'}`,fontFamily:KHMER,fontSize:30,lineHeight:1.6}}>{s}{step>=1&&k===1?' ✓':''}</div>)}</>;
};
const Scene:React.FC<{i:number}>=({i})=>{const f=useCurrentFrame(),s=scenes[i];const cues=s.cues as {start:number;end:number;text:string}[];const step=Math.max(0,cues.reduce((found,c,j)=>f>=c.start*30?j:found,-1));const cf=f-(cues[step]?.start??0)*30;
 const event={headMotion:'subtle' as const,layout:'split_left' as const,id:s.id,startFrame:0,endFrame:s.frames,behavior:step===0?'asking_question' as const:step===1?'pointing_right' as const:'explaining' as const,expression:step===0?'curious' as const:'confident' as const};
 return <AbsoluteFill style={{opacity:clamp(f/10)}}>
 <div style={{position:'absolute',top:170,left:76,right:120,color:C.amber,fontSize:24,fontWeight:800}}>P-VALUES MADE SIMPLE · PART {s.part}/2</div>
 <div style={{position:'absolute',top:230,left:76,right:110,fontFamily:KHMER,fontSize:46,fontWeight:850,lineHeight:1.5}}>{s.title}</div>
 <div style={{position:'absolute',top:395,left:76,right:110,color:C.teal,fontFamily:KHMER,fontSize:28}}>{i===7 ? 'តើចម្លើយមួយណាត្រឹមត្រូវ?' : s.key}</div>
 <div style={{position:'absolute',left:76,right:110,top:485,minHeight:460,padding:28,boxSizing:'border-box',transform:`scale(${1+.06*(1-clamp(f/18))})`,transformOrigin:'center',background:'#0c2842',border:'1px solid #ffffff25',borderRadius:28}}><Visual i={i} step={step} f={f}/></div>
 <div style={{position:'absolute',left:60,top:1030,width:365,height:365}}><AnimatedPresenter identity="images/my-profile.jpg" poseSheet="presenter/presenter-poses-v2.png" event={event}/></div>
 <div style={{position:'absolute',left:460,right:120,top:1080,fontFamily:KHMER,fontSize:28,lineHeight:1.7,color:C.teal}}>{['គំនិតដើម','មើលទិន្នន័យ','វាយតម្លៃភស្តុតាង'].map((t,k)=><div key={t} style={{marginBottom:14,opacity:step>=k?1:.3,transform:`translateX(${step===k?(1-clamp(cf/12))*15:0}px)`}}>✓ {t}</div>)}</div>
 </AbsoluteFill>;
};
export const SimplePValues:React.FC=()=>{const f=useCurrentFrame(),s=scenes.find(s=>f>=s.start&&f<s.start+s.frames)??scenes[7];const cue=(s.cues as {start:number;end:number;text:string}[]).find(c=>f-s.start>=c.start*30&&f-s.start<c.end*30+5);const p=parts[s.part-1];return <AbsoluteFill style={{background:'radial-gradient(ellipse at 60% 25%,#123c52,#06172e 75%)',color:'#f3f7fc',fontFamily:FONT}}>
 {scenes.map((s,i)=><Sequence key={s.id} from={s.start} durationInFrames={s.frames+(i===7?45:0)}><Scene i={i}/></Sequence>)}
 {cue&&<div style={{position:'absolute',left:76,right:120,top:1410,padding:'22px 26px',background:'#041022ee',borderRadius:22,fontFamily:KHMER,fontSize:32,lineHeight:1.65,textAlign:'center'}}>{cue.text}</div>}
 <div style={{position:'absolute',left:76,right:120,top:1690,fontSize:19,color:'#b8cfdf'}}>ILLUSTRATIVE EXAMPLE · H = HEADS · T = TAILS</div>
 <Audio src={staticFile('audio/p-values-simple-coins/narration.wav')}/><Audio loop src={staticFile('audio/music-bed.mp3')} volume={.06*Math.min(clamp((f-p.start)/30),clamp((p.start+p.frames-f)/30))}/>
 </AbsoluteFill>;};


