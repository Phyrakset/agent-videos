import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT, KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId = 'Lesson23HowTokensGetTheirIDs';
export const title = 'How Tokens Get Their IDs';
export const fps = 30;
const slug = 'lesson-2-3-how-tokens-get-their-ids';
type Cue = {start: number; end: number; text: string};
type Segment = {id: string; durationSeconds?: number; cues?: Cue[]};
let cursor = 0;
const scenes = (narration.segments as Segment[]).map(segment => {
  const start = cursor;
  cursor += Math.ceil((segment.durationSeconds ?? 1) * fps);
  return {...segment, start, end: cursor, cues: segment.cues ?? []};
});
export const durationInFrames = cursor + Math.round(narration.tailSeconds * fps);

const mint = '#d8f3dd';
const ink = '#173d3a';
const moss = '#346753';
const cream = '#fffaf0';
const gold = '#f0bd6e';
const red = '#993f32';
const input = ['Hello', ',', 'Dara', '.'];
const vocabulary = [',', '.', 'Dara', 'Hello'];
const ids = input.map(token => vocabulary.indexOf(token));
const slide = (frame: number, length = 20) => 1 - (1 - interpolate(frame, [0, length], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
})) ** 3;
const panel: React.CSSProperties = {background: cream, borderRadius: 24, border: '2px solid #91bca3',
  padding: '23px 25px', position: 'relative', overflow: 'hidden'};
const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 12};
const tag: React.CSSProperties = {fontFamily: FONT, fontWeight: 800, color: moss, fontSize: 23, letterSpacing: 1};
const card: React.CSSProperties = {flex: 1, borderRadius: 12, background: '#e4efe2', border: '1px solid #85ad98',
  fontFamily: FONT, fontSize: 31, fontWeight: 800, textAlign: 'center', padding: '9px 8px', color: ink};

const Lookup: React.FC<{reverse: boolean; beat: number; phase: number}> = ({reverse, beat, phase}) => {
  const step = beat === 0 ? -1 : Math.min(3, Math.floor(Math.max(0, phase) / 13));
  const done = beat > 1 || (beat === 1 && phase >= 52);
  const values = reverse ? ids : input;
  const results = reverse ? ids.map(id => vocabulary[id]) : ids;
  return <div style={panel}>
    <div style={tag}>{reverse ? 'DECODE · ID → TOKEN' : 'ENCODE · TOKEN → ID'}</div>
    <div style={{...row, marginTop: 18}}>{values.map((value, i) => <div key={i} style={card}>{value}</div>)}</div>
    {step >= 0 && !done && <div style={{position: 'absolute', left: `calc(25px + (100% - 50px) * ${(step + .5) / 4})`,
      top: 109, width: 3, height: 32, background: '#bf7037', opacity: .65, pointerEvents: 'none'}} />}
    <div style={{...row, marginTop: 10}}>{results.map((result, i) => {
      const hit = done || i <= step;
      const active = !done && i === step;
      return <div key={i} style={{...card, color: active ? red : ink, background: active ? gold : '#e4efe2',
        transform: active ? `scale(${1 + .09 * Math.sin(Math.PI * slide(phase % 13, 13))})` : undefined}}>
        {hit ? result : '·'}
      </div>;
    })}</div>
    <div style={{marginTop: 13, fontWeight: 800, fontSize: 25, color: moss}}>
      {reverse ? beat > 1 ? 'Hello, Dara.' : 'Inverse lookup' : 'រក្សាលំដាប់ដើមក្នុងប្រយោគ'}
    </div>
  </div>;
};

