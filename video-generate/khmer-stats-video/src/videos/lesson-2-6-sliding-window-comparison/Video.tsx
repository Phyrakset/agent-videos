import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 2.6 — Sliding Window (Comparison Edition). Identity: "Film Strip" — charcoal film frames, magenta input window, cyan target window, sprocket dashes. */
export const compositionId = 'Lesson26SlidingWindowComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-2-6-sliding-window-comparison';
const T: Theme = {bg0: '#0c0c10', bg1: '#24222c', ink: '#f7f6fb', dim: 'rgba(230,228,240,0.62)', a1: '#ff4fa3', a2: '#3fe0f0', a3: '#ffd23f',
  gold: '#ffd166', coral: '#ff4fa3', panel: 'rgba(20,19,26,0.93)', line: 'rgba(63,224,240,0.35)', motif: 'dashes'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';
const IDS = [11, 12, 13, 14, 15, 16, 17, 18, 19];
const CW = 96, GAP = 6, STEP = CW + GAP;

// Toy sequence 11–19, verified by slicing script: offsets 0/2/4 → [11..14]/[12..15], [13..16]/[14..17], [15..18]/[16..19].
const Strip: React.FC<{f: number; inOff?: number; tgOff?: number; showT?: number; ghost?: number; glow?: number[]; label?: boolean}> = ({f, inOff, tgOff, showT = 0, ghost, glow = [], label = true}) =>
  <div style={{position: 'relative', width: 9 * STEP, height: 300, margin: '0 auto'}}>
    {[0, 1].map((r) => <div key={r} style={{position: 'absolute', left: 0, top: r * 150 + 20, display: 'flex', gap: GAP, opacity: r === 1 ? showT : 1}}>
      {IDS.map((id, i) => <div key={id} style={{width: CW, height: 92, borderRadius: 12, background: glow.includes(id) && r === 0 ? T.a3 : '#2e2c38', border: '2px solid #ffffff22',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 800, color: glow.includes(id) && r === 0 ? '#16141c' : T.ink,
        boxShadow: `inset 0 6px 0 rgba(0,0,0,.25)`}}>{id}</div>)}
    </div>)}
    {ghost !== undefined && <div style={{position: 'absolute', top: 12, left: ghost * STEP - 6, width: 4 * STEP + 2, height: 108, borderRadius: 16, border: `4px dashed ${T.a1}88`}} />}
    {inOff !== undefined && <div style={{position: 'absolute', top: 12, left: inOff * STEP - 6, width: 4 * STEP + 2, height: 108, borderRadius: 16, border: `5px solid ${T.a1}`, boxShadow: `0 0 30px ${T.a1}`}}>
      {label && <span style={{position: 'absolute', top: -40, left: 0, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: T.a1}}>Input</span>}</div>}
    {tgOff !== undefined && showT > 0 && <div style={{position: 'absolute', top: 162, left: tgOff * STEP - 6, width: 4 * STEP + 2, height: 108, borderRadius: 16, border: `5px solid ${T.a2}`, boxShadow: `0 0 30px ${T.a2}`, opacity: showT}}>
      {label && <span style={{position: 'absolute', bottom: -40, left: 0, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: T.a2}}>Target</span>}</div>}
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p01 = at('p01'), p02 = at('p02');
  const o = 4 * ease(ramp(f, p02 + 10, p02 + 120));
  return <>
    <Title f={f} lesson="Lesson 2.6" title="Data Sampling with a Sliding Window" sub="Build a Large Language Model (From Scratch) · §2.6 · pp. 35–40" />
    {f >= p01 + 60 && <div style={{position: 'absolute', left: 64, right: 64, top: 720, opacity: ramp(f, p01 + 60, p01 + 76)}}>
      <Strip f={f} inOff={f >= p02 ? o : undefined} label={false} />
    </div>}
  </>;
};

const PairsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p03'), p04 = at('p04'), p05 = at('p05'), h01 = at('h01');
  const showT = ease(ramp(f, p04, p04 + 20)), tgSlide = ease(ramp(f, p04, p04 + 30));
  if (f >= h01) {
    const X = [290, 4920, 2241, 287], Y = [4920, 2241, 287, 257], W = [' and', ' established', ' himself', ' in', ' a'];
    return <>
      <Heading f={f} start={s} en="Book Example · the-verdict.txt" kh="GPT-2 BPE · Context Size 4" color={T.a2} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
        <Panel glow={T.a2} style={{minHeight: 470}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: T.a1}}>x: [{X.join(', ')}]</div>
          <div style={{fontFamily: MONO, fontSize: 30, color: T.a2, marginTop: 8}}>y: &nbsp;[{Y.join(', ')}]</div>
          <div style={{marginTop: 26}}>{[1, 2, 3, 4].map((i) => { const st = h01 + 20 + i * 22; return <div key={i} style={{fontFamily: MONO, fontSize: 27, marginBottom: 8,
            opacity: ramp(f, st, st + 10), whiteSpace: 'pre'}}><span style={{color: T.a1}}>{W.slice(0, i).join('').trim()}</span><span style={{color: T.dim}}> ---&gt; </span><span style={{color: T.a2}}>{W[i].trim()}</span></div>; })}</div>
        </Panel>
      </div>
      <ReadCard f={f} start={h01 + 60}>the-verdict.txt មាន 5,145 Tokens (GPT-2 BPE)។ ចាប់ពី Token ទី 50៖ y គឺ x រំកិលមួយទីតាំង។</ReadCard>
    </>;
  }
  return <>
    <Heading f={f} start={s} en="Input and Target Windows" kh="Context Length = 4 · Target រំកិលមួយទីតាំង" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
      <Panel glow={T.a1} style={{minHeight: 460, paddingTop: 50}}>
        <Strip f={f} inOff={0} tgOff={tgSlide} showT={showT} />
        {f >= p05 && <svg width={9 * STEP} height={300} style={{position: 'absolute', left: (952 - 9 * STEP) / 2, top: 50}}>
          {[0, 1, 2, 3].map((i) => { const st = p05 + 10 + i * 14; const t = ease(ramp(f, st, st + 12));
            const x1 = i * STEP + CW / 2, x2 = (i + 1) * STEP + CW / 2;
            return <line key={i} x1={x1} y1={115} x2={x1 + (x2 - x1) * t} y2={115 + 60 * t} stroke={T.a3} strokeWidth={5} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />; })}
        </svg>}
        {f >= p05 + 70 && <div style={{textAlign: 'center', fontFamily: KH, fontSize: 26, color: T.a3, opacity: ramp(f, p05 + 70, p05 + 84)}}>11 → 12 · 12 → 13 · 13 → 14 · 14 → 15</div>}
      </Panel>
    </div>
  </>;
};

const StrideScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p06'), h02 = at('h02'), p07 = at('p07'), p08 = at('p08'), p09 = at('p09');
  const quiz = f >= h02 && f < p07;
  const jump = ease(ramp(f, p07 + 20, p07 + 50));
  const four = f >= p09; const j4 = ease(ramp(f, p09 + 10, p09 + 40));
  return <>
    <Heading f={f} start={s} en="Stride · How Far the Window Moves" kh={four ? 'Stride = 4 · មិនត្រួតគ្នា' : 'Stride = 2 · តាមដាន Window'} color={T.a3} />
    {quiz ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 32}}>[11 12 13 14] + Stride 2 → ?</span>} promptH={70}
      options={['12 13 14 15', '13 14 15 16', '15 16 17 18']} correct={1} showAt={h02} thinkId="h02" selectId="h03" revealAt={p07} mono label="តាមដាន Window · Trace" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
        <Panel glow={T.a3} style={{minHeight: 460, paddingTop: 50}}>
          <Strip f={f} ghost={f >= p07 ? (four ? 0 : 0) : undefined} inOff={four ? 4 * j4 : 2 * jump} glow={f >= p08 && !four ? [13, 14] : []} label />
          <div style={{textAlign: 'center', marginTop: -100}}>
            {f < p07 && <svg width={420} height={70}><line x1={20} y1={35} x2={20 + 2 * STEP * ease(ramp(f, s + 20, s + 60))} y2={35} stroke={T.a3} strokeWidth={6} markerEnd="" />
              <text x={240} y={45} fill={T.a3} fontSize={30} fontFamily={FONT} fontWeight={800}>Stride</text></svg>}
            {f >= p07 && !four && <div style={{fontFamily: MONO, fontSize: 30, color: T.a1, opacity: jump}}>Input #2 = [13, 14, 15, 16]</div>}
            {f >= p08 && !four && <div style={{fontFamily: KH, fontSize: 26, color: T.a3, marginTop: 8, transform: `scale(${pop(f, p08)})`}}>ត្រួតគ្នា 2 IDs៖ 13 · 14</div>}
            {four && <div style={{fontFamily: MONO, fontSize: 30, color: T.a1, opacity: j4}}>[11 12 13 14] → [15 16 17 18] · overlap 0</div>}
          </div>
        </Panel>
      </div>}
  </>;
};

