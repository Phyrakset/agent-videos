import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior, Expression} from '../../presenter/types';
import {C, FONT, KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId = 'Lesson11AIGuessesTheNextWord';
export const title = 'How Does AI Write? It Guesses the Next Word';
export const fps = 30;
const slug = 'lesson-1-1-ai-guesses-the-next-word';
type Cue = {start: number; end: number; text: string};
type Segment = {id: string; durationSeconds?: number; cues?: Cue[]};
let cursor = 0;
const segments = (narration.segments as Segment[]).map(segment => {
  const start = cursor;
  cursor += Math.ceil((segment.durationSeconds ?? 1) * fps);
  return {...segment, start, end: cursor, cues: segment.cues ?? []};
});
export const durationInFrames = cursor + Math.round(narration.tailSeconds * fps);

const headings = [
  'តើ AI សរសេរយ៉ាងដូចម្តេច?',
  'គំរូភាសាធំ [LLM]',
  'ទាយ បន្ថែម រួចទាយទៀត',
  'តើគំរូរៀនបានអ្វីខ្លះ?',
  'សាកទាយមើល!',
];
const labels = ['ទាយពាក្យបន្ទាប់', 'បន្ថែមពាក្យ', 'ទាយម្តងទៀត'];
const learning = ['បរិបទ', 'រចនាសម្ព័ន្ធ', 'ទំនាក់ទំនង'];
const fade = (frame: number, frames = 14) => interpolate(frame, [0, frames], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});
const panel: React.CSSProperties = {
  background: '#0b2548', border: '1px solid #ffffff30', borderRadius: 28, padding: '30px 32px',
};
const prompt = 'Every effort moves you';

const PromptLine: React.FC<{added?: boolean; blank?: boolean}> = ({added, blank = true}) => (
  <div style={{fontFamily: FONT, fontWeight: 800, fontSize: added ? 41 : 49, lineHeight: 1.35, display: 'flex', flexWrap: 'wrap', gap: 13, alignItems: 'center'}}>
    <span>{prompt}</span>
    {added && <span style={{color: C.teal, background: '#133d50', borderRadius: 13, padding: '2px 12px'}}>forward</span>}
    {blank && <span style={{width: 88, height: 54, display: 'inline-block', border: `2px dashed ${C.teal}`, borderRadius: 12, textAlign: 'center', color: C.teal, fontSize: 33}}>?</span>}
  </div>
);

const TeachingVisual: React.FC<{scene: number; beat: number; reveal: number}> = ({scene, beat, reveal}) => {
  if (scene === 1 || scene === 4) return <div style={panel}>
    <div style={{fontSize: 25, color: C.amber, marginBottom: 18}}>{scene === 4 ? 'អ្នកនឹងដាក់ពាក្យអ្វីបន្ទាប់?' : 'ទាយពាក្យបន្ទាប់'}</div>
    <div style={{opacity: scene === 1 && beat === 0 ? .2 : .65 + .35 * reveal}}><PromptLine /></div>
  </div>;

  if (scene === 2) return <div style={panel}>
    <div style={{fontSize: 23, color: C.amber, marginBottom: 20}}>ឧទាហរណ៍បង្ហាញ</div>
    <PromptLine added blank={beat > 0} />
    <div style={{display: 'flex', gap: 14, marginTop: 38}}>
      {labels.map((label, index) => {
        const active = index === (beat === 0 ? 1 : beat === 1 ? 0 : 2);
        return <div key={label} style={{flex: 1, display: 'grid', placeItems: 'center', minHeight: 74, textAlign: 'center',
          borderRadius: 16, fontWeight: 700, fontSize: 24, color: active ? C.teal : C.dim,
          background: active ? '#153e54' : '#081c37', border: `2px solid ${active ? C.teal : '#ffffff18'}`}}>
          {label}
        </div>;
      })}
    </div>
  </div>;

  return <div style={{...panel, minHeight: 230}}>
    <div style={{display: 'flex', gap: 14}}>
      {learning.map((label, index) => <div key={label} style={{
        flex: 1, textAlign: 'center', fontWeight: 700, fontSize: 29, color: C.teal, borderRadius: 16,
        background: '#133d50', padding: '14px 4px', opacity: beat > 0 ? 1 : fade(reveal * 35 - index * 5, 10),
      }}>{label}</div>)}
    </div>
    {beat > 0 && <div style={{marginTop: 28, opacity: .45 + .55 * reveal}}>
      <div style={{fontSize: 34, fontWeight: 700, color: C.text}}>បកប្រែ</div>
      {beat > 1 && <div style={{fontSize: 25, color: C.sky, marginTop: 5}}>សមត្ថភាពលេចឡើង [emergent behavior]</div>}
    </div>}
  </div>;
};

