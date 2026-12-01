import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT, KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId = 'Lesson27EmbeddingLayerLookup';
export const title = 'How an Embedding Layer Looks Up Token Vectors';
export const fps = 30;
const slug = 'lesson-2-7-embedding-layer-lookup';
type Cue = {start: number; end: number; text: string};
type Segment = {id: string; durationSeconds?: number; cues?: Cue[]};
let cursor = 0;
const scenes = (narration.segments as Segment[]).map(segment => {
  const start = cursor;
  cursor += Math.ceil((segment.durationSeconds ?? 1) * fps);
  return {...segment, start, end: cursor, cues: segment.cues ?? []};
});
export const durationInFrames = cursor + Math.round(narration.tailSeconds * fps);

const ink = '#371d39';
const cream = '#fff5e5';
const mint = '#fff5e5';
const moss = '#943514';
const orange = '#ffb06c';
const weights = [[0,1,2],[2,1,0],[1,0,-2],[-1,2,0],[0,-2,1],[2,-1,1]];
const ids = [2,3,5,1];
const vector = (values: number[]) => '[' + values.join(', ') + ']';
const slide = (frame: number, length = 18) => 1 - (1 - interpolate(frame, [0,length], [0,1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
})) ** 3;
const tag: React.CSSProperties = {fontFamily: FONT, fontWeight: 800, color: moss, fontSize: 24, letterSpacing: 1};
const Counter: React.FC<{scene:number; beat:number; phase:number; tail:number}> = ({scene,beat,phase,tail}) => {
  const progress = slide(phase);
  const trayIndex = beat === 0 ? -1 : beat === 1 ? Math.min(3, Math.floor(phase / 12)) : 3;
  const picked = scene === 3 ? ids[Math.max(0, trayIndex)] : scene === 5 ? 5 : 3;
  const answer = scene !== 5 || tail >= 40;
  const active = (scene !== 1 && answer && !(scene === 3 && trayIndex < 0)) ? picked : -1;
  const output = scene === 3 ? ids : scene === 4 && beat > 0 ? [3,3] : [picked];
  const label = ['TOKEN ID → ROW LOOKUP','VOCABULARY 6 × DIMENSION 3','ZERO-BASED ROW INDEX',
    'OUTPUT SHAPE (4, 3)','TRAINABLE WEIGHTS','QUICK CHECK'][scene];
  return <div style={{padding:22,background:ink,color:cream,borderRadius:24,boxShadow:'0 10px 0 #230f29'}}>
    <div style={{...tag,color:orange,marginBottom:12}}>{label}</div>
    <div style={{display:'grid',gridTemplateColumns:'1.1fr 1fr',gap:24,fontFamily:FONT}}>
      <div aria-label="Embedding Weight Matrix">
        {weights.map((values,i)=><div key={i} style={{display:'flex',alignItems:'center',gap:18,
          marginBottom:4,padding:'2px 10px',fontSize:23,fontWeight:750,borderRadius:7,
          transform:'translateX('+(active===i?8*progress:0)+'px)',
          background:active===i?orange:'#583952',color:active===i?ink:cream}}>
          <span style={{width:29,textAlign:'center'}}>{i}</span><span>{vector(values)}</span>
        </div>)}
      </div>
      <div style={{borderLeft:'2px solid #986479',paddingLeft:16}}>
        <div style={{...tag,color:orange,fontSize:20,marginBottom:7}}>{scene===1?'EXAMPLE WEIGHTS':'LOOKUP TRAY'}</div>
        {scene===1 ? <div style={{fontSize:28,fontWeight:800}}>6 rows<br/>3 values / row</div> : output.map((id,i)=>
          <div key={i} style={{marginBottom:6,background:answer?'#fff5e5':'#583952',color:answer?ink:cream,
            padding:'3px 8px',borderRadius:7,fontWeight:800,fontSize:23,
            opacity:scene===3&&i>trayIndex?.48:1,transform:'translateX('+(i===beat?13*(1-progress):0)+'px)'}}>
            {id} → {answer && (scene !== 3 || i <= trayIndex) ? vector(weights[id]) : 'Row ?'}
          </div>)}
        {scene===2&&<div style={{fontSize:22,color:orange,marginTop:10}}>Index 3 · 4th row</div>}
        {scene===4&&<div style={{fontSize:21,color:orange,marginTop:10}}>{beat===0?'Initialize → Train':'Same ID · Same Vector'}</div>}
        {scene===5&&answer&&<div style={{fontSize:22,color:orange,marginTop:10,opacity:slide(tail-40)}}>✓ Index 5 · 6th row</div>}
      </div>
    </div>
  </div>;
};
const heads = ['ពី Token ID ទៅ Token Vector','ក្នុង Weight Matrix មានអ្វីខ្លះ?',
  'Token ID ប្រាប់ថាត្រូវបើកជួរណា','រក Vector តាមលំដាប់ Input','Weight ផ្លាស់ប្ដូរពេល Training','Token ID ប្រាំ បើកជួរទីប៉ុន្មាន?'];
const notes = ['Token ID → Row Index','Vocabulary Size × Embedding Dimension','Row Index ចាប់ពីសូន្យ',
  'Token IDs [2, 3, 5, 1]','Weight ដដែល → Vector ដដែល','បន្ទាប់ · Position'];
export const Lesson27EmbeddingLayerLookup: React.FC = () => {
  const frame = useCurrentFrame();
  const index = scenes.findIndex((s, i) => frame < s.end || i === scenes.length - 1);
  const s = scenes[index], local = frame - s.start, seconds = local / fps;
  const beat = Math.max(0, s.cues.findIndex((_, i) => seconds < (s.cues[i + 1]?.start ?? Infinity)));
  const cue = s.cues[beat], phase = local - (cue?.start ?? 0) * fps;
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const right = [0, 2, 4].includes(index);
  const poses: Behavior[] = ['asking_question', 'explaining', 'pointing_left', 'pointing_right', 'thinking', 'call_to_action'];
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 82% 15%,#ffe9be,#efb689 68%,#cf856a)', color: ink, fontFamily: KHMER}}>
    <div style={{position: 'absolute', inset: 0, backgroundSize: '35px 35px', backgroundImage: 'radial-gradient(#72324724 2px,transparent 2px)'}}/>
    <div style={{position: 'absolute', top: 161, left: 75, right: 113, display: 'flex', justifyContent: 'space-between', ...tag}}>
      <span style={{background: ink, color: cream, padding: '5px 12px', borderRadius: 8}}>Lesson 2.7</span><span>EMBEDDING CABINET</span>
    </div>
    <div style={{position: 'absolute', top: 233, left: 75, right: 113, opacity: .4 + .6 * slide(local)}}>
      <div style={{fontSize: index === 0 ? 47 : 49, fontWeight: 800, lineHeight: 1.55}}>{heads[index]}</div>
      <div style={{...tag, marginTop: 8, fontSize: index === 0 ? 34 : 22}}>{index === 0 ? title : `DRAWER / ${String(index).padStart(2, '0')}`}</div>
    </div>
    <div style={{position: 'absolute', top: 437, left: 75, right: 113}}>
      <Counter scene={index} beat={beat} phase={phase} tail={frame - s.end}/>
    </div>
    <div style={{position: 'absolute', left: right ? index === 0 ? 470 : 558 : 87, top: index === 0 ? 811 : 867,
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