const VERDICT_B = [[40, 367, 2885, 1464], [1807, 3619, 402, 271], [10899, 2138, 257, 7026], [15632, 438, 2016, 257], [922, 5891, 1576, 438], [568, 340, 373, 645], [1049, 5975, 284, 502], [284, 3285, 326, 11]];
const BatchScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p10'), p11 = at('p11'), p12 = at('p12'), h04 = at('h04');
  if (f >= h04) return <>
    <Heading f={f} start={s} en="Book Data Loader · Batch 8 × 4" kh="batch_size=8 · max_length=4 · stride=4" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 420}}>
      <Panel glow={T.a2} style={{padding: '18px 22px'}}>
        <Tag c={T.a1}>Inputs · shape (8, 4)</Tag>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 12}}>
          {VERDICT_B.flat().map((v, i) => { const st = h04 + Math.floor(i / 4) * 6; return <div key={i} style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, textAlign: 'center', padding: '6px 0', borderRadius: 8,
            background: '#2e2c38', color: T.ink, opacity: ramp(f, st, st + 8)}}>{v}</div>; })}
        </div>
      </Panel>
    </div>
    <ReadCard f={f} start={h04 + 70} top={1010}>Targets មាន shape (8, 4) ដូចគ្នា ហើយរំកិលមួយទីតាំង។ Stride 4 ធ្វើឲ្យ Windows មិនត្រួតគ្នា។</ReadCard>
  </>;
  const shelf = [[[11, 12, 13, 14], [12, 13, 14, 15]], [[13, 14, 15, 16], [14, 15, 16, 17]], [[15, 16, 17, 18], [16, 17, 18, 19]]];
  const grab = ease(ramp(f, p11 + 10, p11 + 40));
  return <>
    <Heading f={f} start={s} en="Dataset → Data Loader → Batch" kh="គូ Input / Target ក្លាយជា Tensors" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
      <Panel glow={T.a1} style={{minHeight: 470}}>
        <Tag c={T.a3}>Dataset · stride 2</Tag>
        {shelf.map(([x, y], i) => { const picked = i < 2 && f >= p11; const st = s + 10 + i * 14;
          return <div key={i} style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 12, opacity: ramp(f, st, st + 10) * (f >= p11 && i === 2 ? .35 : 1),
            transform: `translateX(${picked ? grab * 30 : 0}px)`}}>
            <span style={{fontFamily: FONT, fontSize: 22, color: T.dim, width: 40}}>#{i + 1}</span>
            <span style={{fontFamily: MONO, fontSize: 28, color: T.a1, padding: '4px 10px', border: `2px solid ${picked ? T.a1 : '#ffffff22'}`, borderRadius: 10}}>[{x.join(' ')}]</span>
            <span style={{fontFamily: MONO, fontSize: 28, color: T.a2, padding: '4px 10px', border: `2px solid ${picked ? T.a2 : '#ffffff22'}`, borderRadius: 10}}>[{y.join(' ')}]</span>
          </div>; })}
        {f >= p12 && <div style={{display: 'flex', gap: 30, marginTop: 26, transform: `scale(${pop(f, p12)})`, transformOrigin: 'left'}}>
          {(['Inputs', 'Targets'] as const).map((n, k) => <div key={n}>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: k ? T.a2 : T.a1}}>{n} · shape (2, 4)</div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 56px)', gap: 4, marginTop: 6}}>
              {shelf.slice(0, 2).map((p) => p[k]).flat().map((v, i) => <div key={i} style={{height: 44, borderRadius: 8, background: k ? `${T.a2}33` : `${T.a1}33`, fontFamily: MONO, fontSize: 24,
                fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(f, p12 + 10 + i * 4, p12 + 16 + i * 4)}}>{v}</div>)}
            </div></div>)}
        </div>}
      </Panel>
    </div>
  </>;
};

const OptionsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p13'), p14 = at('p14'), p15 = at('p15'), p16 = at('p16');
  const order = f >= p15 + 20 ? [2, 0, 3, 1, 4] : [0, 1, 2, 3, 4];
  const shuf = ease(ramp(f, p15 + 10, p15 + 40));
  return <>
    <Heading f={f} start={s} en="Batch Size · Shuffle · Drop Last" kh="ជម្រើសរបស់ Data Loader" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a2} style={{minHeight: 480}}>
        <div style={{display: 'flex', gap: 20}}>
          {[['Batch តូច', 'Memory តិច · ប្រែប្រួលច្រើន', T.a3], ['Batch ធំ', 'Memory ច្រើន · ស្ថិរជាង', T.a1]].map(([a, b, c], i) =>
            <div key={a} style={{flex: 1, padding: 16, borderRadius: 16, border: `3px solid ${c}`, opacity: f >= p14 || i === 0 ? ramp(f, s + 10 + i * 10, s + 22 + i * 10) : .3}}>
              <div style={{fontFamily: KH, fontSize: 30, fontWeight: 800, color: c}}>{a}</div><div style={{fontFamily: KH, fontSize: 24, color: T.dim}}>{b}</div></div>)}
        </div>
        {f >= p15 && <div style={{marginTop: 26}}>
          <Tag c={T.a1}>shuffle=True</Tag>
          <div style={{position: 'relative', height: 80, marginTop: 12}}>
            {[0, 1, 2, 3, 4].map((k) => { const from = k * 150, to = order.indexOf(k) * 150; const x = from + (to - from) * (f >= p15 + 20 ? 1 : shuf);
              return <div key={k} style={{position: 'absolute', left: x, top: Math.sin(shuf * Math.PI) * (k % 2 ? 20 : -20), width: 130, height: 64, borderRadius: 12, background: '#2e2c38',
                border: `2px solid ${k === 4 && f >= p16 ? T.a1 : '#ffffff33'}`, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: k === 4 && f >= p16 ? 1 - .7 * ramp(f, p16 + 30, p16 + 50) : 1}}>{k === 4 ? 'Batch 5 ½' : `Batch ${k + 1}`}</div>; })}
          </div>
        </div>}
        {f >= p16 && <div style={{marginTop: 20}}><Tag c={T.a3}>drop_last=True</Tag>
          <span style={{fontFamily: KH, fontSize: 24, color: T.dim, marginLeft: 14}}>រំលង Batch ចុងក្រោយដែលមិនពេញ</span></div>}
      </Panel>
    </div>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p17')} en="Quick Check · Last Target ID" kh="Input [11 12 13 14] → Target ចុងក្រោយ?" color={T.gold} />
  <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 34}}>[11 12 13 14] → [12 13 14 ?]</span>} promptH={70} options={['14', '15', '16']} correct={1}
    showAt={at('p18')} thinkId="h05" selectId="h06" revealAt={at('h07')} mono why="Target រំកិលមួយទីតាំង ដូច្នេះ Token បន្ទាប់ពី 14 គឺ 15។" />
  <ThinkRing f={f} id="h05" x={180} y={1010} />
</>;

const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h08')} en="Recap · Sliding Window" kh="សង្ខេប §2.6" color={T.a1} />
  <Checklist f={f} start={at('h08')} gap={24} top={420} rows={[
    {en: 'Target = Input shifted by one', kh: '[11 12 13 14] → [12 13 14 15]', c: T.a1},
    {en: 'Context Length = window width', kh: 'ឧទាហរណ៍៖ 4 Tokens', c: T.a2},
    {en: 'Stride = step size', kh: 'Stride 2 ត្រួត 2 IDs · Stride 4 មិនត្រួត', c: T.a3},
    {en: 'Data Loader → Batches', kh: '2 គូ × 4 → Tensor shape (2, 4)', c: T.a2},
    {en: 'Shuffle · Drop Last', kh: 'ប្ដូរលំដាប់ · រំលង Batch មិនពេញ', c: T.a1}]} />
</>;

export const Lesson26SlidingWindowComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 2.6 · SLIDING WINDOW · COMPARISON EDITION"
    scenes={{title: TitleScene, pairs: PairsScene, stride: StrideScene, batch: BatchScene, options: OptionsScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#4a1a36', pairs: '#4a1a36', stride: '#4a3c10', batch: '#123e46', options: '#123e46', quiz: '#4a3c18', recap: '#4a1a36'}} />;
