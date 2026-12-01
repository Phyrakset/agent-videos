import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT, KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId = 'Lesson25BytePairEncoding';
export const title = 'Byte Pair Encoding: How GPT-2 Handles Unfamiliar Words';
export const fps = 30;
const slug = 'lesson-2-5-byte-pair-encoding';
type Cue = {start: number; end: number; text: string};
type Segment = {id: string; durationSeconds?: number; cues?: Cue[]};
let cursor = 0;
const scenes = (narration.segments as Segment[]).map(segment => {
  const start = cursor;
  cursor += Math.ceil((segment.durationSeconds ?? 1) * fps);
  return {...segment, start, end: cursor, cues: segment.cues ?? []};
});
export const durationInFrames = cursor + Math.round(narration.tailSeconds * fps);

const sample = 'Akwirw ier';
const ids = [33901, 86, 343, 86, 220, 959];
const pieces = ['Ak', 'w', 'ir', 'w', '␠', 'ier'];
const cream = '#fff3e2';
const coral = '#ffb28d';
const plum = '#153a62';
const slate = '#19324c';
const rise = (frame: number, length = 23) => 1 - (1 - interpolate(frame, [0, length], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
})) ** 3;
const panel: React.CSSProperties = {background: '#234c74', border: '2px solid #83b4d4', borderRadius: 17,
  padding: '22px 24px', position: 'relative', overflow: 'hidden'};
const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 13};
const tag: React.CSSProperties = {fontFamily: FONT, fontSize: 22, letterSpacing: 1, fontWeight: 800, color: coral};
const tile: React.CSSProperties = {flex: 1, border: '1px solid #ffd2ad', borderRadius: 9, background: cream, color: plum,
  padding: '9px 10px', fontFamily: FONT, fontSize: 28, fontWeight: 800, textAlign: 'center'};

const Binder: React.FC<{scene: number; beat: number; phase: number; local: number; tail: number}> =
  ({scene, beat, phase, local, tail}) => {
    const t = rise(phase);
    if (scene === 0) return <div style={panel}>
      <div style={tag}>BYTE PAIR ENCODING</div>
      <div style={{...row, marginTop: 18}}>
        {['Unfamiliar text', 'Subword pieces', 'Token IDs'].map((label, i) => {
          const enter = rise(local - i * 11, 26);
          return <div key={label} style={{...tile, opacity: enter,
            transform: `translateX(${(1 - enter) * -39}px)`}}>{label}</div>;
        })}
      </div>
    </div>;
    if (scene === 1) {
      const words = beat === 0 ? [['l','o','w'],['l','o','w'],['l','o','t']] :
        beat === 1 ? [['lo','w'],['lo','w'],['lo','t']] : [['low'],['low'],['lo','t']];
      return <div style={panel}>
        <div style={tag}>MERGE PUZZLE · ឧទាហរណ៍បង្ហាញ</div>
        <div style={{...row, marginTop: 17}}>{words.map((word, i) => <div key={i} style={{...row, flex:1, gap:5}}>
          {word.map((part, j) => <div key={j} style={{...tile, fontSize: 32, background: j===0 && beat>0 ? coral : cream,
            transform: j===0&&beat>0 ? `scale(${1+.1*Math.sin(Math.PI*t)})` : undefined}}>{part}</div>)}
        </div>)}</div>
        <div style={{marginTop:17,color:coral,fontSize:26,fontWeight:800}}>
          {beat===0?'low · low · lot':beat===1?'l + o → lo · 3 occurrences':'lo + w → low · 2 occurrences'}
        </div>
      </div>;
    }
    if (scene === 2) return <div style={{...panel, clipPath:`inset(0 ${(1-rise(local,26))*45}% 0 0 round 17px)`}}>
      <div style={tag}>TIKTOKEN · GPT-2 ENCODING</div>
      <div style={{...row,marginTop:18}}><div style={tile}>Encode → Token IDs</div><div style={tile}>Decode → Text</div></div>
      {beat===2&&<div style={{marginTop:17,color:coral,fontSize:25,fontWeight:800,opacity:t}}>
        End of Text ID 50,256 · Vocabulary 50,257
      </div>}
    </div>;
    if (scene === 3) return <div style={panel}>
      <div style={tag}>VERIFIED GPT-2 ENCODING</div>
      <div style={{...row,marginTop:18}}>{pieces.map((part,i)=><div key={i} style={{...tile,fontSize:28,
        opacity:.4+.6*rise(local-i*7,19),background:part==='␠'?coral:cream}}>
        {part}<div style={{fontSize:19,opacity:beat>0?1:.55}}>{ids[i]}</div>
      </div>)}</div>
      <div style={{marginTop:16,color:coral,fontFamily:FONT,fontSize:25,fontWeight:800,
        opacity:beat>=2?beat===2?t:1:0}}>Decode → {sample}</div>
    </div>;
    const selected = tail >= 42;
    return <div style={panel}>
      <div style={tag}>QUICK CHECK · UNFAMILIAR WORDS</div>
      <div style={{...row,marginTop:19}}>
        <div style={{...tile,opacity:selected?.5:1}}>Unknown Token</div>
        <div style={{...tile,background:selected?coral:cream}}>{selected?'✓ ':''}Subword pieces</div>
      </div>
      <div style={{marginTop:13,color:coral,fontSize:25,fontWeight:800,opacity:rise(tail-42)}}>✓ Represent the text with available pieces</div>
    </div>;
  };

