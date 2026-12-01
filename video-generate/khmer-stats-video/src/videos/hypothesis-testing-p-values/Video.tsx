import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, KHMER} from '../../theme';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {SpeechGestureTimeline} from '../../presenter/Timeline';
import {scenes, gestures, parts, postingParts, durationInFrames, tailFrames, FPS, lastMatch, speechAvailable, ID, TITLE} from './config';
import {TeachingVisual, ease} from './Visuals';

// Per-slide enlargement so each diagram fills the card (checked on final phrase states).
const ZOOM: Record<string, number> = {s01: 1.3, s02: 1.25, s03: 1.15, s04: 1.3, s05: 1.2, s06: 1.2, s07: 1.3, s08: 1.2, s09: 1.3, s10: 1.12, s11: 1.12, s12: 1.2};

const Scene: React.FC<{index: number}> = ({index}) => {
  const f = useCurrentFrame(), s = scenes[index];
  const step = Math.max(0, lastMatch(s.beatFrames, b => b <= f)), since = f - s.beatFrames[step];
  const event = SpeechGestureTimeline(gestures, s.start + f);
  const part = parts[s.part - 1];
  const posting = postingParts[Math.floor(index/3)];
  const opening = s.id === 's01' || s.id === 's07';
  return <AbsoluteFill style={{opacity: ease(f / 10)}}>
    <div style={{position: 'absolute', left: 76, right: 100, top: 170, display: 'flex', justifyContent: 'space-between', color: C.amber, fontSize: 22, fontWeight: 800, letterSpacing: 1}}>
      <span>HYPOTHESIS TESTING &amp; P-VALUES • {posting.label}</span><span>CLIP {posting.number}/4</span></div>
    <div style={{position: 'absolute', left: 76, right: 100, top: 225}}>
      <div style={{fontFamily: KHMER, fontSize: 25, color: C.sky, marginBottom: 6}}>{opening ? TITLE + ' · ' : ''}{part.khmer}</div>
      <div style={{fontFamily: KHMER, fontSize: s.title.length > 26 ? 40 : 46, fontWeight: 800, lineHeight: 1.45}}>{s.title}</div>
      <div style={{fontSize: 25, color: C.teal, fontWeight: 700, marginTop: 6, lineHeight: 1.35}}>{s.english}</div></div>
    <div style={{position: 'absolute', left: 76, right: 100, top: 450, height: 520, padding: '22px 20px', boxSizing: 'border-box', borderRadius: 25, border: '1px solid #ffffff25', background: '#0b2548aa', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
      <div style={{zoom: ZOOM[s.id] ?? 1}}><TeachingVisual id={s.id} step={step} t={since}/></div></div>
    {/* Presenter cutout sits directly on the background: no card, border, shadow or gradient. */}
    <div style={{position: 'absolute', left: 58, top: 1000, width: 365, height: 365}}>
      <AnimatedPresenter identity="images/my-profile.jpg" poseSheet="presenter/presenter-poses-v2.png" event={event}/></div>
    <div style={{position: 'absolute', left: 435, right: 100, top: 1030}}>
      <div style={{fontSize: 18, color: C.amber, letterSpacing: 2, fontWeight: 800}}>KEY POINT</div>
      <div style={{fontFamily: KHMER, fontSize: 30, lineHeight: 1.6, fontWeight: 800, marginTop: 10, color: C.teal}}>{s.takeaway}</div>
      <div style={{display: 'flex', gap: 8, marginTop: 22}}>{s.beatFrames.map((_, i) => <div key={i} style={{height: 5, flex: 1, background: i <= step ? C.teal : '#ffffff22'}}/>)}</div>
      {!s.measured && <div style={{marginTop: 14, fontSize: 16, color: C.coral}}>DRAFT TIMING (estimated, no voice)</div>}
    </div>
  </AbsoluteFill>;
};

export const HypothesisTestingPValues: React.FC = () => {
  const f = useCurrentFrame(), s = scenes.find(x => f >= x.start && f < x.start + x.frames) ?? scenes[scenes.length - 1];
  const local = (f - s.start) / FPS;
  const cue = s.cues.find((c, i) => local >= c.start && (i === s.cues.length - 1 ? local < c.end + .3 : local < s.cues[i + 1].start));
  const part = postingParts.find(p => f >= p.start && f < p.end) ?? postingParts[postingParts.length - 1];
  return <AbsoluteFill style={{fontFamily: FONT, color: C.text, background: 'radial-gradient(ellipse at 65% 25%,#103e58,#0b254c 45%,#06152f)'}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#ffffff04 1px,transparent 1px),linear-gradient(90deg,#ffffff04 1px,transparent 1px)', backgroundSize: '90px 90px'}}/>
    {scenes.map((x, i) => <Sequence key={x.id} from={x.start} durationInFrames={x.frames + (i === scenes.length - 1 ? tailFrames : 0)}><Scene index={i}/></Sequence>)}
    {cue && <div style={{position: 'absolute', left: 76, right: 120, top: 1390, padding: '22px 28px', minHeight: 145, boxSizing: 'border-box', background: '#030d23ee', border: '1px solid #ffffff25', borderRadius: 24, fontFamily: KHMER, fontSize: 34, lineHeight: 1.65, textAlign: 'center'}}>{cue.text}</div>}
    <div style={{position: 'absolute', left: 76, right: 120, top: 1635, height: 4, background: '#ffffff20'}}><div style={{height: 4, width: `${ease((f - part.start) / part.frames) * 100}%`, background: C.teal}}/></div>
    {speechAvailable && <Audio src={staticFile(`audio/${ID}/narration.wav`)}/>}
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07 * Math.min(ease((f - part.start) / 30), ease((part.end - f) / 35))}/>
  </AbsoluteFill>;
};
export {durationInFrames};
