// __LESSON__ · __TITLE__   (scaffolded by vp.py new-video on __DATE__; source: __SOURCE__)
// Pattern: shared comparison-kit (presenter, captions, quiz, checklist) + visual-kit (diagrams, charts, key points, real images)
// + SoundDesign (SFX + ducked music bed). Standard: at least 3 real images (image-plan.json), drawn visuals elsewhere.
// Replace every TODO: give this video its own palette/motif, scenes and visuals (see SCENE-PLAN.md).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT, KH, Theme, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {makeVisuals} from '../visual-kit/Visuals';
import {MusicBed, SfxCue, SfxTrack, speechSpans} from '../../components/SoundDesign';
import timeline from './timeline.json';
import extraSfx from './sfx-cues.json';

export const compositionId = '__COMP__';
export const durationInFrames = timeline.durationInFrames;

// TODO: a fresh palette + motif for this topic (compare with the previous video in SCENE-PLAN.md).
const theme: Theme = {
  bg0: '#0d1526', bg1: '#1d2d4f', ink: '#f5f7ff', dim: '#c8d2ee', a1: '#ffd36b',
  a2: '#7fd6ff', a3: '#ff9fbf', gold: '#ffd36b', coral: '#ff9fbf',
  panel: '#14223f', line: '#5f76b0', motif: 'dots',
};
const K = makeKit(timeline as never, theme, '__SLUG__');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;
const V = makeVisuals(theme);   // FlowSteps, Layers, Tree, Compare, BarChart, LineChart, Matrix, KeyPoint, CodeCard, RealImage
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const has = (id: string) => timeline.items.some((i) => i.id === id);

// TODO: the real images chosen in image-plan.json (public/ relative). At least 3 per video.
// Credits show the source only (author + licence when CC BY/BY-SA): never "screenshot" or a date.
const STEP_IMAGE: string | null = null;       // part-2 photo
const STEP_CREDIT = '';
const EVIDENCE_IMAGE: string | null = null;   // part-3 screenshot of the official source
const EVIDENCE_CREDIT = '';
const BOOK_IMAGE: string | null = null;       // part-3 book excerpt (book-figure.py --excerpt), shown <= 8 s
const BOOK_CREDIT = '';

const Explain = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02');
  return <>
    <Heading f={f} start={s} en="TODO: Self-Explanatory English Heading" kh="TODO: ចំណងជើងរងជាភាសាខ្មែរ" />
    {STEP_IMAGE && f < s + Math.round(d / 2)
      ? <V.RealImage f={f} start={s + 4} src={STEP_IMAGE} credit={STEP_CREDIT} h={480} />
      : <V.FlowSteps f={f} start={s + (STEP_IMAGE ? Math.round(d / 2) : 12)} steps={[
          {en: 'TODO step 1', kh: 'TODO'}, {en: 'TODO step 2', kh: 'TODO'}, {en: 'TODO step 3', kh: 'TODO'}]} />}
  </>;
};

const Evidence = ({f}: {f: number}) => {
  const s = at('l03'), d = dur('l03'), half = s + Math.round(d / 2);
  return <>
    <Heading f={f} start={s} en="TODO: What the Real Source Shows" kh="TODO: ប្រភពពិត" />
    {f < half || !BOOK_IMAGE
      ? (EVIDENCE_IMAGE ? <V.RealImage f={f} start={s + 4} src={EVIDENCE_IMAGE} credit={EVIDENCE_CREDIT} fit="contain" bg="#ffffff" zoom={0.03} />
        : <V.KeyPoint f={f} start={s + 4} en="TODO: drawn visual or real image" kh="TODO" />)
      : <V.RealImage f={f} start={half} src={BOOK_IMAGE} credit={BOOK_CREDIT} fit="contain" bg="#ffffff" zoom={0.02} />}
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="__LESSON__" title="__TITLE__"
    sub="TODO: one-line promise of the lesson" edition="__SOURCE__" chips={['TODO', 'TODO', 'TODO']} />,
  explain: Explain,
  evidence: Evidence,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="TODO: The Prediction Question?" kh="ទាយមើល" />
    <Quiz f={f} prompt="TODO: question" options={['TODO correct option', 'TODO wrong option']}
      correct={0} showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l05')} en="TODO: Why This Answer Is Right" kh="ចម្លើយ" />
    <div style={box}><Panel glow={theme.a1} style={{padding: 26, fontFamily: FONT, fontSize: 34}}>TODO: explanation visual</Panel></div>
  </>,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="TODO: What You Learned About __TITLE__" kh="សង្ខេប" />
    <Checklist f={f} start={at('l06')} rows={[
      {en: 'TODO key point 1', kh: 'TODO', c: theme.a1},
      {en: 'TODO key point 2', kh: 'TODO', c: theme.a2},
      {en: 'Next: TODO', kh: 'មេរៀនបន្ទាប់', c: theme.a3},
    ]} />
  </>,
};

// Sound cues aligned by construction to the kit's own timings (Quiz presses 22 frames into the select hold).
const autoSfx = (): SfxCue[] => {
  const c: SfxCue[] = [];
  if (has('l01')) c.push({frame: at('l01') + 4, sfx: 'impact', note: 'title'});
  let prev = '';
  for (const i of timeline.items) {
    if (prev && i.scene !== prev && i.scene !== 'title') c.push({frame: i.startFrame, sfx: 'whoosh-short', note: `scene ${i.scene}`});
    prev = i.scene;
  }
  if (has('h01')) for (let k = 0; k < Math.floor(dur('h01') / 30); k++) c.push({frame: at('h01') + 3 + k * 30, sfx: 'tick', note: 'think'});
  if (has('h02')) c.push({frame: at('h02') + 22, sfx: 'click', note: 'quiz press'});
  if (has('l05')) c.push({frame: at('l05') + 2, sfx: 'chime-reveal', note: 'answer'});
  if (has('l02') && STEP_IMAGE) c.push({frame: at('l02') + 6, sfx: 'shutter', note: 'real image'});
  if (has('l03') && EVIDENCE_IMAGE) c.push({frame: at('l03') + 6, sfx: 'shutter', note: 'real image'});
  if (has('l03') && BOOK_IMAGE) c.push({frame: at('l03') + Math.round(dur('l03') / 2), sfx: 'swipe', note: 'book figure'});
  return c;
};

export const __COMP__: React.FC = () => <AbsoluteFill>
  <K.Shell live captionBudget={46} topLabel="__TOPLABEL__" scenes={scenes} hues={{answer: '#2f3a24', recap: '#2a2a5e'}} music={false} />
  <SfxTrack cues={[...autoSfx(), ...((extraSfx as {cues: SfxCue[]}).cues ?? [])]} />
  <MusicBed bed="bed-calm" speech={speechSpans(timeline.items as never)} total={timeline.durationInFrames} />
</AbsoluteFill>;
