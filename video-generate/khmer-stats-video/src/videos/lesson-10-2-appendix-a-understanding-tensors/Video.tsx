import React from 'react';
import {FONT, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'LessonA2UnderstandingTensors';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#13123a', bg1: '#2b2a7a', ink: '#f4f3ff', dim: '#d0cff5', a1: '#ffb86b',
  a2: '#7fe7ff', a3: '#c9a3ff', gold: '#ffd76b', coral: '#ff8f9a',
  panel: '#1e1d55', line: '#6b6ac0', motif: 'grid',
};
const K = makeKit(timeline as never, theme, 'lesson-10-2-appendix-a-understanding-tensors');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-10-2-appendix-a-understanding-tensors/';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md section 2a)

const Cell: React.FC<{v: number | string; c: string; hot?: boolean; w?: number}> = ({v, c, hot, w = 64}) =>
  <div style={{width: w, height: 58, borderRadius: 10, border: `3px solid ${c}`, background: hot ? `${c}66` : `${c}18`, display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: theme.ink}}>{v}</div>;
const Mat: React.FC<{rows: (number | string)[][]; c: string; hot?: [number, number][]; w?: number}> = ({rows, c, hot = [], w}) =>
  <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>{rows.map((r, i) => <div key={i} style={{display: 'flex', gap: 6}}>{r.map((v, j) =>
    <Cell key={j} v={v} c={c} w={w} hot={hot.some(([a, b]) => a === i && b === j)} />)}</div>)}</div>;

const Dims = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02');
  const steps: [string, React.ReactNode][] = [
    ['0D · scalar', <Mat rows={[[1]]} c={theme.a1} />],
    ['1D · vector', <Mat rows={[[1, 2, 3]]} c={theme.a2} />],
    ['2D · matrix', <Mat rows={[[1, 2], [3, 4]]} c={theme.a3} />],
    ['3D · tensor', <div style={{position: 'relative', width: 200, height: 170}}>
      <div style={{position: 'absolute', left: 64, top: 0, opacity: 0.55}}><Mat rows={[[5, 6], [7, 8]]} c={theme.gold} /></div>
      <div style={{position: 'absolute', left: 0, top: 44}}><Mat rows={[[1, 2], [3, 4]]} c={theme.gold} /></div></div>],
  ];
  const figEnd = s + Math.min(EXCERPT_MAX, Math.round(d * 0.45));
  if (f < figEnd) return <>
    <Heading f={f} start={s} en="Scalars, Vectors, Matrices, Tensors" kh="Tensor = Array ច្រើនវិមាត្រ" />
    <V.RealImage f={f} start={s + 6} src={IMG + 'fig-a-6-tensor-ranks.png'} fit="contain" bg="#ffffff" zoom={0.02} h={440}
      caption="Raschka, Build a Large Language Model (From Scratch), Fig. A.6, p. 258" />
  </>;
  return <>
    <Heading f={f} start={s} en="Scalars, Vectors, Matrices, Tensors" kh="Tensor = Array ច្រើនវិមាត្រ" />
    <div style={{...box, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
      {steps.map(([t, node], i) => {
        const st = figEnd + 6 + i * (s + d - figEnd) * 0.2;
        return <div key={t} style={{transform: `scale(${f < st ? 0 : pop(f, st)})`}}>
          <Panel glow={B.cols[i]} style={{height: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '18px'}}>
            <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: B.cols[i]}}>{t}</div>{node}</Panel></div>;
      })}
    </div>
  </>;
};

const Share: React.FC<{f: number; flipAt: number; showLinks: number}> = ({f, flipAt, showLinks}) => {
  const flipped = f >= flipAt;
  return <div style={{...box, display: 'flex', flexDirection: 'column', gap: 16}}>
    <Panel glow={theme.gold} style={{display: 'flex', alignItems: 'center', gap: 20}}>
      <div style={{fontFamily: MONO, fontSize: 26, color: theme.gold, width: 220}}>ary3d (NumPy)</div>
      <Mat rows={[[flipped ? 999 : 1, 2], [3, 4]]} c={theme.gold} w={86} hot={flipped ? [[0, 0]] : []} />
    </Panel>
    <div style={{display: 'flex', gap: 16, opacity: showLinks}}>
      {[['torch.tensor(ary3d)', 'copy', false, theme.a2], ['torch.from_numpy(ary3d)', 'shares memory', true, theme.a1]].map(([t, sub, shared, c]) =>
        <div key={t as string} style={{flex: 1}}><Panel glow={c as string} style={{padding: '14px 16px'}}>
          <div style={{fontFamily: MONO, fontSize: 21, color: c as string}}>{t}</div>
          <div style={{fontFamily: FONT, fontSize: 22, color: theme.dim, margin: '4px 0 10px'}}>{sub}</div>
          <Mat rows={[[shared && flipped ? 999 : 1, 2], [3, 4]]} c={c as string} w={80} hot={shared && flipped ? [[0, 0]] : []} />
        </Panel></div>)}
    </div>
  </div>;
};

