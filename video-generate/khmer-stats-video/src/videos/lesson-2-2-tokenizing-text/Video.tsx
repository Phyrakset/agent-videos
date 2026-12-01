import React from 'react';
import {AbsoluteFill,Audio,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT,KHMER} from '../../theme';
import {PointerCursor,Ripple} from '../website-development-with-ai-promo-v2/Effects';
import narration from './narration.json';

export const compositionId='Lesson22TokenizingText';
export const title='Tokenizing Text: Where Does the Comma Go?';
export const fps=30;
type Cue={start:number;end:number;text:string};
type Segment={id:string;durationSeconds?:number;cues?:Cue[]};
let cursor=0;
const scenes=(narration.segments as Segment[]).map(s=>{
  const start=cursor;
  cursor+=Math.ceil((s.durationSeconds??1)*fps);
  return {...s,start,end:cursor,cues:s.cues??[]};
});
export const durationInFrames=cursor+Math.round(narration.tailSeconds*fps);
const slug='lesson-2-2-tokenizing-text';
const amber='#ffcb61', cream='#fff1ce', ink='#242017', slate='#28271f', dim='#cbb892';
const rise=(f:number,n=20)=>1-(1-interpolate(f,[0,n],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}))**3;
const box:React.CSSProperties={border:'2px solid #af8645',borderRadius:17,background:'#343023',padding:'21px 25px',position:'relative',overflow:'hidden'};
const row:React.CSSProperties={display:'flex',alignItems:'center',gap:13};
const tag:React.CSSProperties={fontFamily:FONT,fontSize:23,color:amber,fontWeight:800,letterSpacing:1.1};
const tile:React.CSSProperties={display:'inline-block',border:'1px solid #d8ac60',background:cream,borderRadius:8,color:ink,
  padding:'9px 14px',fontFamily:FONT,fontSize:31,fontWeight:800};
const original='Hello, Dara.';
const coarse=['Hello,','Dara.'];
const fine=['Hello',',','Dara','.'];

const Press:React.FC<{scene:number;beat:number;f:number;local:number;tail:number}>=({scene,beat,f,local,tail})=>{
  const t=rise(f,25);
  if(scene===0)return <div style={{...box, minHeight:215}}>
    <div style={tag}>RAW TEXT → TOKENS</div>
    <div style={{...row,marginTop:19}}>
      <span style={{...tile,fontSize:47,transform:`translateX(${(1-rise(local,31))*-55}px)`}}>{original}</span>
      <span style={{...tile,background:amber,opacity:beat>=1?1:.3}}>Tokenization</span>
    </div>
    <div style={{marginTop:16,fontSize:25,color:dim,opacity:beat===3?t:0}}>Tokens → Token IDs → Embeddings</div>
  </div>;
  if(scene===1)return <div style={box}>
    <div style={tag}>{beat===0?'THE VERDICT · EDITH WHARTON':'WHITESPACE SPLIT · ឧទាហរណ៍បង្ហាញ'}</div>
    <div style={{...row,marginTop:17}}>
      {(beat===0?['Public Domain']:beat===1?[original]:coarse).map((label,i)=><span key={label} style={{...tile,
        transform:`translateY(${(1-rise(f-i*7))*29}px)`,opacity:.4+.6*rise(f-i*7)}}>{label}</span>)}
    </div>
    {beat>=2&&<div style={{fontSize:25,marginTop:15,color:dim}}>សញ្ញានៅជាប់ពាក្យ</div>}
  </div>;
  if(scene===2)return <div style={box}>
    <div style={tag}>PUNCTUATION SPLIT · ឧទាហរណ៍បង្ហាញ</div>
    <div style={{...row,marginTop:19}}>
      {fine.map((word,i)=><span key={word} style={{...tile,background:i%2?amber:cream,
        transform:`translateY(${i%2?(1-rise(local-i*6,27))*-23:0}px)`,opacity:.5+.5*rise(local-i*6,23)}}>{word}</span>)}
    </div>
    <div style={{marginTop:17,color:dim,fontSize:25,opacity:beat>0?1:0}}>Regular Expression · ? · “ ” · --</div>
  </div>;
  if(scene===3)return <div style={box}>
    <div style={tag}>CAPITALIZATION</div>
    <div style={{...row,marginTop:19}}>
      <span style={{...tile,fontSize:44,transform:`scale(${beat===1?1+.08*Math.sin(t*Math.PI):1})`}}><span style={{background:amber}}>D</span>ara</span>
      <span style={{color:amber,fontSize:36}}>≠</span>
      <span style={{...tile,fontSize:44,opacity:beat>=2?1:.45}}>dara</span>
    </div>
    <div style={{marginTop:15,color:dim,fontSize:25}}>អក្សរធំអាចផ្ដល់តម្រុយអំពីឈ្មោះ និងប្រយោគ</div>
  </div>;
  if(scene===4){
    const pressFrame=beat===1?f-24:beat>1?99:-99;
    const keep=beat>1||beat===1&&pressFrame>=0;
    return <div style={box}>
      <div style={tag}>WHITESPACE POLICY · SIMULATED</div>
      <div style={{...row,position:'relative',marginTop:17}}>
        <span style={{...tile,fontSize:24,background:keep?cream:amber}}>Drop spaces</span>
        <span style={{...tile,fontSize:24,background:keep?amber:cream}}>Keep spaces</span>
        <PointerCursor frame={pressFrame} start={-15} end={0} pressAt={0} from={[350,90]} to={[260,25]}/>
        <Ripple frame={pressFrame} start={0} x={260} y={25}/>
      </div>
      <div style={{...row,marginTop:18}}>{(keep?['Hello',',','␠','Dara','.']:fine).map(label=><span key={label} style={{...tile,background:label==='␠'?amber:cream}}>{label}</span>)}</div>
      <div style={{marginTop:12,color:dim,fontSize:24}}>{keep?'␠ = Whitespace · Indentation អាចមានន័យ':'ចន្លោះទទេត្រូវបានដកចេញ'}</div>
    </div>;
  }
  const reveal=tail>=42;
  return <div style={box}>
    <div style={tag}>QUICK CHECK · THE COMMA</div>
    <div style={{...row,marginTop:19}}>
      <span style={{...tile,opacity:reveal?.46:1}}>[Hello,]</span>
      <span style={{...tile,background:reveal?amber:cream}}>{reveal?'✓ ':''}[Hello] [,]</span>
    </div>
    <div style={{marginTop:15,color:amber,fontSize:25,fontWeight:800,opacity:rise(tail-42)}}>✓ សញ្ញាក្បៀសជា Token ដាច់ដោយឡែក</div>
  </div>;
};
const heads=['តើសញ្ញាក្បៀសទៅណា?','បំបែកតាមចន្លោះទទេ','បំបែកសញ្ញាវណ្ណយុត្តិ','ហេតុអ្វីរក្សា Capitalization?',
  'តើត្រូវរក្សា Whitespace ទេ?','សាករក Token របស់សញ្ញាក្បៀស'];
