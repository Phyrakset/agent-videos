import React from 'react';
import {FONT, Theme, ease, makeKit, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {LogRegGraph} from '../appendix-kit/LogRegGraph';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'LessonA4AutomaticDifferentiation';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#1e0f24', bg1: '#3e2350', ink: '#fbf4ff', dim: '#e2d2ec', a1: '#c9a0ff',
  a2: '#7fe0ff', a3: '#ffb36b', gold: '#ffd77a', coral: '#ff8fa0',
  panel: '#2a1838', line: '#8a6aa8', motif: 'waves',
};
const K = makeKit(timeline as never, theme, 'lesson-10-4-appendix-a-automatic-differentiation');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-10-4-appendix-a-automatic-differentiation/';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md section 2a)
const Doc: React.FC<{f: number; st: number; src: string; y: number; h: number; label: string}> = ({f, st, src, y, h, label}) => <>
  <V.RealImage f={f} start={st} src={IMG + src} fit="contain" bg="#ffffff" zoom={0.02} y={y} h={h} />
  <div style={{position: 'absolute', top: y + 8, right: 76, fontFamily: FONT, fontSize: 19, color: '#fff', background: 'rgba(0,0,0,.62)', padding: '3px 10px',
    borderRadius: 8, opacity: ramp(f, st + 6, st + 14)}}>{label}</div>
</>;