const Matmul = ({f}: {f: number}) => {
  const s = at('l08'), d = dur('l08');
  const A = [[1, 2, 3], [4, 5, 6]];
  const outs: [number, number, number][] = [[0, 0, 14], [0, 1, 32], [1, 0, 32], [1, 1, 77]];
  const k = Math.min(3, Math.floor(ramp(f, s + d * 0.45, s + d * 0.9) * 4));
  const shown = f >= s + d * 0.45 ? k + 1 : 0;
  const [ri, ci] = shown ? [outs[shown - 1][0], outs[shown - 1][1]] : [-1, -1];
  return <>
    <Heading f={f} start={s} en="tensor2d @ tensor2d.T" kh="(2 × 3) · (3 × 2) = (2 × 2)" />
    <div style={box}><Panel glow={theme.a2} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '30px 14px'}}>
      <div><div style={{fontFamily: MONO, fontSize: 22, color: theme.dim}}>A · 2×3</div>
        <Mat rows={A} c={theme.a2} w={58} hot={ri >= 0 ? [[ri, 0], [ri, 1], [ri, 2]] : []} /></div>
      <div style={{fontFamily: FONT, fontSize: 44, color: theme.dim}}>@</div>
      <div><div style={{fontFamily: MONO, fontSize: 22, color: theme.dim}}>Aᵀ · 3×2</div>
        <Mat rows={[[1, 4], [2, 5], [3, 6]]} c={theme.a3} w={58} hot={ci >= 0 ? [[0, ci], [1, ci], [2, ci]] : []} /></div>
      <div style={{fontFamily: FONT, fontSize: 44, color: theme.dim}}>=</div>
      <div><div style={{fontFamily: MONO, fontSize: 22, color: theme.dim}}>2×2</div>
        <Mat rows={[[0, 1], [2, 3]].map(r => r.map(i => (i < shown ? outs[i][2] : '·')))} c={theme.a1} w={76} hot={shown ? [[ri, ci]] : []} /></div>
    </Panel>
      <div style={{fontFamily: MONO, fontSize: 24, color: theme.dim, marginTop: 14, textAlign: 'center', opacity: shown ? 1 : 0}}>
        {['1·1 + 2·2 + 3·3 = 14', '1·4 + 2·5 + 3·6 = 32', '4·1 + 5·2 + 6·3 = 32', '4·4 + 5·5 + 6·6 = 77'][Math.max(0, shown - 1)]}</div></div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.2" title="Understanding Tensors" sub="The data structure behind every PyTorch model" edition="Appendix A · Introduction to PyTorch"
    chips={['0D', '1D', '2D', '3D']} />,
  dims: Dims,
  create: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l03')} en="Copy or Share? Creating Tensors From NumPy" kh="torch.tensor vs torch.from_numpy" />
    <Share f={f} flipAt={1e9} showLinks={ramp(f, at('l03') + dur('l03') * 0.35, at('l03') + dur('l03') * 0.35 + 14)} />
  </>,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="ary3d[0, 0, 0] = 999 → Which Tensor Changes?" kh="សាកទាយ" />
    <Quiz f={f} snapScale={0.03} mono prompt="after the NumPy edit →" options={['torch.tensor(ary3d)', 'torch.from_numpy(ary3d)']}
      correct={1} showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: ({f}: {f: number}) => {
    const docs = at('l05') + Math.round(dur('l05') * 0.45);
    return <>
      <Heading f={f} start={at('l05')} en="from_numpy Sees the 999 · the Copy Does Not" kh="Memory ដដែល vs ច្បាប់ចម្លង" color={theme.a1} />
      {f < docs ? <Share f={f} flipAt={at('l05') + 16} showLinks={1} /> : <>
        {([['docs-from-numpy-shares-memory.png', 'docs.pytorch.org · torch.from_numpy', 430, 0], ['docs-tensor-always-copies.png', 'docs.pytorch.org · torch.Tensor', 700, 20]] as const).map(([src, label, y, dt]) =>
          <React.Fragment key={src}>
            <V.RealImage f={f} start={docs + dt} src={IMG + src} fit="contain" bg="#ffffff" zoom={0.02} y={y} h={250} />
            <div style={{position: 'absolute', top: y + 8, right: 76, fontFamily: FONT, fontSize: 19, color: '#fff', background: 'rgba(0,0,0,.62)', padding: '3px 10px',
              borderRadius: 8, opacity: ramp(f, docs + dt + 6, docs + dt + 14)}}>{label}</div>
          </React.Fragment>)}
      </>}
    </>;
  },
  dtype: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="Tensor Data Types" kh="int64 · float32 · .to()" />
    <B.Pair f={f} s={at('l06')} d={dur('l06')} choose="right" at={0.55}
      left={['torch.int64', ['torch.tensor([1, 2, 3])', 'Python integers', 'ចំនួនគត់']]}
      right={['torch.float32', ['torch.tensor([1.0, 2.0, 3.0])', 'enough precision · less memory', '.to(torch.float32)']]} />
  </>,
  ops: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l07')} en="Common Tensor Operations" kh="shape · reshape/view · T · matmul" />
    <B.Code f={f} s={at('l07')} d={dur('l07')} title="tensor2d = [[1, 2, 3], [4, 5, 6]]" hi={[0, 1, 2, 3, 4]} hiAt={0.2}
      lines={['tensor2d.shape        # torch.Size([2, 3])', 'tensor2d.reshape(3, 2) # [[1,2],[3,4],[5,6]]', 'tensor2d.view(3, 2)    # same values', 'tensor2d.T            # [[1,4],[2,5],[3,6]]', 'tensor2d.matmul(tensor2d.T)  # or  @']} size={24} />
  </>,
  matmul: Matmul,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="Tensors in a Nutshell" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l09')} rows={[
      {en: '0D → 1D → 2D → 3D and beyond', kh: 'scalar · vector · matrix · tensor', c: theme.a2},
      {en: 'from_numpy shares memory', kh: 'torch.tensor copies', c: theme.a1},
      {en: 'int64 · float32 · matmul with @', kh: '[[14, 32], [32, 77]]', c: theme.a3},
      {en: 'Next · Models as computation graphs', kh: 'មេរៀន A.3', c: theme.gold},
    ]} />
  </>,
};
export const LessonA2UnderstandingTensors: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.2 · UNDERSTANDING TENSORS" scenes={scenes} hues={{answer: '#3d2a5a'}} /></>;
