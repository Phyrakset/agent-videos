import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'LessonA1WhatIsPyTorch';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#2a1408', bg1: '#5a2c12', ink: '#fff7f0', dim: '#f3d9c6', a1: '#ff9a3c',
  a2: '#8fe3ff', a3: '#ffe07a', gold: '#ffe07a', coral: '#ff8a7a',
  panel: '#3b1d0e', line: '#b0714a', motif: 'dashes',
};
const K = makeKit(timeline as never, theme, 'lesson-10-1-appendix-a-what-is-pytorch');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-10-1-appendix-a-what-is-pytorch/';
const BOOK = 'Raschka, Build a Large Language Model (From Scratch)';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md section 2a)

const PILLARS: [string, string, string][] = [['Tensor library', 'NumPy-like · runs on GPU', theme.a2], ['Autograd', 'automatic gradients', theme.a1], ['Deep learning library', 'modules · losses · optimizers', theme.a3]];
const Pillars: React.FC<{f: number; starts: number[]; focus?: number}> = ({f, starts, focus = -1}) =>
  <div style={{...box, display: 'flex', gap: 16, alignItems: 'flex-end', height: 480}}>
    {PILLARS.map(([t, sub, c], i) => {
      const g = ease(ramp(f, starts[i], starts[i] + 20));
      const dim = focus >= 0 && focus !== i;
      return <div key={t} style={{flex: 1, height: 460 * g, opacity: g < 0.03 ? 0 : dim ? 0.4 : 1, transform: `scale(${focus === i ? 1.04 : 1})`, transformOrigin: 'bottom center'}}>
        <div style={{height: '100%', borderRadius: '22px 22px 8px 8px', border: `4px solid ${c}`, background: `linear-gradient(${c}33, ${c}0a)`, padding: '20px 14px', overflow: 'hidden',
          boxShadow: focus === i ? `0 0 0 6px ${c}55` : 'none'}}>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c, lineHeight: 1.2}}>{t}</div>
          <div style={{fontFamily: FONT, fontSize: 23, color: theme.dim, marginTop: 10}}>{sub}</div>
          <div style={{fontFamily: FONT, fontSize: 70, fontWeight: 800, color: `${c}66`, marginTop: 30}}>{i + 1}</div>
        </div>
      </div>;
    })}
  </div>;

const Core = ({f}: {f: number}) => {
  const s = at('l03'), s2 = at('l04'), d2 = dur('l04');
  return <>
    <Heading f={f} start={s} en="PyTorch’s Three Core Components" kh="ផ្នែកសំខាន់ ៣" />
    {(() => {
      const fig = Math.max(s2 + Math.round(d2 * 0.45) + 60, s2 + d2 - EXCERPT_MAX);
      return f < fig ? <Pillars f={f} starts={[s + 20, s2 + 10, s2 + Math.round(d2 * 0.45)]} />
        : <V.RealImage f={f} start={fig} src={IMG + 'fig-a-1-three-components.png'} fit="contain" bg="#ffffff" zoom={0.02} h={440}
            caption={`${BOOK}, Fig. A.1, p. 252`} />;
    })()}
  </>;
};

const DL = ({f}: {f: number}) => {
  const s = at('l07'), d = dur('l07');
  const ring = (r: number, label: string, c: string, st: number, y: number) => {
    const t = f < st ? 0 : Math.min(1, pop(f, st));
    return <div style={{position: 'absolute', left: 476 - r, top: 260 - r + (460 - 260) * 0, width: r * 2, height: r * 2, borderRadius: '50%', border: `4px solid ${c}`, background: `${c}12`,
      transform: `scale(${t})`}}>
      <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c}}>{label}</div></div>;
  };
  const llm = s + Math.round(d * 0.78);
  const fig = s + Math.round(d * 0.55);
  if (f >= fig && f < llm) return <>
    <Heading f={f} start={s} en="AI ⊃ Machine Learning ⊃ Deep Learning" kh="LLM = Deep Learning" />
    <V.RealImage f={f} start={fig} src={IMG + 'fig-a-2-ai-ml-dl.png'} fit="contain" bg="#ffffff" zoom={0.02} h={440} caption={`${BOOK}, Fig. A.2, p. 253`} />
  </>;
  return <>
    <Heading f={f} start={s} en="AI ⊃ Machine Learning ⊃ Deep Learning" kh="LLM = Deep Learning" />
    <div style={{...box, height: 520}}>
      {ring(250, 'AI', theme.a3, s + 10, 24)}
      {ring(180, 'Machine learning', theme.a2, s + Math.round(d * 0.25), 22)}
      {ring(110, 'Deep learning', theme.a1, s + Math.round(d * 0.5), 26)}
      <div style={{position: 'absolute', left: 476 - 44, top: 260 - 10, width: 88, height: 88, borderRadius: '50%', background: theme.a1, color: theme.bg0, display: 'grid', placeItems: 'center',
        fontFamily: FONT, fontWeight: 800, fontSize: 26, transform: `scale(${f < llm ? 0 : pop(f, llm)})`}}>LLM</div>
    </div>
  </>;
};

