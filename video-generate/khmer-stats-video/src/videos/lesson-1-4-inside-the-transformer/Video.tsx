import React from 'react';
import {AbsoluteFill,Audio,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT,KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId='Lesson14InsideTheTransformer';
export const title='Inside the Transformer';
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
const slug='lesson-1-4-inside-the-transformer';
const lime='#daff7b', lilac='#cbb3ff', ink='#f8efff', dim='#d0bee6';
const rise=(f:number,n=20)=>1-(1-interpolate(f,[0,n],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}))**3;
const box:React.CSSProperties={border:'2px solid #9570ba',borderRadius:27,background:'#261b3e',padding:'24px 25px',position:'relative',overflow:'hidden'};
const row:React.CSSProperties={display:'flex',alignItems:'center',gap:12};
const Label:React.FC<{children:React.ReactNode;active?:boolean}>=({children,active=true})=><div style={{
  flex:1,textAlign:'center',border:`1px solid ${active?lime:'#80659b'}`,background:active?'#3d4937':'#2d2245',
  color:active?lime:dim,borderRadius:13,padding:'9px 11px',fontSize:26,fontWeight:800,lineHeight:1.45,
}}>{children}</div>;
const tag:React.CSSProperties={fontFamily:FONT,fontSize:23,color:lilac,fontWeight:800,letterSpacing:1};

const Transit:React.FC<{beat:number;f:number;intro?:boolean}>=({beat,f,intro=false})=>{
  const stop=intro?Math.min(4,Math.floor(f/30)):beat;
  const t=rise(intro ? f >= 150 ? 30 : f%30 : f,23);
  return <div style={{...box,height:278}}>
    <div style={tag}>{intro?'TRANSLATION LINE':'MACHINE TRANSLATION · 2017 · ឧទាហរណ៍បង្ហាញ'}</div>
    <div style={{position:'absolute',left:75,right:75,top:132,height:5,background:'#9874c2'}} />
    {['Input','Encoder','Vectors','Decoder','Output'].map((label,i)=><div key={label} style={{
      position:'absolute',width:135,left:`calc(${8+i*21}% - 58px)`,top:103,textAlign:'center',fontFamily:FONT,
      color:stop>=i?lime:dim,fontWeight:800,fontSize:24,
    }}>
      <div style={{margin:'12px auto 13px',width:28,height:28,background:stop>=i?lime:'#3b2d55',border:`3px solid ${stop>=i?lime:lilac}`,borderRadius:'50%'}}/>
      {label}
    </div>)}
    <div style={{position:'absolute',left:`calc(${8+21*Math.max(0,stop-1+t)}% - 25px)`,top:89,width:42,height:22,
      borderRadius:6,background:lilac,boxShadow:'0 0 12px #cbb3ff77',opacity:stop>0?1:0}} />
    <div style={{position:'absolute',left:27,right:27,bottom:20,color:ink,fontSize:27,fontWeight:700}}>
      {intro?'Encoder → Decoder':stop<2?'Good morning':stop===2?'Vectors · តំណាងពាក្យតាមបរិបទ':stop===3?'Vectors + អត្ថបទដែលបានបង្កើតរួច':'អរុណសួស្ដី'}
    </div>
  </div>;
};

