import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 2.7 — Embedding Layer Lookup (Comparison Edition). Identity: "Card Catalog Drawers" — walnut brown, brass labels, mint vectors, ring motif. */
export const compositionId = 'Lesson27EmbeddingLayerLookupComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-2-7-embedding-layer-lookup-comparison';
const T: Theme = {bg0: '#130d08', bg1: '#33231a', ink: '#fff7ee', dim: 'rgba(250,236,220,0.62)', a1: '#e8b04a', a2: '#5ee6b5', a3: '#ff8f6b',
  gold: '#ffd166', coral: '#ff8f6b', panel: 'rgba(30,21,15,0.93)', line: 'rgba(232,176,74,0.35)', motif: 'rings'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// Author's ch02.ipynb: torch.manual_seed(123); nn.Embedding(6, 3).weight
const W = [[0.3374, -0.1778, -0.1690], [0.9178, 1.5810, 1.3010], [1.2753, -0.2010, -0.1606], [-0.4015, 0.9666, -1.1481], [-1.1589, 0.3255, -0.6315], [-2.8400, -0.7849, -1.4096]];
const fmt = (v: number) => (v < 0 ? '−' : ' ') + Math.abs(v).toFixed(4);

const Matrix: React.FC<{f: number; buildAt: number; colsAt?: number; lit?: number[]; litC?: string; dimOthers?: boolean; values?: boolean; scale?: number}> =
  ({f, buildAt, colsAt, lit = [], litC = T.a2, dimOthers, values = true, scale = 1}) =>
    <div style={{transform: `scale(${scale})`, transformOrigin: 'top left'}}>
      <div style={{display: 'flex', gap: 8, marginLeft: 130, marginBottom: 6}}>
        {[0, 1, 2].map((c) => <div key={c} style={{width: 170, textAlign: 'center', fontFamily: FONT, fontSize: 20, color: T.dim, opacity: colsAt === undefined ? 1 : ramp(f, colsAt + c * 6, colsAt + c * 6 + 10)}}>dim {c}</div>)}
      </div>
      {W.map((row, r) => { const st = buildAt + r * 8; const on = lit.includes(r);
        return <div key={r} style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, opacity: ramp(f, st, st + 10) * (dimOthers && !on ? .35 : 1),
          transform: `translateX(${on ? 18 : 0}px)`}}>
          <div style={{width: 122, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: on ? litC : T.a1}}>row {r}</div>
          {row.map((v, c) => <div key={c} style={{width: 170, height: 52, borderRadius: 10, background: on ? `${litC}33` : '#4a3424', border: `2px solid ${on ? litC : '#e8b04a44'}`,
            fontFamily: MONO, fontSize: 25, fontWeight: 700, color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: colsAt === undefined ? 1 : ramp(f, colsAt + c * 6, colsAt + c * 6 + 10)}}>{values ? fmt(v) : ''}</div>)}
        </div>; })}
    </div>;

const IdChip: React.FC<{id: number; c?: string; s?: number}> = ({id, c = T.a1, s = 1}) =>
  <div style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 92, height: 92, borderRadius: 20, background: c, color: '#1a120c', fontFamily: MONO, fontWeight: 800,
    fontSize: 46, margin: 8, transform: `scale(${s})`, boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>{id}</div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p01 = at('p01'), p03 = at('p03');
  return <>
    <Title f={f} lesson="Lesson 2.7" title="Creating Token Embeddings" sub="Build a Large Language Model (From Scratch) · §2.7 · pp. 41–42" />
    {f >= p01 + 40 && <div style={{position: 'absolute', left: 64, right: 64, top: 720, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}>
      <div style={{transform: `translateY(${(1 - pop(f, p01 + 40)) * -160}px)`}}><IdChip id={3} /></div>
      {f >= p03 && <><span style={{fontFamily: FONT, fontSize: 40, color: T.a1, opacity: ramp(f, p03, p03 + 10)}}>→</span>
        <div style={{padding: '14px 22px', borderRadius: 16, border: `3px solid ${T.a2}`, fontFamily: KH, fontSize: 28, color: T.a2, transform: `scale(${pop(f, p03 + 6)})`}}>ជួរដេកក្នុង Weight Matrix</div></>}
    </div>}
  </>;
};

const MatrixScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p04'), p05 = at('p05'), p06 = at('p06'), p07 = at('p07'), h01 = at('h01');
  return <>
    <Heading f={f} start={s} en="Weight Matrix · 6 × 3" kh="Vocabulary 6 Tokens · Embedding Dimension 3" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a1} style={{minHeight: 480}}>
        <div style={{display: 'flex', gap: 14, marginBottom: 14}}>
          <Tag c={T.a1} style={{opacity: ramp(f, s, s + 10)}}>vocab_size = 6</Tag>
          {f >= p05 && <Tag c={T.a2} style={{transform: `scale(${pop(f, p05)})`}}>output_dim = 3</Tag>}
          {f >= p06 && <Tag c={T.a3} style={{transform: `scale(${pop(f, p06)})`}}>shape (6, 3)</Tag>}
        </div>
        <Matrix f={f} buildAt={s + 10} colsAt={p05 + 10} values={f >= h01} lit={f >= p07 && f < h01 ? [Math.floor((f - p07) / 20) % 6] : []} />
      </Panel>
    </div>
    <ReadCard f={f} start={h01 + 10} top={1010}>តម្លៃពិតពី notebook របស់អ្នកនិពន្ធ៖ torch.manual_seed(123) · nn.Embedding(6, 3)។</ReadCard>
  </>;
};

const LookupScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p08'), h02 = at('h02'), p09 = at('p09'), h04 = at('h04');
  const quiz = f >= h02 && f < p09;
  return <>
    <Heading f={f} start={s} en="Lookup · Token ID 3" kh="Row Index ចាប់ពី 0" color={T.a2} />
    {quiz ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 34}}>Token ID 3 → which row?</span>} promptH={70}
      options={['3rd row (row 2)', '4th row (row 3)', 'Row whose value is 3']} correct={1} showAt={h02} thinkId="h02" selectId="h03" revealAt={p09} mono label="ជ្រើសជួរដេក · Pick the row" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
        <Panel glow={T.a2} style={{minHeight: 480}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10}}>
            <IdChip id={3} s={.8} /><span style={{fontFamily: KH, fontSize: 26, color: T.dim}}>{f >= p09 ? 'Index 3 = ជួរដេកទីបួន' : 'រាប់៖ 0 · 1 · 2 · 3'}</span>
          </div>
          <Matrix f={f} buildAt={-200} lit={f >= p09 + 20 ? [3] : f < p09 ? [Math.min(3, Math.floor(Math.max(0, f - s - 10) / 14))] : []} dimOthers={f >= p09 + 20} />
          {f >= h04 && <div style={{marginTop: 8, fontFamily: MONO, fontSize: 28, color: T.a2, transform: `scale(${pop(f, h04)})`, transformOrigin: 'left'}}>→ [−0.4015, 0.9666, −1.1481]</div>}
        </Panel>
      </div>}
    <ReadCard f={f} start={h04 + 20} top={1045}>embedding_layer(torch.tensor([3])) ផ្ដល់ Vector ដូចជួរដេក Index 3 ទាំងស្រុង។</ReadCard>
  </>;
};

const IDS = [2, 3, 5, 1];
const BatchScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p10'), p11 = at('p11'), p12 = at('p12'), h05 = at('h05');
  return <>
    <Heading f={f} start={s} en="Lookup a Sequence · [2, 3, 5, 1]" kh="មួយ Vector ក្នុងមួយ ID · លំដាប់ដដែល" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a3} style={{minHeight: 480}}>
        <div style={{display: 'flex', justifyContent: 'center'}}>{IDS.map((id, i) => <div key={i} style={{opacity: ramp(f, s + 10 + i * 8, s + 20 + i * 8)}}><IdChip id={id} s={.8} c={i === Math.floor((f - p11) / 24) && f >= p11 && f < p11 + 96 ? T.a2 : T.a1} /></div>)}</div>
        <div style={{marginTop: 14}}>
          {IDS.map((id, i) => { const st = p11 + i * 24 + 10; const on = f >= st;
            return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, opacity: on ? 1 : 0, transform: `translateX(${on ? (1 - pop(f, st)) * 400 : 0}px)`}}>
              <span style={{fontFamily: MONO, fontSize: 24, color: T.a1, width: 200}}>ID {id} → row {id}</span>
              {W[id].map((v, c) => <div key={c} style={{width: 160, height: 50, borderRadius: 10, background: `${T.a2}26`, border: `2px solid ${T.a2}88`, fontFamily: MONO, fontSize: 24, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{fmt(v)}</div>)}
            </div>; })}
        </div>
        {f >= p12 && <div style={{display: 'inline-block', marginTop: 10, padding: '10px 20px', borderRadius: 999, background: T.a3, color: '#1a120c', fontFamily: MONO, fontSize: 30, fontWeight: 800,
          transform: `scale(${pop(f, p12)})`}}>output shape (4, 3)</div>}
      </Panel>
    </div>
    <ReadCard f={f} start={h05} top={1045}>លទ្ធផលពិតពី notebook៖ ជួរដេក 2 · 3 · 5 · 1 ក្នុងលំដាប់ Input។</ReadCard>
  </>;
};

const TrainScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p13'), p14 = at('p14'), h06 = at('h06');
  const tr = ease(ramp(f, s + 60, s + 160));
  const noise = (r: number, c: number) => Math.sin(r * 7.1 + c * 3.3 + Math.floor(f / 6)) * (1 - tr);
  return <>
    <Heading f={f} start={s} en="Learned Weights · Same Vector" kh="Weights ត្រូវបានកែពេល Training" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a2} style={{minHeight: 480}}>
        {f < p14 ? <>
          <div style={{display: 'flex', gap: 14, marginBottom: 14}}><Tag c={T.a3}>random init</Tag><span style={{fontFamily: FONT, fontSize: 30, color: T.dim}}>→</span><Tag c={T.a2} style={{opacity: tr}}>updated by training</Tag></div>
          {W.map((row, r) => <div key={r} style={{display: 'flex', gap: 8, marginBottom: 8, marginLeft: 130}}>{row.map((v, c) => { const x = Math.max(-1, Math.min(1, (v / 3) + noise(r, c) * .6));
            return <div key={c} style={{width: 170, height: 46, borderRadius: 10, background: x >= 0 ? `rgba(94,230,181,${.15 + Math.abs(x) * .7})` : `rgba(255,143,107,${.15 + Math.abs(x) * .7})`}} />; })}</div>)}
        </> : <>
          <div style={{display: 'flex', justifyContent: 'center', gap: 6}}>{[3, 1, 3].map((id, i) => <IdChip key={i} id={id} s={.8} c={id === 3 ? T.a2 : T.a1} />)}</div>
          {[3, 1, 3].map((id, i) => { const st = p14 + 20 + i * 20; return <div key={i} style={{display: 'flex', justifyContent: 'center', gap: 8, marginTop: 10, opacity: ramp(f, st, st + 10)}}>
            {W[id].map((v, c) => <div key={c} style={{width: 170, height: 50, borderRadius: 10, background: id === 3 ? `${T.a2}33` : '#4a3424', border: `2px solid ${id === 3 ? T.a2 : '#e8b04a44'}`, fontFamily: MONO, fontSize: 24,
              fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{fmt(v)}</div>)}</div>; })}
          {f >= p14 + 90 && <div style={{textAlign: 'center', marginTop: 14, fontFamily: KH, fontSize: 26, color: T.a2, opacity: ramp(f, p14 + 90, p14 + 104)}}>ID 3 ពីរដង → Vector ដូចគ្នា (មិនទាន់គិតទីតាំង)</div>}
        </>}
      </Panel>
    </div>
    <ReadCard f={f} start={h06} top={1010}>Embedding Layer = វិធីលឿនជាងនៃ one-hot encoding × Weight Matrix (Linear Layer) — លទ្ធផលដូចគ្នា។</ReadCard>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p15')} en="Quick Check · Token ID 5" kh="Token ID 5 → ជួរដេកទីប៉ុន្មាន?" color={T.gold} />
  <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 34}}>Token ID 5 → row ?</span>} promptH={70} options={['5th row', '6th row (index 5)', 'Last column']} correct={1}
    showAt={at('p16')} thinkId="h07" selectId="h08" revealAt={at('h09')} mono why="Index ចាប់ពី 0 → ID 5 = ជួរដេកទីប្រាំមួយ = [−2.8400, −0.7849, −1.4096]។" />
  <ThinkRing f={f} id="h07" x={180} y={1010} />
</>;

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const p17 = at('p17');
  return <>
    <Heading f={f} start={at('h10')} en="Recap · Token Embeddings" kh="សង្ខេប §2.7" color={T.a1} />
    <Checklist f={f} start={at('h10')} gap={24} top={420} rows={[
      {en: 'Weight Matrix (vocab × dim)', kh: '6 × 3 ក្នុងឧទាហរណ៍', c: T.a1},
      {en: 'Token ID = row index (from 0)', kh: 'ID 3 → ជួរដេកទីបួន', c: T.a2},
      {en: '[2, 3, 5, 1] → shape (4, 3)', kh: 'លំដាប់ Input ដដែល', c: T.a3},
      {en: 'Random init, learned in training', kh: 'Weight ដដែល → ID ដដែល → Vector ដដែល', c: T.a2}]} />
    {f >= p17 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, p17)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a3}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a3}}>Next · §2.8 Encoding Word Positions</span></div>}
  </>;
};

export const Lesson27EmbeddingLayerLookupComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 2.7 · TOKEN EMBEDDINGS · COMPARISON EDITION"
    scenes={{title: TitleScene, matrix: MatrixScene, lookup: LookupScene, batch: BatchScene, train: TrainScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#4a3418', matrix: '#4a3418', lookup: '#164a3a', batch: '#4a2a1c', train: '#164a3a', quiz: '#4a3c18', recap: '#4a3418'}} />;
