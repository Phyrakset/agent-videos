import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior, Expression} from '../../presenter/types';
import {C, FONT, KHMER} from '../../theme';
import {PointerCursor, Ripple, Shine} from '../website-development-with-ai-promo-v2/Effects';
import narration from './narration.json';

export const compositionId = 'Lesson11WhatIsALargeLanguageModelEnglishTerms';
export const title = 'What Is a Large Language Model?';
export const fps = 30;
const slug = 'lesson-1-1-what-is-an-llm-english-terms';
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
  'តើ LLM ជាអ្វី?',
  'Large Language Model (LLM)',
  'ហេតុអ្វីបានជាគេហៅថា Large Language Model?',
  'សាកទាយពាក្យបន្ទាប់',
  'Transformer និង Attention',
  'តើ LLM ស្ថិតនៅត្រង់ណា?',
  'រំឭកមេរៀន',
];
const callouts = ['','ដំណើរការ · បង្កើត · ឆ្លើយតប','Parameters · Training Dataset','ពាក្យបន្ទាប់ជាគោលដៅ','ផ្ដោតលើតម្រុយ','រៀនពីទិន្នន័យ','សាកឆ្លើយដោយខ្លួនឯង'];
const fade = (frame: number, frames = 14) => interpolate(frame, [0, frames], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});
const panel: React.CSSProperties = {
  background: '#0b2548', border: '1px solid #ffffff30', borderRadius: 28, padding: '25px 30px',
};
const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 14};
const glass: React.CSSProperties = {
  ...panel, position: 'relative', overflow: 'hidden',
  background: 'linear-gradient(155deg,#244b6b 0%,#132d50 48%,#0a1d38 100%)',
  border: '2px solid #8cdcff70',
};
const ease = (t: number) => 1 - (1 - t) ** 3;
const lessonColors = [C.sky, C.teal, C.amber, C.teal, C.violet, C.sky, C.amber];

const PredictionLab: React.FC<{beat: number; cueFrame: number; answerFrame: number}> =
  ({beat, cueFrame, answerFrame}) => {
    const chosen = beat >= 2 && answerFrame >= 7;
    const scale = chosen ? 1 + .065 * Math.sin(Math.PI * fade(answerFrame - 7, 24)) : 1;
    const answerTime = answerFrame - 7;
    return <div style={glass}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.sky}}>
        <span>NEXT-WORD PREDICTION</span><span style={{fontFamily: KHMER, color: C.amber}}>ឧទាហរណ៍បង្ហាញ</span>
      </div>
      <div style={{fontSize: 44, lineHeight: 1.55, fontWeight: 800, margin: '20px 0 16px'}}>
        សិស្ស <span style={{color: beat >= 4 ? C.amber : C.text}}>ខ្ចីសៀវភៅ</span> ពី
        <span style={{marginLeft: 16, color: C.teal}}>{chosen ? 'បណ្ណាល័យ' : '_____'}</span>
      </div>
      <div style={{...row, gap: 12, position: 'relative', paddingTop: 3}}>
        {['បណ្ណាល័យ','ទីលាន','ផ្ទះបាយ'].map((word, i) => <div key={word} style={{
          flex: 1, border: `2px solid ${chosen && i === 0 ? C.teal : '#8cdcff42'}`, borderRadius: 15,
          padding: '9px 4px', textAlign: 'center', fontSize: 30, fontWeight: 700,
          color: chosen && i === 0 ? C.teal : C.text, background: chosen && i === 0 ? '#14554d' : '#091a34',
          opacity: beat > 0 ? chosen && i > 0 ? .48 : 1 : 0,
          transform: i === 0 ? `scale(${scale})` : 'none',
        }}>{chosen && i === 0 ? '✓ ' : ''}{word}</div>)}
        <PointerCursor frame={answerFrame} from={[255,84]} to={[118,34]} start={-13} end={7} pressAt={7} />
        <Ripple frame={answerFrame} start={7} x={118} y={34} />
      </div>
      <div style={{minHeight: 38, fontSize: 25, marginTop: 13, color: C.sky, opacity: beat >= 3 ? ease(fade(cueFrame)) : chosen ? fade(answerTime) : 1}}>
        {beat >= 4 ? 'បរិបទ · រចនាសម្ព័ន្ធ · ទំនាក់ទំនង' : beat >= 3 ? 'ពាក្យពិតក្នុងអត្ថបទ = គោលដៅ' : beat === 1 ? 'ជ្រើសពាក្យដែលសមនឹងឃ្លា' : ''}
      </div>
    </div>;
};