export const Lesson11AIGuessesTheNextWord: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = segments.findIndex((segment, index) => frame < segment.end || index === segments.length - 1);
  const segment = segments[scene];
  const local = frame - segment.start;
  const seconds = local / fps;
  const beat = Math.max(0, segment.cues.findIndex((_, index) => seconds < (segment.cues[index + 1]?.start ?? Infinity)));
  const cue = segment.cues[beat];
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const reveal = fade(local - (cue?.start ?? 0) * fps, 24);
  const behavior: Behavior = ['asking_question', beat ? 'pointing_right' : 'explaining', 'pointing_right', 'thinking', 'call_to_action'][scene] as Behavior;
  const expression: Expression = scene === 0 ? 'curious' : scene === 3 ? 'thoughtful' : scene === 4 ? 'happy' : 'confident';
  const opening = scene === 0;
  const sideCallout = scene === 1 ? 'ពាក្យបន្ទាប់?' : scene === 2 ? 'ទាយ → បន្ថែម → ទាយទៀត' : scene === 3 ? 'ហាត់ទាយលើអត្ថបទច្រើន' : 'សាកបំពេញឃ្លានេះ';
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 30%,#113b57 0%,#0b254c 40%,#06152f 100%)', color: C.text, fontFamily: KHMER}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(#ffffff05 1px,transparent 1px),linear-gradient(90deg,#ffffff05 1px,transparent 1px)', backgroundSize: '90px 90px'}} />
    <div style={{position: 'absolute', top: 168, left: 76, right: 120, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT}}>
      <span style={{color: C.amber, border: `1px solid ${C.amber}`, borderRadius: 30, padding: '9px 18px', fontSize: 24, fontWeight: 800}}>Lesson 1.1</span>
      <span style={{color: C.dim, fontSize: 24, fontWeight: 800}}>BUILD AN LLM</span>
    </div>
    <AbsoluteFill style={{opacity: .55 + .45 * fade(local), transform: `translateY(${(1 - fade(local)) * 12}px)`}}>
      <div style={{position: 'absolute', top: opening ? 265 : 263, left: 76, right: 120, textAlign: opening ? 'center' : 'left'}}>
        <div style={{fontSize: opening ? 60 : 52, fontWeight: 800, lineHeight: 1.52}}>{headings[scene]}</div>
        {opening && <>
          <div style={{fontSize: 53, fontWeight: 800, color: C.teal, lineHeight: 1.55}}>វាទាយពាក្យបន្ទាប់</div>
          <div style={{fontFamily: FONT, fontSize: 25, color: C.dim, marginTop: 17}}>{title}</div>
        </>}
      </div>
      {opening ? <div style={{...panel, position: 'absolute', top: 1125, left: 175, right: 200, textAlign: 'center', color: C.sky, fontSize: 31, fontWeight: 700}}>ChatGPT (ឧទាហរណ៍)</div> :
        <div style={{position: 'absolute', top: 415, left: 76, right: 120}}><TeachingVisual scene={scene} beat={beat} reveal={reveal} /></div>}
      <div style={{position: 'absolute', left: opening ? 250 : 78, top: opening ? 563 : 855, width: opening ? 550 : 420, height: opening ? 550 : 420}}>
        <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg"
          event={{id: segment.id, behavior, expression, headMotion: 'subtle', layout: 'split_left', startFrame: segment.start, endFrame: segment.end}} />
      </div>
      {!opening && <div style={{position: 'absolute', left: 527, right: 120, top: 1010, fontSize: 35, fontWeight: 700, color: C.teal, lineHeight: 1.55}}>{sideCallout}</div>}
    </AbsoluteFill>
    {caption && <div style={{position: 'absolute', top: 1352, left: 76, right: 120, padding: '21px 28px', background: '#030d23f2',
      border: '1px solid #ffffff30', borderRadius: 24, fontSize: 36, lineHeight: 1.6, textAlign: 'center'}}>{caption}</div>}
    <div style={{position: 'absolute', left: 76, right: 120, top: 1600, background: '#ffffff20', height: 4}}>
      <div style={{height: 4, width: `${(frame + 1) / durationInFrames * 100}%`, background: C.teal}} />
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)} />
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07 * Math.min(fade(frame, 30), fade(durationInFrames - frame, 45))} />
  </AbsoluteFill>;
};
