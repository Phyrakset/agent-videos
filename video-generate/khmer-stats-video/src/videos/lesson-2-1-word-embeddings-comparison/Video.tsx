import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 2.1 — Words Become Vectors (Comparison Edition). Identity: "Star Map" — deep teal-black space, gold constellations, star dots. */
export const compositionId = 'Lesson21WordEmbeddingsComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-2-1-word-embeddings-comparison';
const T: Theme = {bg0: '#03100f', bg1: '#0b2a2a', ink: '#f1fffd', dim: 'rgba(214,245,240,0.62)', a1: '#ffd166', a2: '#4cc9f0', a3: '#f78fb3',
  gold: '#ffd166', coral: '#ff7b6b', panel: 'rgba(6,24,24,0.9)', line: 'rgba(255,209,102,0.35)', motif: 'dots'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

// Illustrative 2D coordinates (not real Word2Vec output).
const STARS: [string, number, number, string][] = [['sparrow', 180, 150, 'bird'], ['eagle', 250, 210, 'bird'], ['duck', 150, 250, 'bird'],
  ['Paris', 640, 330, 'city'], ['Berlin', 720, 260, 'city'], ['London', 690, 380, 'city'], ['long', 420, 90, 'adj'], ['longer', 480, 60, 'adj']];
const CC: Record<string, string> = {bird: '#ffd166', city: '#4cc9f0', adj: '#f78fb3'};

const TitleScene: React.FC<{f: number}> = ({f}) => <>
  <Title f={f} lesson="Lesson 2.1" title="Words Become Vectors" sub="Build a Large Language Model (From Scratch) · §2.1 · pp. 18–20" chips={['Embedding', 'Vector', 'Dimensions']} chipsAt={at('p01') + 60} />
  <ReadCard f={f} start={at('h01')}>អត្ថបទជាទិន្នន័យប្រភេទ categorical ដូច្នេះ Neural Network មិនអាចគណនាជាមួយវាដោយផ្ទាល់ — ត្រូវបម្លែងជាលេខជាមុនសិន។</ReadCard>
</>;

const VectorScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p02'), p03 = at('p03');
  const vec = [0.21, -1.30, 0.88, 0.05, -0.47];
  const t = ease(ramp(f, s + 20, s + 50));
  return <>
    <Heading f={f} start={s} en="Embedding = Word → Vector" kh="Vector គឺជាបញ្ជីលេខ" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 460}}>
      <Panel style={{minHeight: 400, textAlign: 'center'}}>
        <div style={{fontFamily: FONT, fontSize: 60, fontWeight: 800, color: T.a1, transform: `scale(${1.4 - .4 * t})`}}>“eagle”</div>
        <div style={{fontSize: 44, color: T.dim, margin: '10px 0'}}>↓</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 10, fontFamily: 'monospace', fontSize: 36}}>
          [{vec.map((v, i) => <span key={i} style={{color: T.a2, opacity: ramp(f, s + 40 + i * 8, s + 50 + i * 8)}}>{v.toFixed(2)}{i < vec.length - 1 ? ',' : ''}</span>)}]</div>
        <div style={{fontFamily: KH, fontSize: 22, color: T.dim, marginTop: 10}}>លេខឧទាហរណ៍ (មិនមែនលេខពិត)</div>
        {f >= p03 && <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: T.a1, marginTop: 24, transform: `scale(${pop(f, p03)})`}}>Embedding</div>}
      </Panel>
    </div>
  </>;
};

const ModalScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p04'), p06 = at('p06'), p07 = at('p07');
  const items = ['Text', 'Image', 'Audio', 'Sentence', 'Document'];
  return <>
    <Heading f={f} start={s} en="Embeddings for Many Data Types" kh="ទិន្នន័យខុសគ្នា → គំរូ Embedding ខុសគ្នា" color={T.a2} />
    {f < p06 ? <>
      <div style={{position: 'absolute', left: 540 - 80, top: 640, width: 160, height: 100, borderRadius: 20, border: `4px solid ${T.a2}`, display: 'grid', placeItems: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: T.a2}}>Vectors</div>
      {items.map((it, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5 + f / 200; const r = 250 * ease(ramp(f, s + 10 + i * 12, s + 40 + i * 12));
        return <div key={it} style={{position: 'absolute', left: 540 + Math.cos(a) * r * 1.3 - 90, top: 690 + Math.sin(a) * r * .85 - 24, width: 180, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800,
          padding: '8px 4px', borderRadius: 14, border: `2px solid ${T.a1}`, color: T.a1, background: T.panel, opacity: r > 4 ? 1 : 0}}>{it}</div>; })}
    </> : <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
      <Panel glow={T.a3} style={{minHeight: 420}}>
        <Tag c={T.a3}>Sentence Embedding → Retrieval</Tag>
        <div style={{display: 'flex', gap: 14, marginTop: 20}}>{['Doc A', 'Doc B ✓', 'Doc C'].map((d, i) => <div key={d} style={{flex: 1, background: i === 1 && f >= p06 + 60 ? '#fff3c4' : '#f4fffd', color: '#1a2a2a', borderRadius: 12, padding: 16,
          fontFamily: FONT, fontSize: 28, fontWeight: 800, transform: `translateY(${(1 - pop(f, p06 + i * 14)) * 300}px)`, boxShadow: i === 1 && f >= p06 + 60 ? `0 0 0 5px ${T.a1}` : 'none'}}>{d}</div>)}</div>
        <div style={{fontFamily: KH, fontSize: 26, color: T.dim, marginTop: 18}}>រកអត្ថបទពាក់ព័ន្ធ → រួចទើបបង្កើតចម្លើយ</div>
        {f >= p07 && <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: T.a3, marginTop: 20, transform: `scale(${pop(f, p07)})`, transformOrigin: 'left'}}>Retrieval-Augmented Generation (RAG)</div>}
      </Panel>
    </div>}
  </>;
};