const Install = ({f}: {f: number}) => {
  const s = at('l08'), d = dur('l08'), sel = s + Math.round(d * 0.32);
  if (f < sel) return <>
    <Heading f={f} start={s} en="Install PyTorch and Check Your Hardware" kh="pip install torch" />
    <V.RealImage f={f} start={s + 6} src={IMG + 'pytorch-install-selector.png'} fit="contain" bg="#ffffff" zoom={0.02} h={470} credit="pytorch.org/get-started/locally" />
    <div style={{position: 'absolute', top: 912, left: 64, fontFamily: FONT, fontSize: 22, color: theme.dim, opacity: ramp(f, s + 20, s + 30)}}>today’s selector · the book used PyTorch 2.4.0</div>
  </>;
  const lines = ['$ pip install torch', '>>> import torch', '>>> torch.__version__', ">>> torch.cuda.is_available()   # NVIDIA GPU?", ">>> torch.backends.mps.is_available()   # Apple Silicon?"];
  return <>
    <Heading f={f} start={s} en="Install PyTorch and Check Your Hardware" kh="pip install torch" />
    <div style={box}><Panel glow={theme.a3} style={{background: '#140a05'}}>
      {lines.map((l, i) => {
        const a = sel + 6 + i * (s + d - sel) * 0.16; const n = Math.round(l.length * ramp(f, a, a + 22));
        return <div key={l} style={{fontFamily: MONO, fontSize: 25, lineHeight: 1.7, color: l.startsWith('$') ? theme.a3 : theme.ink, whiteSpace: 'pre'}}>{l.slice(0, n)}</div>;
      })}
    </Panel></div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.1" title="What Is PyTorch?" sub="The library behind every chapter" edition="Appendix A · Introduction to PyTorch"
    chips={['tensors', 'autograd', 'nn']} />,
  intro: ({f}: {f: number}) => f < at('l02') + Math.round(dur('l02') * 0.4) ? <>
    <Heading f={f} start={at('l02')} en="An Open-Source Deep Learning Library" kh="ពេញនិយមក្នុងការស្រាវជ្រាវ" />
    <V.RealImage f={f} start={at('l02') + 6} src={IMG + 'pytorch-repo.png'} credit="github.com/pytorch/pytorch" h={480} pos="center 46%" zoom={0.03} bg="#ffffff" />
  </> : <>
    <Heading f={f} start={at('l02')} en="An Open-Source Deep Learning Library" kh="ពេញនិយមក្នុងការស្រាវជ្រាវ" />
    <B.Pair f={f} s={at('l02') + Math.round(dur('l02') * 0.4)} d={Math.round(dur('l02') * 0.6)} left={['Popular', ['open source', 'widely used in research', 'Python-first']]} right={['Balanced', ['easy for beginners', 'flexible for experts', 'ងាយប្រើ · បត់បែន']]} />
  </>,
  core: Core,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l05')} en="Which Component Computes Gradients?" kh="សាកទាយមុនមើលចម្លើយ" />
    <Quiz f={f} snapScale={0.04} prompt="gradients for training →" options={['Tensor library', 'Autograd', 'Deep learning library']}
      correct={1} showAt={at('l05')} thinkId="h01" selectId="h02" revealAt={at('l06')} />
    <ThinkRing f={f} id="h01" x={465} y={860} />
  </>,
  answer: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="Autograd: Automatic Differentiation" kh="Backpropagation ងាយស្រួល · មេរៀន A.4" color={theme.a1} />
    <Pillars f={f} starts={[-99, -99, -99]} focus={1} />
  </>,
  dl: DL,
  install: Install,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="PyTorch in One Picture" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l09')} rows={[
      {en: 'Tensor library on CPU or GPU', kh: 'NumPy-like', c: theme.a2},
      {en: 'Autograd computes gradients', kh: 'automatic differentiation', c: theme.a1},
      {en: 'Next · Understanding tensors', kh: 'មេរៀន A.2', c: theme.a3},
    ]} />
  </>,
};
export const LessonA1WhatIsPyTorch: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.1 · WHAT IS PYTORCH?" scenes={scenes} hues={{answer: '#5a3a12'}} /></>;