const Visual:React.FC<{scene:number;beat:number;f:number;local:number;tail:number}>=({scene,beat,f,local,tail})=>{
  const t=rise(f,23);
  if(scene<2)return <Transit beat={beat} f={scene===0?local:f} intro={scene===0}/>;
  if(scene===2){
    const drawn=beat>1?1:beat===1?t:0;
    return <div style={{...box,transform:`scale(${.9+.1*rise(local,24)})`}}>
      <div style={tag}>SELF-ATTENTION · ឧទាហរណ៍បង្ហាញ</div>
      <div style={{...row,justifyContent:'space-between',fontFamily:FONT,fontSize:31,fontWeight:800,marginTop:23}}>
        {['She','deposited','cash','at the','bank'].map((word,i)=><span key={word} style={{
          background:drawn>0&&[1,2,4].includes(i)?'#404736':'#33264d',color:drawn>0&&[1,2,4].includes(i)?lime:ink,
          borderRadius:9,padding:'8px 10px',
        }}>{word}</span>)}
      </div>
      <svg viewBox="0 0 800 108" width="100%" height="105">
        <path d="M214 7 Q350 150 744 17 M405 7 Q510 105 744 17" pathLength={1}
          strokeDasharray={1} strokeDashoffset={1-drawn} stroke={lilac} strokeWidth="5" fill="none" />
      </svg>
      <div style={{fontSize:24,color:lime,opacity:drawn}}>តម្រុយបញ្ជាក់ថា bank សំដៅលើធនាគារ</div>
    </div>;
  }
  if(scene===3)return <div style={box}>
    <div style={{...row,alignItems:'stretch'}}>
      {[['BERT','Encoder','She [MASK] cash','Text Classification'],['GPT','Decoder','She deposited …','Text Generation']].map(([name,part,ex,task],i)=><div key={name} style={{
        flex:1,border:`2px solid ${(beat<2)===(i===0)?lime:'#80659b'}`,borderRadius:17,padding:'13px 15px',
        fontFamily:FONT,opacity:i===1&&beat<2?.5:1,transform:`translateY(${(1-rise(local-i*8))*22}px)`,
      }}>
        <div style={{fontSize:36,fontWeight:800,color:i===0?lime:lilac}}>{name}</div>
        <div style={{fontSize:23,color:dim}}>{part}</div>
        <div style={{fontSize:25,fontWeight:800,marginTop:12}}>{ex}</div>
        <div style={{fontSize:20,color:i===0?lime:lilac,marginTop:12}}>{task}</div>
      </div>)}
    </div>
    <div style={{marginTop:14,color:lilac,fontSize:25}}>{beat<2?'Masked Word Prediction':beat===2?'Encoder / Decoder':'Next-Token Prediction'}</div>
  </div>;
  if(scene===4)return <div style={box}>
    <div style={tag}>{beat<2?'ZERO-SHOT':'FEW-SHOT'} · SIMULATED PROMPT</div>
    {beat>=2&&<div style={{marginTop:11,padding:'8px 13px',borderRadius:12,background:'#3a2a59',color:dim,fontSize:24,opacity:t}}>
      Hello → សួស្ដី<br/>Good night → រាត្រីសួស្ដី
    </div>}
    <div style={{marginTop:13,padding:'9px 14px',borderRadius:12,background:'#424b39',color:lime,fontSize:28,fontWeight:700,
      transform:`translateY(${(1-t)*13}px)`,opacity:.4+.6*t}}>Translate “Good morning” into Khmer.</div>
    <div style={{marginTop:12,color:dim,fontSize:23}}> {beat<2?'សំណើដោយគ្មានគូឧទាហរណ៍':'គូឧទាហរណ៍ + សំណើដដែល'} </div>
  </div>;
  return <div style={box}>
    {beat<3?<div style={{...row,alignItems:'stretch'}}>
      <Label active={beat!==2}>Transformer<br/>{beat>0?'Computer Vision':''}</Label>
      <Label active={beat!==1}>LLM<br/>{beat===2?'Recurrent / Convolutional':''}</Label>
    </div>:<>
      <div style={tag}>QUICK CHECK · ORIGINAL TRANSFORMER</div>
      <div style={{...row,marginTop:18}}><Label active={false}>Encoder</Label><Label active={tail>=42}>{tail>=42?'✓ ':''}Decoder</Label></div>
      <div style={{marginTop:14,color:lime,fontSize:25,opacity:rise(tail-42)}}>✓ បង្កើតអត្ថបទចេញ</div>
    </>}
  </div>;
};

const heads=['តើ Transformer បកប្រែដោយរបៀបណា?','តាមដានការបកប្រែ','តើ Self-Attention ប្រើបរិបទដូចម្តេច?',
  'BERT និង GPT','ឧទាហរណ៍នៅក្នុង Prompt','Transformer និង LLM'];
