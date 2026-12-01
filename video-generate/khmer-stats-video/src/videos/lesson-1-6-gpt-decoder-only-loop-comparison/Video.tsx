import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 1.6 — A Closer Look at GPT (Comparison Edition). Identity: "Feedback Loop" — charcoal plum, neon orange + teal, scrolling grid. */
export const compositionId = 'Lesson16GPTDecoderOnlyLoopComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-1-6-gpt-decoder-only-loop-comparison';
const T: Theme = {bg0: '#0e0a14', bg1: '#2a1838', ink: '#fbf6ff', dim: 'rgba(240,228,255,0.62)', a1: '#ff8a3d', a2: '#2ee6c6', a3: '#c79bff',
  gold: '#ffd166', coral: '#ff5d73', panel: 'rgba(24,14,34,0.9)', line: 'rgba(255,138,61,0.35)', motif: 'grid'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

const Tok: React.FC<{t: string; c?: string; hot?: boolean; s?: number}> = ({t, c = T.ink, hot, s = 1}) =>
  <span style={{display: 'inline-block', fontFamily: FONT, fontSize: 36, fontWeight: 700, padding: '8px 16px', margin: 5, borderRadius: 12, border: `3px solid ${hot ? c : '#ffffff30'}`,
    color: hot ? c : T.ink, background: hot ? `${c}22` : '#ffffff0a', transform: `scale(${s})`}}>{t}</span>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p02 = at('p02');
  return <>
    <Title f={f} lesson="Lesson 1.6" title="A Closer Look at GPT" sub="Build a Large Language Model (From Scratch) · §1.6 · pp. 12–14" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 660, display: 'flex', justifyContent: 'center', gap: 20}}>
      {[['G', 'enerative'], ['P', 'retrained'], ['T', 'ransformer']].map(([a, b], i) => {
        const st = p02 + 10 + i * 22;
        return <div key={a} style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, color: [T.a1, T.a2, T.a3][i], opacity: f >= st ? 1 : .2}}>
          {a}<span style={{fontSize: 34, color: T.ink, opacity: ease(ramp(f, st, st + 16))}}>{b}</span></div>;
      })}
    </div>
  </>;
};

const HistoryScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p03'), p04 = at('p04'), p05 = at('p05');
  const pts = [[2018, 'GPT', 'ការស្រាវជ្រាវដំបូង', s], [2020, 'GPT-3', 'ពង្រីកវិធីសាស្ត្រ', p04], ['2022', 'ChatGPT', 'GPT-3.5 + Fine-Tuning + មតិមនុស្ស', p05]] as const;
  const line = ease(ramp(f, s, p05 + 40));
  return <>
    <Heading f={f} start={s} en="From GPT to ChatGPT" kh="ប្រវត្តិខ្លី" color={T.a1} />
    <div style={{position: 'absolute', left: 120, top: 450, width: 8, height: 460, background: '#ffffff20', borderRadius: 4}}><div style={{height: `${line * 100}%`, background: T.a1, borderRadius: 4}} /></div>
    {pts.map(([y, n, k, st], i) => f >= st ? <div key={n} style={{position: 'absolute', left: 100, top: 440 + i * 160, display: 'flex', alignItems: 'center', gap: 30, transform: `translateX(${(1 - pop(f, st)) * 400}px)`}}>
      <div style={{width: 48, height: 48, borderRadius: '50%', background: T.a1}} />
      <Panel style={{padding: '14px 22px', width: 680}}><span style={{fontFamily: FONT, fontSize: 30, color: T.gold, fontWeight: 800}}>{y}</span>
        <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, marginLeft: 18}}>{n}</span><div style={{fontFamily: KH, fontSize: 26, color: T.dim}}>{k}</div></Panel></div> : null)}
    <div style={{position: 'absolute', left: 64, right: 64, top: 930, fontFamily: KH, fontSize: 22, color: T.dim, opacity: ramp(f, p05, p05 + 12)}}>ឆ្នាំ ChatGPT (2022) ជាបរិបទប្រវត្តិ · ប្រភព OpenAI</div>
  </>;
};

const SelfSupScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p06'), p07 = at('p07'), p08 = at('p08'), p09 = at('p09');
  return <>
    <Heading f={f} start={s} en="Next-Token Prediction" kh="ចម្លើយគោលដៅ មានក្នុងអត្ថបទស្រាប់" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 450}}>
      <Panel glow={T.a2} style={{minHeight: 380}}>
        <div style={{display: 'flex', alignItems: 'center', flexWrap: 'wrap'}}>
          {f >= p07 && <><Tok t="We" /><Tok t="drink" /></>}
          {f >= p07 && <span style={{fontSize: 40, color: T.dim, margin: '0 12px'}}>→</span>}
          {f >= p08 && <Tok t="water" c={T.a2} hot s={1 + .12 * Math.sin(Math.PI * ramp(f, p08 + 20, p08 + 36))} />}
        </div>
        <div style={{display: 'flex', gap: 24, marginTop: 18, fontFamily: KH, fontSize: 26}}>
          {f >= p07 && <Tag c={T.ink}>Input · អត្ថបទបញ្ចូល</Tag>}{f >= p08 && <Tag c={T.a2}>Target · គោលដៅ</Tag>}</div>
        {f >= p09 && <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: T.a2, marginTop: 30, transform: `scale(${pop(f, p09)})`, transformOrigin: 'left'}}>Self-Supervised Learning</div>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h01')}>មិនត្រូវការ Label ពីមនុស្ស៖ ពាក្យបន្ទាប់ក្នុងអត្ថបទដើម ក្លាយជា Label ដោយខ្លួនឯង។ ដូច្នេះអាចប្រើអត្ថបទច្រើនណាស់។</ReadCard>
  </>;
};

const DecoderScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p10'), p11 = at('p11'), p12 = at('p12');
  const only = ease(ramp(f, p11, p11 + 24));
  return <>
    <Heading f={f} start={s} en="Decoder-Only Architecture" kh="GPT មិនប្រើ Encoder ទេ" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 440, height: 500}}>
      <div style={{position: 'absolute', left: 60, top: 20, width: 300, height: 330, borderRadius: 24, border: `4px solid ${T.a2}`, opacity: 1 - only, transform: `translateX(${-only * 200}px)`,
        display: 'grid', placeItems: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: T.a2}}>Encoder</div>
      <div style={{position: 'absolute', left: 540 - 270 * only, top: 20, width: 300 + 100 * only, height: 330, borderRadius: 24, border: `4px solid ${T.a3}`, background: `${T.a3}1a`,
        display: 'grid', placeItems: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 800, color: T.a3}}>Decoder</div>
      {f >= p12 && <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6}}>
        {['We', 'drink', 'water'].map((w, i) => <Tok key={w} t={w} hot={f >= p12 + 20 + i * 12} c={T.a3} />)}<span style={{fontSize: 40, color: T.a1}}>→ ?</span></div>}
      {f >= p12 && <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: KH, fontSize: 26, color: T.dim}}>មើលតែ Token ខាងឆ្វេង</div>}
    </div>
  </>;
};

const LoopScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p13'), p14 = at('p14'), p15 = at('p15'), p16 = at('p16');
  const seqs = [['We', 'drink'], ['We', 'drink', 'water'], ['We', 'drink', 'water', 'daily']];
  const seq = seqs[f < p14 + 40 ? 0 : f < p15 + 90 ? 1 : 2];
  const ang = (f % 90) / 90 * Math.PI * 2;
  return <>
    <Heading f={f} start={s} en="Autoregressive Generation" kh="បន្ថែម Token → ប្រើលំដាប់វែងជាងមុនជាអត្ថបទបញ្ចូល" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel style={{minHeight: 500, position: 'relative'}}>
        <div style={{display: 'flex', flexWrap: 'wrap'}}>{seq.map((w, i) => <Tok key={i} t={w} hot={i === seq.length - 1 && seq.length > 2} c={T.a1} />)}</div>
        <svg width="890" height="280" viewBox="0 0 890 280" style={{marginTop: 10}}>
          <rect x="300" y="60" width="290" height="140" rx="22" fill={`${T.a3}22`} stroke={T.a3} strokeWidth="4" />
          <text x="445" y="140" textAnchor="middle" fontSize="34" fontWeight="800" fill={T.a3} fontFamily="InterLocal">GPT</text>
          <path d="M590 130 C 760 130 760 250 445 250 C 130 250 130 130 300 130" fill="none" stroke={T.a1} strokeWidth="6" strokeDasharray="16 12" strokeDashoffset={-f * 3} />
          <circle cx={445 + 300 * Math.cos(ang)} cy={160 + 90 * Math.sin(ang)} r="12" fill={T.a1} />
          <text x="700" y="110" fontSize="24" fill={T.a1} fontFamily="NotoKhmerLocal">Token ថ្មី</text>
          <text x="80" y="110" fontSize="24" fill={T.a1} fontFamily="NotoKhmerLocal">បញ្ចូលវិញ</text>
        </svg>
        {f >= p16 && <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: T.a1, transform: `scale(${pop(f, p16)})`, transformOrigin: 'left'}}>Autoregressive</div>}
      </Panel>
    </div>
  </>;
};

const ScaleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p17'), p18 = at('p18'), p19 = at('p19'), p20 = at('p20');
  const grow = ease(ramp(f, p18, p18 + 120));
  const n = Math.round(175 * ease(ramp(f, p18 + 60, p18 + 160)));
  const Stack: React.FC<{count: number; c: string; x: number; label: string; scaleH?: number}> = ({count, c, x, label, scaleH = 3.3}) => <div style={{position: 'absolute', left: x, bottom: 40, width: 120, textAlign: 'center'}}>
    <div style={{display: 'flex', flexDirection: 'column-reverse', gap: 1}}>{Array.from({length: count}).map((_, i) => <div key={i} style={{height: scaleH, background: c, opacity: .5 + .5 * (i % 2)}} />)}</div>
    <div style={{fontFamily: FONT, fontSize: 22, color: c, marginTop: 8}}>{label}</div></div>;
  return <>
    <Heading f={f} start={s} en="Layers vs Parameters" kh="Transformer ដើម vs GPT-3 ធំបំផុត" color={T.gold} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, height: 520}}>
      <Panel style={{height: '100%', boxSizing: 'border-box', position: 'relative', opacity: f >= p19 ? .35 : 1}}>
        <Stack count={6} c={T.a2} x={40} label="Encoder 6" /><Stack count={6} c={T.a3} x={180} label="Decoder 6" />
        {f >= p18 && <Stack count={Math.max(1, Math.round(96 * grow))} c={T.a1} x={380} label={`GPT-3 ${Math.round(96 * grow)}`} />}
        {f >= p18 && <div style={{position: 'absolute', right: 30, top: 60, textAlign: 'right'}}>
          <div style={{fontFamily: FONT, fontSize: 70, fontWeight: 800, color: T.a1}}>{n}B</div><div style={{fontFamily: KH, fontSize: 26}}>Parameters (175 billion)</div></div>}
      </Panel>
      {f >= p19 && <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'grid', gap: 20}}>
        <Panel glow={T.a2} style={{transform: `scale(${pop(f, p19)})`}}><b style={{fontFamily: FONT, fontSize: 32, color: T.a2}}>Layers</b><div style={{fontFamily: KH, fontSize: 28}}>ចំនួនស្រទាប់នៃស្ថាបត្យកម្ម</div></Panel>
        {f >= p20 && <Panel glow={T.a1} style={{transform: `scale(${pop(f, p20)})`}}><b style={{fontFamily: FONT, fontSize: 32, color: T.a1}}>Parameters</b><div style={{fontFamily: KH, fontSize: 28}}>តម្លៃដែលអាចកែសម្រួល (learned values)</div></Panel>}
      </div>}
    </div>
    <ReadCard f={f} start={at('h02')} end={p19}>គណនា៖ 96 ÷ 6 = 16 — GPT-3 ធំបំផុត មានស្រទាប់ច្រើនជាង Decoder ដើម 16 ដង។ (Layers ≠ Parameters)</ReadCard>
  </>;
};

const EmergeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p21'), p22 = at('p22'), p23 = at('p23');
  const tasks = ['Spelling correction', 'Text classification', 'Translation'];
  return <>
    <Heading f={f} start={s} en="Emergent Behavior" kh="ការងារដែលមិនបានបង្វឹកដោយផ្ទាល់" color={T.a2} />
    <div style={{position: 'absolute', left: 540 - 70, top: 600, width: 140, height: 140, borderRadius: 30, border: `4px solid ${T.a3}`, display: 'grid', placeItems: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: T.a3}}>GPT</div>
    {tasks.map((t, i) => { const ang = -Math.PI / 2 + i * 2 * Math.PI / 3 + f / 160; const r = 240 * ease(ramp(f, s + 20 + i * 20, s + 50 + i * 20));
      const hot = f >= p22 && i === 2;
      return <div key={t} style={{position: 'absolute', left: 540 + Math.cos(ang) * r * 1.4 - 150, top: 670 + Math.sin(ang) * r * .8 - 26, width: 300, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800,
        padding: '10px 6px', borderRadius: 16, border: `3px solid ${hot ? T.gold : T.a2}`, color: hot ? T.gold : T.a2, background: T.panel, opacity: r > 4 ? 1 : 0}}>{t}{hot ? ' ★' : ''}</div>; })}
    {f >= p23 && <div style={{position: 'absolute', left: 64, right: 64, top: 930, textAlign: 'center', fontFamily: KH, fontSize: 28, color: T.dim}}>Pretraining = ទាយ Token បន្ទាប់ប៉ុណ្ណោះ</div>}
    <ReadCard f={f} start={at('h03')}>Emergent Behavior៖ សមត្ថភាពធ្វើការងារដែលគំរូមិនបានបង្វឹកជាពិសេស (ឧ. បកប្រែ) កើតឡើងពីការហាត់ទាយ Token បន្ទាប់លើទិន្នន័យច្រើន។</ReadCard>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p24')} en="Quick Check · What Goes Back In?" kh="បន្ទាប់ពីបង្កើត «water» តើ GPT ប្រើអ្វីទាយបន្ត?" color={T.gold} />
  <Quiz f={f} prompt={<span style={{fontFamily: FONT}}>Next input after “water”?</span>} promptH={70} options={['“water” only', '“We drink water”', '“We drink”']} correct={1} showAt={at('p24') + 60} thinkId="h04" selectId="h05" revealAt={at('h06')} mono
    why="លំដាប់ទាំងមូលដែលវែងជាងមុន (Autoregressive)។" />
  <ThinkRing f={f} id="h04" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h07')} en="Recap · GPT in Four Ideas" kh="សង្ខេប §1.6" color={T.a2} />
  <Checklist f={f} start={at('h07')} top={420} rows={[
    {en: 'Self-Supervised next-token prediction', kh: '«We drink» → «water»', c: T.a2}, {en: 'Decoder-Only', kh: 'មើល Token ខាងឆ្វេង', c: T.a3},
    {en: 'Autoregressive loop', kh: 'Token ថ្មី → បញ្ចូលវិញ', c: T.a1}, {en: '96 layers · 175B Parameters', kh: 'GPT-3 ធំបំផុត · Emergent Behavior', c: T.gold}]} />
</>;

export const Lesson16GPTDecoderOnlyLoopComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 1.6 · A CLOSER LOOK AT GPT · COMPARISON EDITION"
    scenes={{title: TitleScene, history: HistoryScene, selfsup: SelfSupScene, decoder: DecoderScene, loop: LoopScene, scale: ScaleScene, emerge: EmergeScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#3a1d4a', history: '#4a2a14', selfsup: '#123f3a', decoder: '#2f1d55', loop: '#4a2a14', scale: '#4a3a14', emerge: '#123f3a', quiz: '#4a4214', recap: '#123f3a'}} />;