const heads = ['តើ GPT-2 ដោះស្រាយពាក្យមិនស្គាល់ដូចម្តេច?', 'ផ្សំបំណែកដែលជួបញឹកញាប់',
  'Encode និង Decode ជាមួយ tiktoken', 'បំបែកពាក្យដែលមិនស្គាល់', 'តើ GPT-2 ប្រើជម្រើសមួយណា?'];
const notes = ['ពីពាក្យទៅបំណែកតូចៗ', 'រាប់គូដែលនៅជាប់គ្នា', 'GPT-2 encoding',
  'Decode ភ្ជាប់បំណែកមកវិញ', 'គិតមុនពេលបង្ហាញចម្លើយ'];
export const Lesson25BytePairEncoding: React.FC = () => {
  const frame = useCurrentFrame();
  const index = scenes.findIndex((s, i) => frame < s.end || i === scenes.length - 1);
  const s = scenes[index], local = frame - s.start, seconds = local / fps;
  const beat = Math.max(0, s.cues.findIndex((_, i) => seconds < (s.cues[i + 1]?.start ?? Infinity)));
  const cue = s.cues[beat], phase = local - (cue?.start ?? 0) * fps;
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const right = index === 1 || index === 3;
  const poses: Behavior[] = ['asking_question', 'pointing_left', 'pointing_right', 'thinking', 'call_to_action'];
  return <AbsoluteFill style={{background: 'linear-gradient(118deg,#326892,#21446e 54%,#122b4e)', color: cream, fontFamily: KHMER}}>
    <div style={{position: 'absolute', left: 36, top: 0, bottom: 0, width: 4, background: '#ffb7b445'}}/>
    {[321,695,1069,1443].map(y => <div key={y} style={{position: 'absolute', left: 14, top: y, width: 44, height: 12,
      border: '2px solid #ffb7b45d', borderRadius: 16}}/>)}
    <div style={{position: 'absolute', top: 164, left: 76, right: 110, display: 'flex', justifyContent: 'space-between', ...tag}}>
      <span style={{background: coral, color: plum, padding: '5px 12px', borderRadius: 8}}>Lesson 2.5</span><span>BPE TILE WORKSHOP</span>
    </div>
    <div style={{position: 'absolute', top: 230, left: 76, right: 110, opacity: .35 + .65 * rise(local)}}>
      <div style={{fontSize: index === 0 ? 47 : 50, fontWeight: 800, lineHeight: 1.5}}>{heads[index]}</div>
      <div style={{...tag, marginTop: 9, letterSpacing: 0, fontSize: index === 0 ? 29 : 22}}>{index === 0 ? title : `PUZZLE / ${String(index).padStart(2, '0')}`}</div>
    </div>
    <div style={{position: 'absolute', top: 433, left: 76, right: 110}}>
      <Binder scene={index} beat={beat} phase={phase} local={local} tail={frame - s.end}/>
    </div>
    <div style={{position: 'absolute', left: index === 0 ? 273 : right ? 556 : 86, top: index === 0 ? 747 : 866,
      width: index === 0 ? 482 : 408, height: index === 0 ? 482 : 408}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id: s.id, behavior: poses[index], expression: index === 0 ? 'curious' : index === 3 ? 'thoughtful' : index === 4 ? 'happy' : 'confident',
        headMotion: 'subtle', layout: right ? 'split_right' : 'split_left', startFrame: s.start, endFrame: s.end,
      }}/>
    </div>
    {index > 0 && <div style={{position: 'absolute', top: 999, left: right ? 78 : 519, width: 418,
      paddingLeft: 13, borderLeft: `5px solid ${coral}`, color: coral, fontSize: 33, fontWeight: 800, lineHeight: 1.55}}>{notes[index]}</div>}
    {caption && <div style={{position: 'absolute', top: 1327, left: 76, right: 110, padding: '17px 24px', fontSize: 35,
      lineHeight: 1.6, textAlign: 'center', background: slate, border: '1px solid #bd7e8b', borderRadius: 15}}>{caption}</div>}
    <div style={{position: 'absolute', top: 1592, left: 76, right: 110, height: 4, background: '#ffb7b447'}}>
      <div style={{height: 4, width: `${(frame + 1) / durationInFrames * 100}%`, background: coral}}/>
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07 * Math.min(rise(frame, 30), rise(durationInFrames - frame, 45))}/>
  </AbsoluteFill>;
};