const Slope = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02');
  const draw = ease(ramp(f, s + 8, s + d * 0.4)); const tan = ramp(f, s + d * 0.45, s + d * 0.6);
  const W = 900, H = 380, x = (t: number) => 40 + t * (W - 80), y = (t: number) => 40 + (H - 90) * (1 - Math.pow(2 * t - 1.3, 2) / 1.7);
  const pts = Array.from({length: 41}, (_, i) => i / 40).filter(t => t <= draw);
  const t0 = 0.3, eps = 0.01, m = (y(t0 + eps) - y(t0 - eps)) / (x(t0 + eps) - x(t0 - eps));
  return <>
    <Heading f={f} start={s} en="A Gradient Points Uphill on the Loss" kh="Chain Rule: Output → Input" />
    <div style={box}><Panel glow={theme.a1}>
      <svg width={W} height={H}>
        <path d={pts.map((t, i) => `${i ? 'L' : 'M'}${x(t)} ${H - y(t)}`).join(' ')} stroke={theme.a2} strokeWidth="5" fill="none" />
        <line x1={x(t0) - 160} y1={H - (y(t0) - 160 * m)} x2={x(t0) + 160} y2={H - (y(t0) + 160 * m)} stroke={theme.a3} strokeWidth="5" opacity={tan} />
        <circle cx={x(t0)} cy={H - y(t0)} r="12" fill={theme.a3} opacity={tan} />
        <text x={W - 40} y={H - 10} textAnchor="end" fill={theme.dim} fontSize="24" fontFamily="InterLocal">parameter →  (illustrative)</text>
        <text x="46" y="34" fill={theme.dim} fontSize="24" fontFamily="InterLocal">loss</text>
      </svg>
    </Panel></div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.4" title="Automatic Differentiation Made Easy" sub="Let PyTorch compute the gradients" edition="Appendix A · Introduction to PyTorch"
    chips={['requires_grad', 'backward()', '.grad']} />,
  gradient: Slope,
  track: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l03')} en="requires_grad=True Starts the Tracking" kh="PyTorch សាងសង់ Graph ដោយស្វ័យប្រវត្តិ" />
    <B.Code f={f} s={at('l03')} d={dur('l03')} title="same example as A.3" hi={[2, 3]} hiAt={0.3}
      lines={['y  = torch.tensor([1.0])', 'x1 = torch.tensor([1.1])', 'w1 = torch.tensor([2.2], requires_grad=True)', 'b  = torch.tensor([0.0], requires_grad=True)', 'z = x1 * w1 + b', 'a = torch.sigmoid(z)', 'loss = F.binary_cross_entropy(a, y)']} size={24} />
  </>,
  backward: ({f}: {f: number}) => {
    const s = at('l04'), d = dur('l04'), g1 = s + Math.round(d * 0.3), g2 = s + Math.round(d * 0.75);
    if (f < g1) return <>
      <Heading f={f} start={s} en="grad(...) or simply loss.backward()" kh="Gradient → .grad" />
      <Doc f={f} st={s + 4} src="docs-grad-summary.png" y={430} h={170} label="docs.pytorch.org · torch.autograd.grad" />
      <Doc f={f} st={s + 30} src="docs-backward-summary.png" y={620} h={300} label="docs.pytorch.org · Tensor.backward" />
    </>;
    if (f >= g2) return <>
      <Heading f={f} start={s} en="grad(...) or simply loss.backward()" kh="Gradient → .grad" />
      <Doc f={f} st={g2} src="docs-grad-attribute.png" y={430} h={330} label="docs.pytorch.org · Tensor.grad" />
    </>;
    return <>
      <Heading f={f} start={s} en="grad(...) or simply loss.backward()" kh="Gradient → .grad" />
      <LogRegGraph f={f} T={theme} at={s - 99} state={{nodes: 4, values: true, backward: ramp(f, s + d * 0.35, s + d * 0.7), grads: false}} />
      <div style={{position: 'absolute', top: 430, left: 64, fontFamily: MONO, fontSize: 28, color: theme.a3, opacity: ramp(f, s + d * 0.3, s + d * 0.3 + 10)}}>loss.backward()</div>
    </>;
  },
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l05')} en="Is ∂loss/∂w1 Positive or Negative?" kh="សាកទាយ" />
    <Quiz f={f} snapScale={0.04} prompt="sign of w1.grad →" options={['វិជ្ជមាន · positive', 'អវិជ្ជមាន · negative']}
      correct={1} showAt={at('l05')} thinkId="h01" selectId="h02" revealAt={at('l06')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="Both Gradients Are Negative" kh="បង្កើន w1 បន្តិច → Loss ថយ" color={theme.a3} />
    <LogRegGraph f={f} T={theme} at={at('l06') + 12} state={{nodes: 4, values: true, backward: 1, grads: true}} />
  </>,
  chain: ({f}: {f: number}) => {
    const s = at('l07'), d = dur('l07'), figEnd = s + Math.min(EXCERPT_MAX, Math.round(d * 0.4));
    return f < figEnd ? <>
      <Heading f={f} start={s} en="Chain Rule by Hand (Check)" kh="∂L/∂z = a − y" />
      <V.RealImage f={f} start={s + 6} src={IMG + 'fig-a-8-chain-rule.png'} fit="contain" bg="#ffffff" zoom={0.02} h={470}
        caption="Raschka, Build a Large Language Model (From Scratch), Fig. A.8, p. 263" />
    </> : <>
    <Heading f={f} start={s} en="Chain Rule by Hand (Check)" kh="∂L/∂z = a − y" />
    <B.Steps f={f} s={figEnd} d={s + d - figEnd} items={[['∂L/∂z = a − y', '0.918 − 1 ≈ −0.0817'], ['∂L/∂b = ∂L/∂z × 1', '≈ −0.0817'], ['∂L/∂w1 = ∂L/∂z × x1', '−0.0817 × 1.1 ≈ −0.0898']]} />
  </>;
  },
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l08')} en="Autograd Does the Calculus" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l08')} rows={[
      {en: 'requires_grad=True tracks operations', kh: 'builds the graph', c: theme.a1},
      {en: 'loss.backward() fills .grad', kh: 'w1: −0.0898 · b: −0.0817', c: theme.a3},
      {en: 'Next · Multilayer neural networks', kh: 'មេរៀន A.5', c: theme.a2},
    ]} />
  </>,
};
export const LessonA4AutomaticDifferentiation: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.4 · AUTOMATIC DIFFERENTIATION" scenes={scenes} hues={{answer: '#4a2a2a'}} /></>;
