import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior, Expression} from '../../presenter/types';
import {C, FONT, KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId = 'Lesson11WhatIsALargeLanguageModelFullSection';
export const title = 'What Is a Large Language Model?';
export const fps = 30;
const slug = 'lesson-1-1-what-is-a-large-language-model-full-section';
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
  'តើគំរូភាសាធំជាអ្វី?',
  'គំរូភាសាធំ [LLM]',
  '«ធំ» មានន័យដូចម្តេច?',
  'សាកទាយពាក្យបន្ទាប់',
  'Transformer និង Attention',
  'តើ LLM ស្ថិតនៅត្រង់ណា?',
  'រំឭកមេរៀន',
];
const callouts = ['','ដំណើរការ · បង្កើត · ឆ្លើយតប','ប៉ារ៉ាម៉ែត្រ និងអត្ថបទបង្វឹក','ពាក្យបន្ទាប់ជាគោលដៅ','ផ្ដោតលើតម្រុយ','រៀនពីទិន្នន័យ','សាកឆ្លើយដោយខ្លួនឯង'];
const fade = (frame: number, frames = 14) => interpolate(frame, [0, frames], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});
const panel: React.CSSProperties = {
  background: '#0b2548', border: '1px solid #ffffff30', borderRadius: 28, padding: '25px 30px',
};
const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 14};
const Tag: React.FC<{children: React.ReactNode; active?: boolean; color?: string; opacity?: number}> =
  ({children, active = true, color = C.teal, opacity = 1}) => <div style={{
    flex: 1, padding: '12px 14px', borderRadius: 15, background: active ? '#133d50' : '#081c37',
    color: active ? color : C.dim, opacity, border: `1px solid ${active ? color : '#ffffff25'}`,
    textAlign: 'center', fontSize: 30, lineHeight: 1.5, fontWeight: 700,
  }}>{children}</div>;

const Diagram: React.FC<{scene: number; beat: number; reveal: number}> = ({scene, beat, reveal}) => {
  if (scene === 1) return <div style={panel}>
    <div style={{...row, marginBottom: 22}}>
      <Tag>អត្ថបទបញ្ចូល</Tag><span>→</span><Tag color={C.amber}>LLM</Tag><span>→</span>
      <Tag opacity={beat >= 2 ? reveal : .28}>អត្ថបទឆ្លើយតប</Tag>
    </div>
    <div style={{fontSize: 28, color: C.sky, opacity: beat > 0 ? 1 : .35}}>បណ្ដាញសរសៃប្រសាទជ្រៅ · អត្ថបទបង្វឹក</div>
  </div>;

  if (scene === 2) return <div style={{...panel, display: 'grid', gap: 13}}>
    <div style={row}><Tag active={beat < 3}>ទំហំគំរូ</Tag><span>→</span><Tag active={beat < 3}>ប៉ារ៉ាម៉ែត្រ</Tag></div>
    <div style={row}><Tag active={beat >= 3}>ទំហំទិន្នន័យ</Tag><span>→</span><Tag active={beat >= 3}>អត្ថបទបង្វឹក</Tag></div>
    <div style={{fontSize: 25, color: C.sky, minHeight: 42, opacity: beat >= 2 ? .5 + .5 * reveal : 0}}>
      {beat < 3 ? 'កែសម្រួលទម្ងន់ពេលបង្វឹក' : 'អត្ថបទជាឧទាហរណ៍សម្រាប់រៀន'}
    </div>
  </div>;

  if (scene === 3 || scene === 4) {
    const attention = scene === 4;
    const showAnswer = attention || beat >= 2;
    const highlight = attention ? beat >= 2 : beat >= 4;
    return <div style={panel}>
      <div style={{fontSize: 23, color: C.amber, marginBottom: 14}}>ឧទាហរណ៍បង្ហាញ</div>
      <div style={{fontSize: 42, lineHeight: 1.65, fontWeight: 800}}>
        សិស្ស <span style={{color: highlight ? C.amber : C.text}}>ខ្ចីសៀវភៅ</span> ពី
        <span style={{marginLeft: 14, color: C.teal, borderBottom: `2px solid ${C.teal}`, opacity: !attention && beat === 2 ? .25 + .75 * reveal : 1}}>
          {showAnswer ? 'បណ្ណាល័យ' : '______'}
        </span>
      </div>
      {attention ? <div style={{...row, marginTop: 16, opacity: beat > 0 ? 1 : 0}}>
        <Tag active={highlight}>ខ្ចី + សៀវភៅ</Tag><span style={{color: C.amber, opacity: highlight ? reveal : .2}}>→</span><Tag active={highlight}>បណ្ណាល័យ</Tag>
      </div> : <div style={{fontSize: 27, marginTop: 14, color: C.sky, opacity: beat >= 3 ? 1 : 0}}>
        {beat >= 4 ? 'បរិបទ · រចនាសម្ព័ន្ធ · ទំនាក់ទំនង' : 'ពាក្យពិតក្នុងអត្ថបទ = គោលដៅ'}
      </div>}
    </div>;
  }

  if (scene === 5) {
    const levels = [
      {label: 'AI', at: 0, color: C.sky},
      {label: 'Machine Learning', at: 1, color: C.violet},
      {label: 'Deep Learning', at: 3, color: C.teal},
      {label: 'LLM', at: 5, color: C.amber},
    ];
    let diagram: React.ReactNode = null;
    for (const {label, at, color} of [...levels].reverse()) {
      if (beat < at) continue;
      diagram = <div style={{border: `2px solid ${color}`, borderRadius: 17, background: '#102d4d', padding: '6px 14px',
        fontFamily: FONT, color, fontSize: 25, fontWeight: 800, opacity: beat === at ? .4 + .6 * reveal : 1}}>
        {label}{diagram}
      </div>;
    }
    return <div style={panel}>{diagram}
      {beat === 2 && <div style={{marginTop: 12, fontSize: 26, color: C.sky}}>អ៊ីមែលមានស្លាក → តម្រងអ៊ីមែល</div>}
      {beat === 4 && <div style={{marginTop: 12, fontSize: 26, color: C.teal}}>បណ្ដាញសរសៃប្រសាទច្រើនស្រទាប់</div>}
    </div>;
  }

  return <div style={panel}>
    {beat < 3 ? <div style={row}><Tag active={beat === 0}>Generative AI</Tag><Tag active={beat === 1}>ច្បាប់</Tag><Tag active={beat === 2}>ទិន្នន័យ</Tag></div> :
      <div style={{fontSize: 46, lineHeight: 1.5, fontWeight: 800, color: C.teal, opacity: .35 + .65 * reveal}}>តើអ្វីខ្លះដែលមានទំហំធំ?</div>}
  </div>;
};

