import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT, KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId = 'Lesson26SlidingWindowTrainingExamples';
export const title = 'How a Sliding Window Makes Training Examples';
export const fps = 30;
const slug = 'lesson-2-6-sliding-window-training-examples';
type Cue = {start: number; end: number; text: string};
type Segment = {id: string; durationSeconds?: number; cues?: Cue[]};
let cursor = 0;
const scenes = (narration.segments as Segment[]).map(segment => {
  const start = cursor;
  cursor += Math.ceil((segment.durationSeconds ?? 1) * fps);
  return {...segment, start, end: cursor, cues: segment.cues ?? []};
});
export const durationInFrames = cursor + Math.round(narration.tailSeconds * fps);

const mint = '#e9f5ff';
const ink = '#153049';
const moss = '#2d5c7a';
const cream = '#f5f9ff';
const gold = '#f7c36b';
const tokens = Array.from({length:9}, (_, index) => 11 + index);
const length = 4;
const input = (offset: number) => tokens.slice(offset, offset+length);
const target = (offset: number) => tokens.slice(offset+1, offset+length+1);
const slide = (frame: number, length = 20) => 1 - (1 - interpolate(frame, [0, length], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
})) ** 3;
const panel: React.CSSProperties = {background: cream, borderRadius: 18, border: '2px solid #779ab1',
  padding: '21px 23px', position: 'relative', overflow: 'hidden', color: ink};
const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 8};
const tag: React.CSSProperties = {fontFamily: FONT, fontWeight: 800, color: moss, fontSize: 23, letterSpacing: 1};
const card: React.CSSProperties = {flex: 1, borderRadius: 9, background: '#d9e8f2', border: '1px solid #7f9db3',
  fontFamily: FONT, fontSize: 28, fontWeight: 800, textAlign: 'center', padding: '8px 7px', color: ink};

const Rail: React.FC<{offset:number; shared?:boolean}> = ({offset, shared}) => <div style={{...row, position:'relative', marginTop:19}}>
  {tokens.map((token,i)=><div key={token} style={{...card,background:shared&&[2,3].includes(i)?gold:'#d9e8f2'}}>{token}</div>)}
  <div style={{position:'absolute',top:-6,bottom:-6,left:`${offset/9*100}%`,width:`${length/9*100}%`,border:'3px solid #9d5b1f',
    boxSizing:'border-box',borderRadius:13,pointerEvents:'none'}}/>
</div>;
const TokenRow: React.FC<{label:string; values:(number | null)[]; mark?:boolean}> = ({label,values,mark}) => <div style={{...row,marginTop:9}}>
  <div style={{...tag,width:145,letterSpacing:0}}>{label}</div>
  {values.map((value,i)=><div key={i} style={{...card,background:mark&&i===values.length-1?gold:'#d9e8f2'}}>{value ?? '?'}</div>)}
</div>;
const Counter: React.FC<{scene:number; beat:number; phase:number; local:number; tail:number}> = ({scene,beat,phase,local,tail}) => {
  const t=slide(phase,25);
  if(scene===0)return <div style={panel}>
    <div style={tag}>SLIDING WINDOW · ឧទាហរណ៍បង្ហាញ</div>
    <Rail offset={beat?2*t:0}/>
    <div style={{marginTop:14,fontSize:25,fontWeight:800}}>Context Length 4</div>
  </div>;
  if(scene===1)return <div style={panel}>
    <div style={tag}>INPUT AND SHIFTED TARGET</div>
    <Rail offset={beat === 0 ? 0 : beat === 1 ? t : 1}/>
    <TokenRow label="Input" values={input(0)}/>
    {beat>0&&<div style={{opacity:beat===1?t:1}}><TokenRow label="Target" values={target(0)} mark={beat>=2}/></div>}
  </div>;
  if(scene===2){
    const offset = beat===0 ? 0 : beat===1 ? 2*t : beat===2 ? 2 : 2+2*t;
    const stride = beat===3 ? 4 : 2;
    return <div style={panel}>
      <div style={tag}>STRIDE {stride} · INPUT WINDOW</div>
      <Rail offset={offset} shared={beat===2}/>
      {beat>0&&<TokenRow label="Next Input" values={input(stride)}/>}
      <div style={{marginTop:13,fontSize:24,fontWeight:800,color:moss}}>
        {beat===3?'Stride 4 · no shared Input IDs':beat===2?'Shared Input IDs · 13 and 14':'Stride · ចម្ងាយដែល Window រំកិល'}
      </div>
    </div>;
  }
  if(scene===3)return <div style={panel}>
    <div style={tag}>{beat===0?'DATASET · INPUT / TARGET PAIRS':'DATA LOADER · BATCH'}</div>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:13,marginTop:17}}>
      {[{name:'INPUT',get:input},{name:'TARGET',get:target}].map(({name,get})=><div key={name} style={{...card,fontSize:25}}>
        <div style={tag}>{name}</div><div>{get(0).join('  ')}</div>
        <div style={{opacity:beat>0?beat===1?t:1:.35}}>{get(2).join('  ')}</div>
        {beat===2&&<div style={{color:moss,marginTop:5}}>Shape (2, 4)</div>}
      </div>)}
    </div>
  </div>;
  if(scene===4)return <div style={panel}>
    <div style={tag}>TRAINING CHOICES</div>
    <div style={{...row,marginTop:18}}>
      {['Batch Size','Shuffle','Drop Last'].map((label,i)=><span key={label} style={{...card,
        background:(beat<2?0:beat-1)===i?gold:'#d9e8f2'}}>{label}</span>)}
    </div>
    <div style={{marginTop:15,fontSize:25,fontWeight:800,color:moss}}>
      {beat<2?'Memory ↔ Update variability':beat===2?'A · B · C → C · A · B':'[A, B] [C, D] [E] → [A, B] [C, D]'}
    </div>
  </div>;
  return <div style={panel}>
    <div style={tag}>QUICK CHECK · LAST TARGET</div>
    <TokenRow label="Input" values={input(0)}/>
    <TokenRow label="Target" values={target(0).map((id,i)=>i<3||tail>=42?id:null)} mark={tail>=42}/>
    <div style={{marginTop:12,fontSize:25,color:moss,fontWeight:800,opacity:slide(tail-42)}}>✓ 15 · Token បន្ទាប់ពី 14</div>
  </div>;
};
const heads=['តើ Sliding Window បង្កើតឧទាហរណ៍ដូចម្តេច?','Target រំកិលមួយទីតាំង','តើ Stride ប្ដូរ Window ដូចម្តេច?',
  'ពី Dataset ទៅ Batch','ជម្រើសពេលបង្វឹក','តើ Target ចុងក្រោយជាអ្វី?'];
