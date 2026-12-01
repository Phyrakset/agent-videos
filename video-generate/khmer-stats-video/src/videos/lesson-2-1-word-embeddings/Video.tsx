import React from 'react';
import {AbsoluteFill,Audio,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT,KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId='Lesson21WordEmbeddings';
export const title='Word Embeddings: From Words to Vectors';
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
const slug='lesson-2-1-word-embeddings';
const ink='#342b44', violet='#6740a0', plum='#4b2e71', pink='#f1d7ea', cream='#fff9ec', dim='#675970';
const rise=(f:number,n=20)=>1-(1-interpolate(f,[0,n],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}))**3;
const box:React.CSSProperties={border:'2px solid #a48bb9',borderRadius:23,background:cream,color:ink,padding:'21px 25px',position:'relative',overflow:'hidden'};
const row:React.CSSProperties={display:'flex',alignItems:'center',gap:12};
const tag:React.CSSProperties={fontFamily:FONT,fontSize:22,color:plum,fontWeight:800,letterSpacing:1.1};
const chip:React.CSSProperties={display:'inline-block',border:'1px solid #a084bf',background:'#ece2f7',borderRadius:10,color:plum,
  padding:'8px 13px',fontFamily:FONT,fontSize:27,fontWeight:800};
const Plot:React.FC<{highlight:boolean;f:number;quiz?:boolean}>=({highlight,f,quiz=false})=>{
  const t=rise(f,25);
  return <div style={{...box,paddingBottom:13}}>
    <div style={tag}>{quiz?'QUICK CHECK':'WORD2VEC · 2D VIEW'} · ឧទាហរណ៍បង្ហាញ</div>
    <svg width="100%" height="242" viewBox="0 0 820 242" style={{display:'block',marginTop:12}} aria-label="Illustrative map with sparrow and eagle near each other, and Paris farther away">
      {[56,104,152,200].map(y=><path key={y} d={`M51 ${y} H770`} stroke="#cbb9d8" strokeDasharray="5 10"/>)}
      {[145,245,345,445,545,645,745].map(x=><path key={x} d={`M${x} 29 V205`} stroke="#cbb9d8" strokeDasharray="5 10"/>)}
      <path d="M51 25 V205 H776" fill="none" stroke="#765c8d" strokeWidth="2"/>
      <text x="746" y="231" fill={dim} fontSize="19">Dim 1</text>
      <text x="7" y="22" fill={dim} fontSize="19">Dim 2</text>
      {highlight&&<ellipse cx="258" cy="114" rx={138*t} ry={69*t} fill="#e8c4ea75" stroke={violet} strokeWidth="2" strokeDasharray="7 6"/>}
      {[['sparrow',198,128],['eagle',308,97],['Paris',655,163]].map(([label,x,y],i)=><g key={label}
        opacity={quiz?1:.25+.75*rise(f-i*7,17)}>
        <circle cx={x} cy={y} r={highlight&&i<2?12:9} fill={i===2?'#a04e59':violet}/>
        <text x={Number(x)+15} y={Number(y)+6} fill={ink} fontSize="28" fontFamily={FONT} fontWeight="800">{label}</text>
      </g>)}
    </svg>
    {quiz&&highlight&&<div style={{fontSize:24,fontWeight:800,color:plum}}>✓ sparrow + eagle · បរិបទស្រដៀងគ្នា</div>}
  </div>;
};

const Studio:React.FC<{scene:number;beat:number;f:number;local:number;tail:number}>=({scene,beat,f,local,tail})=>{
  const t=rise(f,25);
  if(scene===0)return <div style={{...box,height:225}}>
    <div style={tag}>WORD → EMBEDDING → VECTOR</div>
    <div style={{...row,marginTop:22}}>
      <span style={{...chip,transform:`translateX(${beat===1?(1-t)*-20:0}px)`}}>sparrow</span><span>→</span>
      <span style={{...chip,background:pink,opacity:beat>=1?1:.35}}>Vector</span><span>→</span>
      <span style={{...chip,opacity:beat>0?beat===1?t:1:0}}>[0.2, 0.7, …]</span>
    </div>
    <div style={{fontSize:24,marginTop:14,color:dim}}>ឧទាហរណ៍បង្ហាញ · លេខសម្រាប់ពន្យល់</div>
  </div>;
  if(scene===1)return <div style={box}>
    <div style={tag}>{beat>=2?'RETRIEVAL-AUGMENTED GENERATION':'EMBEDDING INPUT TYPES'}</div>
    <div style={{...row,marginTop:17,alignItems:'stretch'}}>
      {(beat>=2?['Sentence Embedding','Retrieve','Generate']:['Text','Image','Audio','Document']).map((label,i)=>{
        const entry=rise(beat===0?local-i*7:f-i*6,20);
        return <span key={label} style={{...chip,flex:1,fontSize:25,opacity:.35+.65*entry,
          transform:`translateY(${(1-entry)*(i%2?18:-18)}px)`}}>{label}</span>;
      })}
    </div>
    <div style={{marginTop:15,fontSize:24,color:dim}}>{beat>=2?'រកអត្ថបទពាក់ព័ន្ធ មុនបង្កើតចម្លើយ':'ប្រើគំរូសមស្របតាមប្រភេទទិន្នន័យ'}</div>
  </div>;
  if(scene===2)return <div style={{transform:`scale(${.89+.11*rise(local,30)})`}}><Plot highlight={beat>0} f={beat===0?local:beat===1?f:30}/></div>;
  if(scene===3)return <div style={box}>
    <div style={tag}>EMBEDDING DIMENSIONS</div>
    <div style={{...row,marginTop:18,alignItems:'stretch'}}>
      {[['2D','Plot View',0],['768','GPT-2 Small',2],['12,288','GPT-3 175B',3]].map(([value,label,at])=><div key={label} style={{
        ...chip,flex:1,opacity:beat>=Number(at)?1:.35,background:beat===Number(at)?pink:'#ece2f7',
        transform:`scale(${beat===Number(at)?1+.055*Math.sin(t*Math.PI):1})`,
      }}><div style={{fontSize:40,color:violet}}>{value}</div><div style={{fontSize:22}}>{label}</div></div>)}
    </div>
    <div style={{marginTop:16,fontSize:24,color:dim}}>{beat>=4?'ព័ត៌មានលម្អិត និងការគណនាកាន់តែច្រើន':'Dimensions · ចំនួនតម្លៃក្នុង Vector'}</div>
  </div>;
  if(scene===4)return <div style={box}>
    <div style={tag}>{beat===0?'INPUT EMBEDDINGS':beat===1?'CONTEXTUAL REPRESENTATIONS':'FROM TEXT TO VECTORS'}</div>
    <div style={{...row,marginTop:18,alignItems:'stretch'}}>
      {(beat===0?['Token','Learned Vector']:beat===1?['Input Vector','Later Layers','Contextual Vector']:['Text','Tokens','Token IDs','Vectors']).map((label,i)=>{
        const entry=rise(f-i*7,23);
        return <span key={label} style={{...chip,flex:1,fontSize:24,opacity:.3+.7*entry,
          transform:`scale(${1+.06*Math.sin(entry*Math.PI)} )`}}>{label}</span>;
      })}
    </div>
  </div>;
  return <Plot highlight={tail>=42} f={tail-42} quiz/>;
};
const heads=['តើគំរូធ្វើគណិតវិទ្យាជាមួយពាក្យដូចម្តេច?','Embedding សម្រាប់ទិន្នន័យផ្សេងៗ','ពាក្យណាខ្លះនៅជិតគ្នា?',
  'Vector មាន Dimensions ប៉ុន្មាន?','LLM រៀន Embeddings ពេលបង្វឹក','សាកអានផែនទី'];