export const Lesson11WhatIsALargeLanguageModelFullSection: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = segments.findIndex((segment, index) => frame < segment.end || index === segments.length - 1);
  const segment = segments[scene];
  const local = frame - segment.start;
  const seconds = local / fps;
  const beat = Math.max(0, segment.cues.findIndex((_, index) => seconds < (segment.cues[index + 1]?.start ?? Infinity)));
  const cue = segment.cues[beat];
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const reveal = fade(local - (cue?.start ?? 0) * fps, 20);
  const behaviors: Behavior[] = ['asking_question', 'explaining', 'pointing_right', beat < 2 ? 'asking_question' : 'pointing_right', 'pointing_right', 'explaining', 'call_to_action'];
  const behavior = behaviors[scene];
  const expression: Expression = behavior === 'asking_question' ? 'curious' : scene === 6 ? 'happy' : 'confident';
  const opening = scene === 0;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 30%,#113b57 0%,#0b254c 40%,#06152f 100%)', color: C.text, fontFamily: KHMER}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(#ffffff05 1px,transparent 1px),linear-gradient(90deg,#ffffff05 1px,transparent 1px)', backgroundSize: '90px 90px'}} />
    <div style={{position: 'absolute', top: 168, left: 76, right: 120, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT}}>
      <span style={{color: C.amber, border: `1px solid ${C.amber}`, borderRadius: 30, padding: '9px 18px', fontSize: 24, fontWeight: 800}}>Lesson 1.1</span>
      <span style={{color: C.dim, fontSize: 24, fontWeight: 800}}>BUILD AN LLM</span>
    </div>
    <AbsoluteFill style={{opacity: .55 + .45 * fade(local), transform: `translateY(${(1 - fade(local)) * 12}px)`}}>
      <div style={{position: 'absolute', top: 260, left: 76, right: 120, textAlign: opening ? 'center' : 'left'}}>
        <div style={{fontSize: opening ? 61 : 51, fontWeight: 800, lineHeight: 1.52}}>{headings[scene]}</div>
        {opening && <div style={{fontFamily: FONT, fontSize: 33, color: C.teal, marginTop: 14}}>{title}</div>}
      </div>
      {opening ? <div style={{...row, position: 'absolute', top: 1105, left: 130, right: 160, opacity: beat > 0 ? reveal : 0}}>
        <Tag>ទំហំគំរូ</Tag><Tag>អត្ថបទបង្វឹក</Tag>
      </div> : <div style={{position: 'absolute', top: 415, left: 76, right: 120}}><Diagram scene={scene} beat={beat} reveal={reveal} /></div>}
      <div style={{position: 'absolute', left: opening ? 240 : 78, top: opening ? 510 : 846, width: opening ? 555 : 420, height: opening ? 555 : 420}}>
        <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg"
          event={{id: segment.id, behavior, expression, headMotion: 'subtle', layout: 'split_left', startFrame: segment.start, endFrame: segment.end}} />
      </div>
      {!opening && <div style={{position: 'absolute', left: 525, right: 120, top: 1000, fontSize: 34, fontWeight: 700, color: C.teal, lineHeight: 1.55}}>{callouts[scene]}</div>}
    </AbsoluteFill>
    {caption && <div style={{position: 'absolute', top: 1330, left: 76, right: 120, padding: '20px 28px', background: '#030d23f2',
      border: '1px solid #ffffff30', borderRadius: 24, fontSize: 35, lineHeight: 1.6, textAlign: 'center'}}>{caption}</div>}
    <div style={{position: 'absolute', left: 76, right: 120, top: 1600, background: '#ffffff20', height: 4}}>
      <div style={{height: 4, width: `${(frame + 1) / durationInFrames * 100}%`, background: C.teal}} />
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)} />
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07 * Math.min(fade(frame, 30), fade(durationInFrames - frame, 45))} />
  </AbsoluteFill>;
};