const AttentionDiagram: React.FC<{beat: number; reveal: number}> = ({beat, reveal}) => {
  const active = beat >= 1;
  const line = beat === 1 ? ease(reveal) : active ? 1 : 0;
  return <div style={{...glass, borderColor: '#a78bfa8a'}}>
    <div style={{fontSize: 24, color: C.amber}}>ឧទាហរណ៍បង្ហាញ · Attention</div>
    <div style={{display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 16, fontSize: 37, fontWeight: 800}}>
      {['សិស្ស','ខ្ចី','សៀវភៅ','ពី','បណ្ណាល័យ'].map((word, i) => <span key={word} style={{
        color: i === 4 ? C.teal : active && (i === 1 || i === 2) ? C.amber : C.text,
        padding: '5px 12px', background: active && (i === 1 || i === 2) ? '#63491d' : '#091c37', borderRadius: 14,
      }}>{word}</span>)}
    </div>
    <svg viewBox="0 0 800 120" width="100%" height="120" aria-label="Illustrative context links" style={{display: 'block'}}>
      <path d="M205 6 C210 108 600 108 699 13 M366 6 C376 76 629 80 699 13" pathLength={1} strokeDasharray={1}
        strokeDashoffset={1 - line} fill="none" stroke={C.violet} strokeWidth="5" strokeLinecap="round" />
      <path d="M681 19 L700 10 L696 31" stroke={C.violet} strokeWidth="5" fill="none" opacity={line} />
    </svg>
    <div style={{fontSize: 25, color: C.sky, opacity: line}}>ខ្ចី + សៀវភៅ → តម្រុយសម្រាប់ទាយពាក្យបន្ទាប់</div>
  </div>;
};
const Tag: React.FC<{children: React.ReactNode; active?: boolean; color?: string; opacity?: number}> =
  ({children, active = true, color = C.teal, opacity = 1}) => <div style={{
    flex: 1, padding: '12px 14px', borderRadius: 15, background: active ? '#133d50' : '#081c37',
    color: active ? color : C.dim, opacity, border: `1px solid ${active ? color : '#ffffff25'}`,
    textAlign: 'center', fontSize: 30, lineHeight: 1.5, fontWeight: 700,
  }}>{children}</div>;

const Diagram: React.FC<{scene: number; beat: number; reveal: number; cueFrame: number; answerFrame: number; tailFrame: number}> =
  ({scene, beat, reveal, cueFrame, answerFrame, tailFrame}) => {
  if (scene === 1) return <div style={panel}>
    <div style={{...row, marginBottom: 22}}>
      <Tag>អត្ថបទបញ្ចូល</Tag><span>→</span><Tag color={C.amber}>LLM</Tag><span>→</span>
      <Tag opacity={beat >= 1 ? reveal : .28}>អត្ថបទឆ្លើយតប</Tag>
    </div>
    <div style={{fontSize: 28, color: C.sky, opacity: 1}}>Deep Neural Network · Training Dataset</div>
  </div>;

  if (scene === 2) return <Shine frame={cueFrame} start={0} style={{...glass, display: 'grid', gap: 13}}>
    <div style={row}><Tag active={beat < 3}>ទំហំគំរូ</Tag><span>→</span><Tag active={beat < 3}>Parameters ច្រើន</Tag></div>
    <div style={row}><Tag active={beat >= 3}>ទំហំទិន្នន័យ</Tag><span>→</span><Tag active={beat >= 3}>Training Dataset ធំ</Tag></div>
    <div style={{fontSize: 25, color: C.sky, minHeight: 42, opacity: beat >= 2 ? .5 + .5 * reveal : 0}}>
      {beat < 3 ? 'កែសម្រួលទម្ងន់ពេលបង្វឹក' : 'អត្ថបទជាឧទាហរណ៍សម្រាប់រៀន'}
    </div>
  </Shine>;

  if (scene === 3) return <PredictionLab beat={beat} cueFrame={cueFrame} answerFrame={answerFrame} />;
  if (scene === 4) return <AttentionDiagram beat={beat} reveal={reveal} />;

  if (scene === 5) {
    const levels = [
      {label: 'AI', at: 0, color: C.sky},
      {label: 'Machine Learning', at: 1, color: C.violet},
      {label: 'Deep Learning', at: 3, color: C.teal},
      {label: 'LLM', at: 4, color: C.amber},
    ];
    let diagram: React.ReactNode = null;
    for (const {label, at, color} of [...levels].reverse()) {
      if (beat < at) continue;
      diagram = <div style={{border: `2px solid ${color}`, borderRadius: 17, background: '#102d4d', padding: '7px 17px',
        fontFamily: FONT, color, fontSize: 28, fontWeight: 800, opacity: beat === at ? .25 + .75 * ease(reveal) : 1,
        transform: beat === at ? `translateX(${(1 - ease(reveal)) * 24}px)` : undefined}}>
        {label}{diagram}
      </div>;
    }
    return <div style={glass}>{diagram}
      {beat === 2 && <div style={{marginTop: 12, fontSize: 26, color: C.sky}}>អ៊ីមែលមានស្លាក → Spam Filter</div>}
      {beat === 3 && <div style={{marginTop: 12, fontSize: 26, color: C.teal}}>បណ្ដាញសរសៃប្រសាទច្រើនស្រទាប់</div>}
    </div>;
  }

  return <div style={glass}>
    {beat < 3 ? <div style={row}><Tag active={beat === 0}>Generative AI</Tag><Tag active={beat === 1}>ច្បាប់</Tag><Tag active={beat === 2}>ទិន្នន័យ</Tag></div> :
      <div style={{fontSize: 39, lineHeight: 1.5, fontWeight: 800, color: C.teal, opacity: .35 + .65 * reveal}}>Large ក្នុងឈ្មោះ Large Language Model សំដៅលើអ្វីខ្លះ?</div>}
    {tailFrame >= 0 && ['Parameters ច្រើន', 'Training Dataset ធំ'].map((item, i) => {
      const entry = ease(fade(tailFrame - 15 - i * 17, 14));
      return <div key={item} style={{fontSize: 30, fontWeight: 700, color: C.text, marginTop: 9,
        opacity: entry, transform: `translateX(${(1 - entry) * 22}px)`}}>
        <span style={{color: C.teal, marginRight: 14}}>✓</span>{item}
      </div>;
    })}
  </div>;
};