const Counter: React.FC<{scene: number; beat: number; phase: number; local: number; tail: number}> =
  ({scene, beat, phase, local, tail}) => {
    if (scene === 0) return <div style={panel}>
      <div style={tag}>TOKEN CHECKOUT · ឧទាហរណ៍បង្ហាញ</div>
      <div style={{...row, marginTop: 21}}>{input.map((token, i) => {
        const t = slide(local - i * 7);
        return <div key={token} style={{...card, opacity: t, transform: `translateY(${(1 - t) * 32}px)`}}>{token}</div>;
      })}</div>
      <div style={{marginTop: 16, fontWeight: 800, fontSize: 29, color: moss, opacity: beat > 0 ? slide(phase) : .25}}>↓ Token IDs</div>
    </div>;
    if (scene === 1) return <div style={panel}>
      <div style={tag}>BUILD THE VOCABULARY · ឧទាហរណ៍បង្ហាញ</div>
      <div style={{...row, marginTop: 17}}>
        {vocabulary.map((token, id) => {
          const t = slide(local - id * 7, 25);
          return <div key={token} style={{...card, opacity: t, transform: `translateY(${(1 - t) * 31}px)`,
            background: beat === 2 && token === 'Hello' ? gold : '#e4efe2'}}>
            <div>{token}</div><div style={{fontSize: 22, color: moss, opacity: beat > 0 ? 1 : .22}}>ID {id}</div>
          </div>;
        })}
      </div>
      <div style={{marginTop: 16, fontSize: 25, fontWeight: 800, color: moss}}>
        {beat === 0 ? 'ប្រមូល Token ដោយទុកតែមួយសម្រាប់ Token ដដែល' : beat === 2 ? 'Hello → ID 3 · Hello → ID 3' : 'Token នីមួយៗមាន ID មួយ'}
      </div>
    </div>;
    if (scene === 2 || scene === 3) return <Lookup reverse={scene === 3} beat={beat} phase={phase} />;
    if (scene === 4) return <div style={panel}>
      <div style={tag}>UNKNOWN TOKEN · ឧទាហរណ៍បង្ហាញ</div>
      <div style={{...row, marginTop: 19}}>
        <div style={{...card, opacity: beat > 0 ? 1 : .3}}>Mira</div>
        <div style={{color: moss, fontSize: 34}}>→</div>
        <div style={{...card, background: beat > 0 ? '#f8e2d9' : '#e4efe2', color: red, opacity: beat > 0 ? .45 + .55 * slide(phase) : .3}}>No matching ID</div>
      </div>
      <div style={{marginTop: 15, fontSize: 25, fontWeight: 800, color: moss}}>Vocabulary · {vocabulary.join('  /  ')}</div>
    </div>;
    const selected = tail >= 42;
    return <div style={panel}>
      <div style={tag}>QUICK CHECK · DECODE ID 2</div>
      <div style={{...row, marginTop: 18}}>
        {['Hello', 'Dara'].map((label, i) => <div key={label} style={{...card,
          background: selected && i === 1 ? gold : '#e4efe2', opacity: selected && i === 0 ? .48 : 1}}>
          {selected && i === 1 ? '✓ ' : ''}{label}
        </div>)}
      </div>
      <div style={{marginTop: 14, fontSize: 25, fontWeight: 800, color: moss, opacity: slide(tail - 42)}}>✓ ID 2 → Dara</div>
    </div>;
  };

const heads = ['តើ Token ទទួលបានលេខដោយរបៀបណា?', 'បង្កើត Vocabulary', 'Encode ពី Token ទៅ ID',
  'Decode ពី ID ទៅ Token', 'ពេល Vocabulary គ្មាន Token', 'តើ ID 2 ត្រូវនឹង Token ណា?'];
const notes = ['ពី Token ទៅលេខគត់', 'Token ដដែល · ID ដដែល', 'រក ID តាមលំដាប់ដើម',
  'ប្រើតារាងបញ្ច្រាស', 'ពាក្យថ្មីអាចគ្មានក្នុង Vocabulary', 'សាករកចម្លើយមុនពេលបង្ហាញ'];

export const Lesson23HowTokensGetTheirIDs: React.FC = () => {
  const frame = useCurrentFrame();
  const index = scenes.findIndex((s, i) => frame < s.end || i === scenes.length - 1);
  const s = scenes[index], local = frame - s.start, seconds = local / fps;
  const beat = Math.max(0, s.cues.findIndex((_, i) => seconds < (s.cues[i + 1]?.start ?? Infinity)));
  const cue = s.cues[beat], phase = local - (cue?.start ?? 0) * fps;
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const right = [0, 2, 4].includes(index);
  const poses: Behavior[] = ['asking_question', 'explaining', 'pointing_left', 'pointing_right', 'thinking', 'call_to_action'];
  return <AbsoluteFill style={{background: 'linear-gradient(155deg,#eef8ea,#c5e7d6 65%,#a4d4bf)', color: ink, fontFamily: KHMER}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg,transparent 0 118px,#2b675022 119px 120px)'}}/>
    <div style={{position: 'absolute', top: 161, left: 75, right: 113, display: 'flex', justifyContent: 'space-between', ...tag}}>
      <span style={{background: ink, color: cream, padding: '5px 12px', borderRadius: 8}}>Lesson 2.3</span><span>VOCABULARY CHECKOUT</span>
    </div>
    <div style={{position: 'absolute', top: 233, left: 75, right: 113, opacity: .4 + .6 * slide(local)}}>
      <div style={{fontSize: index === 0 ? 51 : 49, fontWeight: 800, lineHeight: 1.55}}>{heads[index]}</div>
      <div style={{...tag, marginTop: 8, fontSize: index === 0 ? 34 : 22}}>{index === 0 ? title : `CHECKOUT / ${String(index).padStart(2, '0')}`}</div>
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