const notes=['Tokenization · Raw Text ទៅ Tokens','សញ្ញានៅជាប់ពាក្យ','សញ្ញាអាចជា Token ផ្ទាល់ខ្លួន','អក្សរធំផ្ដល់ព័ត៌មាន','ជ្រើសតាមប្រភេទអត្ថបទ','គិតមុនពេលបង្ហាញចម្លើយ'];
export const Lesson22TokenizingText:React.FC=()=>{
  const frame=useCurrentFrame();
  const index=scenes.findIndex((s,i)=>frame<s.end||i===scenes.length-1);
  const s=scenes[index],local=frame-s.start,seconds=local/fps;
  const beat=Math.max(0,s.cues.findIndex((_,i)=>seconds<(s.cues[i+1]?.start??Infinity)));
  const cue=s.cues[beat],f=local-(cue?.start??0)*fps;
  const cap=cue&&seconds>=cue.start&&seconds<cue.end?cue.text:'';
  const right=[0,1,4].includes(index);
  const poses:Behavior[]=['asking_question','pointing_left','pointing_right','thinking','pointing_left','call_to_action'];
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 23% 35%,#534225,#242219 62%,#151610)',color:cream,fontFamily:KHMER}}>
    <AbsoluteFill style={{backgroundImage:'repeating-linear-gradient(0deg,transparent 0 51px,#ffcb6118 52px 53px)'}}/>
    <div style={{position:'absolute',top:162,left:76,right:112,display:'flex',justifyContent:'space-between',...tag}}>
      <span style={{background:amber,color:ink,padding:'5px 12px',borderRadius:7}}>Lesson 2.2</span><span>TYPESETTING PRESS</span>
    </div>
    <div style={{position:'absolute',top:230,left:76,right:112,opacity:.35+.65*rise(local)}}>
      <div style={{fontSize:index===0?60:50,lineHeight:1.5,fontWeight:800}}>{heads[index]}</div>
      <div style={{...tag,marginTop:9,fontSize:index===0?31:22}}>{index===0?title:`PRESS / ${String(index).padStart(2,'0')}`}</div>
    </div>
    <div style={{position:'absolute',top:430,left:76,right:112}}><Press scene={index} beat={beat} f={f} local={local} tail={frame-s.end}/></div>
    <div style={{position:'absolute',left:right?index===0?462:556:86,top:index===0?744:868,width:index===0?479:406,height:index===0?479:406}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id:s.id,behavior:poses[index],expression:index===0?'curious':index===3?'thoughtful':index===5?'happy':'confident',
        headMotion:'subtle',layout:right?'split_right':'split_left',startFrame:s.start,endFrame:s.end,
      }}/>
    </div>
    <div style={{position:'absolute',top:index===0?962:998,left:right?77:520,width:423,paddingLeft:13,
      borderLeft:`5px solid ${amber}`,color:amber,fontSize:33,fontWeight:800,lineHeight:1.55}}>{notes[index]}</div>
    {cap&&<div style={{position:'absolute',top:1326,left:76,right:112,padding:'16px 24px',borderRadius:13,
      border:'1px solid #a28550',background:slate,color:cream,fontSize:35,lineHeight:1.6,textAlign:'center'}}>{cap}</div>}
    <div style={{position:'absolute',top:1593,left:76,right:112,height:4,background:'#ffcb6150'}}>
      <div style={{height:4,width:`${(frame+1)/durationInFrames*100}%`,background:amber}}/>
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(rise(frame,30),rise(durationInFrames-frame,45))}/>
  </AbsoluteFill>;
};