const notes=['ផ្លូវបកប្រែដើម','Encoder → Decoder','ពាក្យផ្សេងអាចផ្ដល់តម្រុយ','ផ្លូវពីរដែលមានតួនាទីខុសគ្នា','សំណើដូចគ្នា · បរិបទខុសគ្នា','សាកជ្រើសផ្នែកដែលបង្កើតអត្ថបទ'];
export const Lesson14InsideTheTransformer:React.FC=()=>{
  const frame=useCurrentFrame();
  const index=scenes.findIndex((s,i)=>frame<s.end||i===scenes.length-1);
  const s=scenes[index],local=frame-s.start,seconds=local/fps;
  const beat=Math.max(0,s.cues.findIndex((_,i)=>seconds<(s.cues[i+1]?.start??Infinity)));
  const cue=s.cues[beat],f=local-(cue?.start??0)*fps;
  const cap=cue&&seconds>=cue.start&&seconds<cue.end?cue.text:'';
  const poses:Behavior[]=['asking_question','pointing_right','pointing_left','explaining','thinking','call_to_action'];
  const leftward=index===2;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 25% 32%,#412662,#251638 54%,#160f26)',color:ink,fontFamily:KHMER}}>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{position:'absolute',opacity:.22}}>
      <path d="M0 650 H62 Q130 650 130 714 V980 Q130 1048 198 1048 H1000 M1080 295 H933 Q879 295 879 240 V80 M1080 1470 H914 Q850 1470 850 1534 V1920" stroke={lilac} fill="none" strokeWidth="3" strokeDasharray="11 15" />
      <circle cx="130" cy="980" r="11" fill={lime}/><circle cx="879" cy="240" r="11" fill={lilac}/>
    </svg>
    <div style={{position:'absolute',top:163,left:76,right:115,display:'flex',justifyContent:'space-between',...tag}}>
      <span style={{color:lime}}>Lesson 1.4</span><span>TRANSFORMER TRANSIT</span>
    </div>
    <div style={{position:'absolute',top:233,left:76,right:112,opacity:.35+.65*rise(local),transform:`translateX(${(1-rise(local))*24}px)`}}>
      <div style={{fontSize:index===0?57:50,lineHeight:1.55,fontWeight:800}}>{heads[index]}</div>
      {index===0&&<div style={{...tag,fontSize:35,letterSpacing:0,color:lime}}>{title}</div>}
      {index!==0&&<div style={{...tag,marginTop:9}}>STATION / {String(index).padStart(2,'0')}</div>}
    </div>
    <div style={{position:'absolute',top:index===0?457:429,left:76,right:116}}>
      <Visual scene={index} beat={beat} f={f} local={local} tail={frame-s.end}/>
    </div>
    <div style={{position:'absolute',left:leftward?568:index===0?444:84,top:index===0?777:867,width:index===0?501:408,height:index===0?501:408,
      opacity:index===0?.4+.6*rise(local-8):1,transform:`translateY(${index===0?(1-rise(local-8))*24:0}px)`}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id:s.id,behavior:poses[index],expression:index===0?'curious':index===4?'thoughtful':index===5?'happy':'confident',
        headMotion:'subtle',layout:leftward?'split_right':'split_left',startFrame:s.start,endFrame:s.end,
      }}/>
    </div>
    <div style={{position:'absolute',top:index===0?942:994,left:leftward||index===0?82:518,width:index===0?310:424,paddingLeft:14,
      borderLeft:`5px solid ${lime}`,color:lime,fontSize:34,fontWeight:800,lineHeight:1.6}}>{notes[index]}</div>
    {cap&&<div style={{position:'absolute',top:1325,left:76,right:115,padding:'16px 25px',border:'1px solid #9874c2',
      borderRadius:17,background:'#160f28',fontSize:35,lineHeight:1.6,textAlign:'center'}}>{cap}</div>}
    <div style={{position:'absolute',top:1589,left:76,right:115,display:'flex',justifyContent:'space-between',borderTop:'3px solid #9874c2'}}>
      {scenes.map((scene,i)=><div key={scene.id} style={{width:16,height:16,marginTop:-10,borderRadius:'50%',background:i<=index?lime:'#62527c'}}/>)}
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(rise(frame,30),rise(durationInFrames-frame,45))}/>
  </AbsoluteFill>;
};