export const Lesson11WhatIsALargeLanguageModelEnglishTerms: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = segments.findIndex((segment, index) => frame < segment.end || index === segments.length - 1);
  const segment = segments[scene];
  const local = frame - segment.start;
  const seconds = local / fps;
  const beat = Math.max(0, segment.cues.findIndex((_, index) => seconds < (segment.cues[index + 1]?.start ?? Infinity)));
  const cue = segment.cues[beat];
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const cueFrame = local - (cue?.start ?? 0) * fps;
  const reveal = fade(cueFrame, 20);
  const answerFrame = local - (segment.cues[2]?.start ?? 999) * fps;
  const behaviors: Behavior[] = ['asking_question', 'explaining', 'pointing_right', beat < 2 ? 'asking_question' : 'pointing_right', 'pointing_right', 'explaining', 'call_to_action'];
  const behavior = behaviors[scene];
  const expression: Expression = behavior === 'asking_question' ? 'curious' : scene === 6 ? 'happy' : 'confident';
  const opening = scene === 0;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 62% 28%,${lessonColors[scene]}35 0%,transparent 51%),linear-gradient(150deg,#0b254c,#06152f 68%)`, color: C.text, fontFamily: KHMER}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(#ffffff05 1px,transparent 1px),linear-gradient(90deg,#ffffff05 1px,transparent 1px)', backgroundSize: '90px 90px'}} />
    <div style={{position: 'absolute', top: 168, left: 76, right: 120, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT}}>
      <span style={{color: C.amber, border: `1px solid ${C.amber}`, borderRadius: 30, padding: '9px 18px', fontSize: 24, fontWeight: 800}}>Lesson 1.1</span>
      <span style={{color: C.dim, fontSize: 24, fontWeight: 800}}>BUILD AN LLM</span>
    </div>
    <AbsoluteFill style={{opacity: .55 + .45 * fade(local), transform: `translateY(${(1 - fade(local)) * 12}px)`}}>
      <div style={{position: 'absolute', top: 260, left: 76, right: 120, textAlign: opening ? 'center' : 'left',
        clipPath: opening ? `inset(0 0 ${(1 - ease(fade(local, 21))) * 100}% 0)` : undefined}}>
        <div style={{fontSize: opening ? 61 : scene === 2 ? 40 : 51, fontWeight: 800, lineHeight: 1.52}}>{headings[scene]}</div>
        {opening && <div style={{fontFamily: FONT, fontSize: 33, color: C.teal, marginTop: 14}}>{title} · English terms</div>}
      </div>
      {opening ? <div style={{...row, position: 'absolute', top: 1105, left: 130, right: 160, opacity: beat > 0 ? reveal : 0}}>
        <Tag>ទំហំគំរូ</Tag><Tag>Training Dataset</Tag>
      </div> : <div style={{position: 'absolute', top: 415, left: 76, right: 120}}><Diagram scene={scene} beat={beat}
        reveal={reveal} cueFrame={cueFrame} answerFrame={answerFrame} tailFrame={frame - segment.end} /></div>}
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