const notes=['Window មានទំហំថេរ','Input និង Target ផ្គូផ្គងគ្នា','Stride កំណត់ចម្ងាយរំកិល',
  'Input និង Target មាន Shape ដូចគ្នា','Batch Size · Shuffle · Drop Last','គិតមុនពេលបង្ហាញចម្លើយ'];
export const Lesson26SlidingWindowTrainingExamples: React.FC = () => {
  const frame = useCurrentFrame();
  const index = scenes.findIndex((s, i) => frame < s.end || i === scenes.length - 1);
  const s = scenes[index], local = frame - s.start, seconds = local / fps;
  const beat = Math.max(0, s.cues.findIndex((_, i) => seconds < (s.cues[i + 1]?.start ?? Infinity)));
  const cue = s.cues[beat], phase = local - (cue?.start ?? 0) * fps;
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const right = [0, 2, 4].includes(index);
  const poses: Behavior[] = ['asking_question', 'explaining', 'pointing_left', 'pointing_right', 'thinking', 'call_to_action'];
  return <AbsoluteFill style={{background: 'linear-gradient(155deg,#ecf4fb,#c2d3de 65%,#9aaebd)', color: ink, fontFamily: KHMER}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg,transparent 0 118px,#2b675022 119px 120px)'}}/>
    <div style={{position: 'absolute', top: 161, left: 75, right: 113, display: 'flex', justifyContent: 'space-between', ...tag}}>
      <span style={{background: ink, color: cream, padding: '5px 12px', borderRadius: 8}}>Lesson 2.6</span><span>TRAINING RAIL</span>
    </div>
    <div style={{position: 'absolute', top: 233, left: 75, right: 113, opacity: .4 + .6 * slide(local)}}>
      <div style={{fontSize: index === 0 ? 47 : 49, fontWeight: 800, lineHeight: 1.55}}>{heads[index]}</div>
      <div style={{...tag, marginTop: 8, fontSize: index === 0 ? 34 : 22}}>{index === 0 ? title : `RAIL / ${String(index).padStart(2, '0')}`}</div>
    </div>
    <div style={{position: 'absolute', top: 437, left: 75, right: 113}}>
      <Counter scene={index} beat={beat} phase={phase} local={local} tail={frame - s.end}/>
    </div>
    <div style={{position: 'absolute', left: right ? index === 0 ? 470 : 558 : 87, top: index === 0 ? 749 : 867,
      width: index === 0 ? 471 : 410, height: index === 0 ? 471 : 410}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id: s.id, behavior: poses[index], expression: index === 0 ? 'curious' : index === 4 ? 'thoughtful' : index === 5 ? 'happy' : 'confident',
        headMotion: 'subtle', layout: right ? 'split_right' : 'split_left', startFrame: s.start, endFrame: s.end,
      }}/>
    </div>
    <div style={{position: 'absolute', top: index === 0 ? 968 : 992, left: right ? 76 : 520, width: 420,
      borderLeft: '5px solid #b3773c', paddingLeft: 14, fontSize: 33, fontWeight: 800, lineHeight: 1.55}}>{notes[index]}</div>
    {caption && <div style={{position: 'absolute', top: 1327, left: 75, right: 113, background: ink, color: mint,
      padding: '17px 24px', fontSize: 35, lineHeight: 1.6, borderRadius: 15, textAlign: 'center'}}>{caption}</div>}
    <div style={{position: 'absolute', top: 1594, left: 75, right: 113, height: 4, background: '#173d3a34'}}>
      <div style={{height: 4, width: `${(frame + 1) / durationInFrames * 100}%`, background: moss}}/>
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07 * Math.min(slide(frame, 30), slide(durationInFrames - frame, 45))}/>
  </AbsoluteFill>;
};