const notes=['ពីពាក្យទៅបញ្ជីលេខ','គំរូសមស្របតាមប្រភេទទិន្នន័យ','បរិបទស្រដៀងគ្នា','ផែនទី 2D សម្រាប់មើល','Input Embeddings និងបរិបទ','សាករកពាក្យពីរដែលនៅជិតគ្នា'];
export const Lesson21WordEmbeddings:React.FC=()=>{
  const frame=useCurrentFrame();
  const index=scenes.findIndex((s,i)=>frame<s.end||i===scenes.length-1);
  const s=scenes[index],local=frame-s.start,seconds=local/fps;
  const beat=Math.max(0,s.cues.findIndex((_,i)=>seconds<(s.cues[i+1]?.start??Infinity)));
  const cue=s.cues[beat],f=local-(cue?.start??0)*fps;
  const cap=cue&&seconds>=cue.start&&seconds<cue.end?cue.text:'';
  const right=[0,2,5].includes(index);
  const poses:Behavior[]=['asking_question','explaining','pointing_left','pointing_right','thinking','call_to_action'];
  return <AbsoluteFill style={{background:'linear-gradient(140deg,#f8ebf4,#eee5fa 52%,#e6d6f0)',color:ink,fontFamily:KHMER}}>
    <AbsoluteFill style={{backgroundImage:'radial-gradient(#764e9d28 1.7px,transparent 1.7px)',backgroundSize:'39px 39px'}}/>
    <div style={{position:'absolute',top:164,left:76,right:111,display:'flex',justifyContent:'space-between',...tag}}>
      <span style={{background:violet,color:cream,padding:'5px 12px',borderRadius:12}}>Lesson 2.1</span><span>COORDINATE STUDIO</span>
    </div>
    <div style={{position:'absolute',top:230,left:76,right:112,opacity:.35+.65*rise(local)}}>
      <div style={{fontSize:index===0?49:48,lineHeight:1.5,fontWeight:800}}>{heads[index]}</div>
      <div style={{...tag,marginTop:9,fontSize:index===0?31:22}}>{index===0?title:`STUDIO / ${String(index).padStart(2,'0')}`}</div>
    </div>
    <div style={{position:'absolute',top:430,left:76,right:111}}><Studio scene={index} beat={beat} f={f} local={local} tail={frame-s.end}/></div>
    <div style={{position:'absolute',left:right?index===0?468:556:86,top:index===0?747:872,width:index===0?476:406,height:index===0?476:406}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id:s.id,behavior:poses[index],expression:index===0?'curious':index===4?'thoughtful':index===5?'happy':'confident',
        headMotion:'subtle',layout:right?'split_right':'split_left',startFrame:s.start,endFrame:s.end,
      }}/>
    </div>
    <div style={{position:'absolute',top:index===0?965:999,left:right?77:521,width:420,paddingLeft:13,
      borderLeft:`5px solid ${violet}`,color:plum,fontSize:33,fontWeight:800,lineHeight:1.55}}>{notes[index]}</div>
    {cap&&<div style={{position:'absolute',top:1326,left:76,right:112,padding:'16px 24px',borderRadius:14,
      background:plum,color:cream,fontSize:35,lineHeight:1.6,textAlign:'center'}}>{cap}</div>}
    <div style={{position:'absolute',top:1593,left:76,right:112,height:4,background:'#80609d40'}}>
      <div style={{height:4,width:`${(frame+1)/durationInFrames*100}%`,background:violet}}/>
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(rise(frame,30),rise(durationInFrames-frame,45))}/>
  </AbsoluteFill>;
};