const StarMap: React.FC<{f: number; reveal: number; highlight?: boolean}> = ({f, reveal, highlight}) => <svg width="890" height="430" viewBox="0 0 890 430">
  {STARS.map(([w, x, y, g], i) => { const o = ramp(f, reveal + i * 8, reveal + 20 + i * 8); const hot = highlight && (w === 'sparrow' || w === 'eagle');
    return <g key={w} opacity={o}><circle cx={x} cy={y} r={hot ? 14 : 9} fill={CC[g]} /><text x={x + 16} y={y + 8} fontSize="28" fill={hot ? T.a1 : T.ink} fontFamily="InterLocal" fontWeight={hot ? 800 : 600}>{w}</text></g>; })}
  {highlight && <line x1="180" y1="150" x2="250" y2="210" stroke={T.a1} strokeWidth="4" strokeDasharray="8 6" />}
</svg>;

const W2VScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p08'), p09 = at('p09'), p10 = at('p10');
  const words = ['the', 'eagle', 'flew', 'over', 'the', 'hill'];
  const pos = Math.min(4, Math.floor(ramp(f, s + 20, p09) * 5));
  return <>
    <Heading f={f} start={s} en="Word2Vec: Learn from Context" kh="ពាក្យក្នុងបរិបទស្រដៀងគ្នា នៅជិតគ្នា" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel style={{minHeight: 500}}>
        {f < p09 ? <div style={{display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 40}}>{words.map((w, i) => {
          const center = i === pos + 1, ctx = Math.abs(i - pos - 1) === 1;
          return <span key={i} style={{fontFamily: FONT, fontSize: 40, padding: '10px 14px', borderRadius: 12, border: `3px solid ${center ? T.a1 : ctx ? T.a2 : 'transparent'}`, color: center ? T.a1 : ctx ? T.a2 : T.dim}}>{w}</span>; })}
          <div style={{fontFamily: KH, fontSize: 26, color: T.dim, width: '100%', marginTop: 20}}>ទាយពាក្យគោលពីពាក្យជុំវិញ (ឬផ្ទុយមកវិញ)</div></div>
          : <><StarMap f={f} reveal={p09} highlight={f >= p10 + 30} /><div style={{fontFamily: KH, fontSize: 22, color: T.dim}}>ទីតាំងឧទាហរណ៍ (មិនមែនលទ្ធផល Word2Vec ពិត)</div></>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h02')}>ផែនទីនេះជាឧទាហរណ៍៖ សត្វស្លាប · ទីក្រុង · គុណនាម នីមួយៗនៅជាក្រុម ព្រោះប្រើក្នុងបរិបទស្រដៀងគ្នា។</ReadCard>
  </>;
};

const DimsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p11'), p13 = at('p13'), p14 = at('p14'), p15 = at('p15');
  const b1 = ease(ramp(f, p13 + 10, p13 + 50)) * 768, b2 = ease(ramp(f, p14 + 10, p14 + 90)) * 12288;
  return <>
    <Heading f={f} start={s} en="How Many Dimensions?" kh="2D សម្រាប់បង្ហាញ · គំរូពិតប្រើច្រើនជាងនេះ" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel style={{minHeight: 500}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 30}}><Tag c={T.a3}>2D</Tag><span style={{fontFamily: 'monospace', fontSize: 34}}>[x, y]</span><span style={{fontFamily: KH, fontSize: 24, color: T.dim}}>ងាយគូរលើអេក្រង់</span></div>
        {[['GPT-2 Small', b1, 768, T.a2, p13], ['GPT-3 175B', b2, 12288, T.a1, p14]].map(([n, v, max, c, st]) => f >= (st as number) ? <div key={n as string} style={{marginBottom: 26}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c as string}}>{n as string} · {Math.round(v as number).toLocaleString('en-US')} Dimensions</div>
          <div style={{height: 34, background: '#ffffff12', borderRadius: 10, marginTop: 8}}><div style={{width: `${(v as number) / 12288 * 100}%`, minWidth: 8, height: '100%', background: c as string, borderRadius: 10}} /></div></div> : null)}
        {f >= p15 && <div style={{fontFamily: KH, fontSize: 28, lineHeight: 1.6, marginTop: 10}}>Dimensions ច្រើន → ព័ត៌មានលម្អិតជាង <span style={{color: T.coral}}>· ការគណនាច្រើនជាង</span></div>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h03')} end={p15}>គណនា៖ 12,288 ÷ 768 = 16 — Vector នីមួយៗរបស់ GPT-3 ធំបំផុត វែងជាង GPT-2 Small 16 ដង។ (Dimensions ≠ Parameters)</ReadCard>
  </>;
};

const LearnedScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p16'), p17 = at('p17'), p18 = at('p18');
  const steps = ['Text', 'Tokens', 'Token IDs', 'Vectors'];
  return <>
    <Heading f={f} start={s} en="LLMs Learn Their Own Embeddings" kh="ពេលបង្វឹក · មិនមែនប្រើ Word2Vec ទេ" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a3} style={{minHeight: 480}}>
        <div style={{display: 'flex', gap: 10}}>{[0, 1, 2, 3, 4, 5].map(i => <div key={i} style={{flex: 1, height: 70, borderRadius: 12, background: `${T.a3}${['33', '55', '22', '66', '44', '33'][(i + Math.floor(f / 10)) % 6]}`}} />)}</div>
        <div style={{fontFamily: KH, fontSize: 26, color: T.dim, marginTop: 8}}>Input Embeddings កែសម្រួលពេលបង្វឹក</div>
        {f >= p17 && <div style={{fontFamily: KH, fontSize: 28, marginTop: 24, color: T.a2}}>ស្រទាប់ខាងក្រោយ → តំណាងតាមបរិបទ (contextual)</div>}
        {f >= p18 && <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 30, flexWrap: 'wrap'}}>{steps.map((st, i) => <React.Fragment key={st}>{i > 0 && <span style={{color: T.dim, fontSize: 32}}>→</span>}
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, padding: '8px 14px', borderRadius: 12, border: `2px solid ${T.a1}`, color: T.a1, transform: `scale(${f >= p18 + i * 20 ? pop(f, p18 + i * 20) : 0})`}}>{st}</span></React.Fragment>)}</div>}
      </Panel>
    </div>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p19')} en="Quick Check · Which Two Words Are Close?" kh="ក្នុងផែនទីឧទាហរណ៍ ហើយហេតុអ្វី?" color={T.gold} />
  <Quiz f={f} prompt={<span style={{fontFamily: FONT}}>Closest pair?</span>} promptH={70} options={['sparrow · eagle', 'sparrow · Paris', 'eagle · Paris']} correct={0} showAt={at('p20') + 40} thinkId="h04" selectId="h05" revealAt={at('h06')} mono
    why="សត្វស្លាបទាំងពីរ ប្រើក្នុងបរិបទស្រដៀងគ្នា → Vector នៅជិតគ្នា។" />
  <ThinkRing f={f} id="h04" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h07')} en="Recap · Word Embeddings" kh="សង្ខេប §2.1" color={T.a1} />
  <Checklist f={f} start={at('h07')} top={420} rows={[
    {en: 'Embedding = Token → Vector', kh: 'បញ្ជីលេខដែលគំរូគណនាបាន', c: T.a1}, {en: 'Similar context → nearby', kh: 'Word2Vec · ផែនទីជាឧទាហរណ៍', c: T.a2},
    {en: '768 vs 12,288 Dimensions', kh: 'GPT-2 Small · GPT-3 175B (×16)', c: T.a3}, {en: 'LLMs learn their own embeddings', kh: 'Text → Tokens → Token IDs → Vectors', c: T.gold}]} />
</>;

export const Lesson21WordEmbeddingsComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 2.1 · WORD EMBEDDINGS · COMPARISON EDITION"
    scenes={{title: TitleScene, vector: VectorScene, modal: ModalScene, w2v: W2VScene, dims: DimsScene, learned: LearnedScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#0f3a3a', vector: '#3a3010', modal: '#0f2f4a', w2v: '#3a3010', dims: '#0f2f4a', learned: '#3a1530', quiz: '#3a3010', recap: '#0f3a3a'}} />;
