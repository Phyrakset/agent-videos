import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 3.1 — The Problem with Modeling Long Sequences (full-section lesson). Identity: "Telegraph Relay" — teal-black, brass relay cells, signal-red loss, wave motif. */
export const compositionId = 'Lesson31ModelingLongSequencesVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-3-1-modeling-long-sequences-voiced';
const T: Theme = {bg0: '#061214', bg1: '#0f2d33', ink: '#f2fbfc', dim: 'rgba(220,240,244,0.62)', a1: '#f2c14e', a2: '#5ad1e6', a3: '#ff5d5d',
  gold: '#ffd166', coral: '#ff5d5d', panel: 'rgba(8,26,30,0.94)', line: 'rgba(90,209,230,0.35)', motif: 'waves'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

const DE = ['Kannst', 'du', 'mir', 'helfen', 'diesen', 'Satz', 'zu', 'übersetzen'];
const WBW = ['Can', 'you', 'me', 'help', 'this', 'sentence', 'to', 'translate'];
const GOOD = ['Can', 'you', 'help', 'me', 'translate', 'this', 'sentence'];
const Tile: React.FC<{w: string; c: string; op?: number; dx?: number; dy?: number; strike?: boolean}> = ({w, c, op = 1, dx = 0, dy = 0, strike}) =>
  <span style={{display: 'inline-block', margin: 5, padding: '8px 14px', borderRadius: 10, border: `2px solid ${c}`, background: `${c}22`, color: T.ink, fontFamily: FONT, fontWeight: 800,
    fontSize: 27, opacity: op, transform: `translate(${dx}px, ${dy}px)`, textDecoration: strike ? 'line-through' : 'none', textDecorationColor: T.a3}}>{w}</span>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01'), l02 = at('l02');
  return <>
    <Title f={f} lesson="Lesson 3.1" title="The Problem with Modeling Long Sequences" sub="Build a Large Language Model (From Scratch) · §3.1 · pp. 52–53" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 760, textAlign: 'center'}}>
      {DE.map((w, i) => { const st = s + 60 + i * 6; return f >= st && <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - pop(f, st)) * -120}px)`}}><Tile w={w} c={T.a2} /></span>; })}
    </div>
    {f >= l02 && <div style={{position: 'absolute', left: 64, right: 64, top: 930, textAlign: 'center', transform: `scale(${pop(f, l02 + 8)})`}}>
      <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: T.a1, padding: '10px 24px', border: `3px solid ${T.a1}`, borderRadius: 14}}>Chapter 3 · Attention Mechanisms</span></div>}
  </>;
};

const TranslateScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l03'), l04 = at('l04'), l05 = at('l05'), l06 = at('l06');
  const quiz = f >= l04 && f < l05 + 50;
  const esc = ease(ramp(f, l06 + 20, l06 + 80));
  // target slots of the correct order relative to the word-by-word order
  return <>
    <Heading f={f} start={s} en="Word-by-Word Translation Fails" kh="German → English" color={T.a2} />
    {quiz ? <Quiz f={f} top={430} prompt={<span style={{fontFamily: FONT, fontSize: 28}}>Kannst du mir helfen diesen Satz zu übersetzen</span>} promptH={100}
      options={['Yes: word by word is correct', 'No: the word order breaks', 'Only for short words']} correct={1} showAt={l04 + 20} thinkId="h01" selectId="h02" revealAt={l05}
      why="ពាក្យម្ដងមួយៗ៖ Can you me help this sentence to translate ✗" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
        <Panel glow={T.a2} style={{minHeight: 480}}>
          <Tag c={T.a2}>German</Tag>
          <div style={{marginTop: 8}}>{DE.map((w, i) => <Tile key={i} w={w} c={T.a2} op={ramp(f, s + 10 + i * 5, s + 20 + i * 5)} />)}</div>
          {f >= l05 && <><div style={{marginTop: 18}}><Tag c={T.a3}>word by word ✗</Tag></div>
            <div style={{marginTop: 8}}>{WBW.map((w, i) => <Tile key={i} w={w} c={T.a3} strike={i === 2 || i === 3} op={f >= l06 ? .45 : 1} />)}</div></>}
          {f >= l06 && <><div style={{marginTop: 18}}><Tag c={T.a1}>correct order ✓</Tag></div>
            <div style={{marginTop: 8, position: 'relative'}}>{GOOD.map((w, i) => { const from = WBW.indexOf(w); const dy = (1 - esc) * -110; const dx = (1 - esc) * (from - i) * 70;
              return <Tile key={i} w={w} c={T.a1} dx={dx} dy={dy + Math.sin(Math.PI * esc) * -30} op={ramp(f, l06 + 10, l06 + 22)} />; })}</div></>}
        </Panel>
      </div>}
    <ThinkRing f={f} id="h01" x={180} y={1010} />
    {f >= l06 + 90 && <div style={{position: 'absolute', ...K.cardBox(f), top: 985, opacity: ramp(f, l06 + 90, l06 + 102)}}>
      <Panel glow={T.a1} style={{padding: '12px 20px', fontFamily: KH, fontSize: 26, lineHeight: 1.5}}>ត្រូវយល់បរិបទ · តម្រៀបពាក្យឡើងវិញ<br /><span style={{fontSize: 21, color: T.dim}}>Figure 3.3 · ពាក្យត្រឹមត្រូវ៖ re-check</span></Panel></div>}
  </>;
};

const Box: React.FC<{label: string; c: string; op: number; x: number; glow?: boolean}> = ({label, c, op, x, glow}) =>
  <div style={{position: 'absolute', left: x, top: 150, width: 330, height: 190, borderRadius: 26, border: `4px solid ${c}`, background: `${c}1f`, opacity: op,
    display: 'grid', placeItems: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: c, boxShadow: glow ? `0 0 40px ${c}66` : 'none'}}>{label}</div>;

const EncDecScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l07'), l08 = at('l08');
  const flow = ramp(f, l08 + 10, l08 + 120);
  return <>
    <Heading f={f} start={s} en="Encoder → Decoder" kh="អានទាំងមូលជាមុន · រួចបកប្រែ" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, height: 500}}>
      <Panel glow={T.a1} style={{height: 500, position: 'relative'}}>
        <div style={{position: 'absolute', left: 20, top: 30, fontFamily: FONT, fontSize: 24, color: T.a2, opacity: ramp(f, l08, l08 + 10)}}>Kannst du mir helfen …</div>
        <Box label="Encoder" c={T.a2} x={20} op={ramp(f, s + 10, s + 24)} glow={flow > 0 && flow < .5} />
        <Box label="Decoder" c={T.a1} x={540} op={ramp(f, s + 24, s + 38)} glow={flow >= .5} />
        <div style={{position: 'absolute', left: 360, top: 232, width: 170 * ramp(f, l08 + 20, l08 + 50), height: 8, background: T.gold, borderRadius: 4}} />
        {flow > 0 && <div style={{position: 'absolute', left: 20 + 760 * flow, top: 218, width: 36, height: 36, borderRadius: '50%', background: T.gold, boxShadow: `0 0 24px ${T.gold}`}} />}
        <div style={{position: 'absolute', right: 20, top: 400, fontFamily: FONT, fontSize: 24, color: T.a1, opacity: ramp(f, l08 + 110, l08 + 125)}}>Can you help me …</div>
      </Panel>
    </div>
  </>;
};

const N = 5;
const RnnScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l09'), l10 = at('l10'), l11 = at('l11'), l12 = at('l12'), l13 = at('l13'), h03 = at('h03');
  const step = Math.min(N, Math.max(0, (f - l11 - 10) / 34));
  const cx = (i: number) => 90 + i * 172;
  return <>
    <Heading f={f} start={s} en="Encoder-Decoder RNNs" kh="Recurrent Neural Networks · Hidden State" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a2} style={{height: 500, position: 'relative'}}>
        <div style={{display: 'flex', gap: 12}}><Tag c={T.a2} style={{transform: `scale(${pop(f, s + 6)})`}}>RNN</Tag>
          {f >= l10 && <Tag c={T.a1} style={{opacity: ramp(f, l10, l10 + 10)}}>output(t−1) → input(t)</Tag>}</div>
        <svg width="890" height="420" viewBox="0 0 890 420" style={{position: 'absolute', left: 20, top: 70}}>
          {Array.from({length: N}).map((_, i) => { const on = f >= l11 ? step >= i : true; const x = cx(i);
            return <g key={i} opacity={ramp(f, s + 10 + i * 6, s + 20 + i * 6)}>
              <rect x={x - 62} y="150" width="124" height="96" rx="18" fill={on && f >= l11 ? `${T.a2}33` : '#ffffff0a'} stroke={T.a2} strokeWidth="4" />
              <text x={x} y="208" textAnchor="middle" fill={T.ink} fontSize="30" fontWeight="800" fontFamily="InterLocal">h{i + 1}</text>
              <text x={x} y="330" textAnchor="middle" fill={T.a1} fontSize="25" fontWeight="800" fontFamily="InterLocal">{DE[i]}</text>
              <line x1={x} y1="300" x2={x} y2="252" stroke={T.a1} strokeWidth="4" markerEnd="" />
              {i < N - 1 && <line x1={x + 62} y1="198" x2={x + 110} y2="198" stroke={T.gold} strokeWidth="5" opacity={f >= l10 ? 1 : .3} />}
            </g>; })}
          {f >= l10 && f < l11 && <path d={`M ${cx(1) - 30} 150 C ${cx(1) - 30} 60, ${cx(1) + 30} 60, ${cx(1) + 30} 150`} stroke={T.gold} strokeWidth="5" fill="none" strokeDasharray="300" strokeDashoffset={300 * (1 - ramp(f, l10 + 10, l10 + 50))} />}
          {f >= l11 && <circle cx={cx(Math.min(N - 1, step))} cy={198 + 70 * Math.sin(Math.PI * (step % 1)) * -1} r="18" fill={T.gold} opacity=".95" />}
          {f >= l12 && <g opacity={ramp(f, l12, l12 + 12)}><rect x={cx(4) - 40} y="20" width="80" height="110" rx="14" fill="none" stroke={T.gold} strokeWidth="4" />
            <rect x={cx(4) - 36} y={126 - 100 * ramp(f, l12 + 10, l12 + 90)} width="72" height={100 * ramp(f, l12 + 10, l12 + 90)} rx="10" fill={`${T.gold}aa`} />
            <text x={cx(4) - 60} y="74" textAnchor="end" fill={T.gold} fontSize="24" fontWeight="800" fontFamily="InterLocal">meaning of the whole input?</text></g>}
          {f >= l13 && <g opacity={ramp(f, l13, l13 + 12)}><path d={`M ${cx(4)} 246 C ${cx(4)} 400, 620 400, 520 400`} stroke={T.a1} strokeWidth="6" fill="none" strokeDasharray="500" strokeDashoffset={500 * (1 - ramp(f, l13 + 10, l13 + 50))} />
            <rect x="250" y="368" width="270" height="52" rx="14" fill={`${T.a1}33`} stroke={T.a1} strokeWidth="3" />
            <text x="385" y="403" textAnchor="middle" fill={T.a1} fontSize="26" fontWeight="800" fontFamily="InterLocal">Decoder → “Can …”</text></g>}
        </svg>
      </Panel>
    </div>
    <ReadCard f={f} start={h03} top={985}>មិនចាំបាច់ដឹងលម្អិតពីរបៀប RNN ធ្វើការទេ — គ្រាន់តែយល់គំនិត Hidden State។</ReadCard>
  </>;
};

const LimitScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l14'), l15 = at('l15'), l16 = at('l16'), h04 = at('h04'), l17 = at('l17');
  const portal = ease(ramp(f, s, s + 26));
  const curve = f >= l16 && f < l17;
  return <>
    <Heading f={f} start={s} en="The Bottleneck: One Hidden State" kh="Decoder មើលមិនឃើញ h1…h4" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a3} style={{height: 500, position: 'relative', overflow: 'hidden'}}>
        {!curve ? <svg width="890" height="460" viewBox="0 0 890 460" style={{transform: `scale(${.7 + .3 * portal})`, transformOrigin: 'center'}}>
          {Array.from({length: N}).map((_, i) => { const x = 90 + i * 172; const last = i === N - 1;
            return <g key={i}><rect x={x - 62} y="60" width="124" height="96" rx="18" fill={last ? `${T.gold}33` : '#ffffff0a'} stroke={last ? T.gold : '#ffffff44'} strokeWidth="4" />
              <text x={x} y="118" textAnchor="middle" fill={T.ink} fontSize="30" fontWeight="800" fontFamily="InterLocal">h{i + 1}</text>
              {!last && f < l17 && <text x={x} y="200" textAnchor="middle" fontSize="40" fontWeight="800" fill={T.a3} fontFamily="InterLocal" opacity={ramp(f, s + 20 + i * 8, s + 30 + i * 8)}>✕</text>}
              {f >= l17 && <line x1="445" y1="380" x2={x} y2="160" stroke={T.a2} strokeWidth="4" strokeDasharray="8 8" opacity={ramp(f, l17 + 10 + i * 6, l17 + 20 + i * 6)} />}
            </g>; })}
          <rect x="320" y="370" width="250" height="70" rx="16" fill={`${T.a1}22`} stroke={T.a1} strokeWidth="4" />
          <text x="445" y="416" textAnchor="middle" fill={T.a1} fontSize="30" fontWeight="800" fontFamily="InterLocal">Decoder</text>
          <line x1="445" y1="370" x2={90 + 4 * 172} y2="160" stroke={T.gold} strokeWidth={6 + (f >= l15 ? 4 * Math.sin(f / 6) ** 2 : 0)} />
          {f >= l17 && <text x="445" y="300" textAnchor="middle" fill={T.a2} fontSize="26" fontWeight="800" fontFamily="InterLocal" opacity={ramp(f, l17 + 40, l17 + 52)}>Attention: look at every state →</text>}
        </svg> : <svg width="890" height="460" viewBox="0 0 890 460">
          <line x1="90" y1="380" x2="860" y2="380" stroke="#ffffff66" strokeWidth="3" /><line x1="90" y1="380" x2="90" y2="40" stroke="#ffffff66" strokeWidth="3" />
          <text x="475" y="430" textAnchor="middle" fill={T.dim} fontSize="24" fontFamily="InterLocal">sentence length →</text>
          <text x="70" y="60" textAnchor="end" fill={T.dim} fontSize="22" fontFamily="InterLocal" transform="rotate(-90 70 60)">context kept</text>
          <path d={Array.from({length: 41}).map((_, i) => { const x = 90 + i * 19, y = 70 + 300 * (1 - Math.exp(-i / 14)); return `${i ? 'L' : 'M'}${x} ${y}`; }).join(' ')}
            stroke={T.a3} strokeWidth="6" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - ramp(f, l16 + 10, l16 + 90))} />
          <text x="600" y="150" fill={T.gold} fontSize="24" fontWeight="800" fontFamily="InterLocal" opacity={ramp(f, h04 - 10, h04)}>illustrative trend, no data</text>
        </svg>}
      </Panel>
    </div>
    <ReadCard f={f} start={h04} end={l17} top={985}>ខ្សែកោងនេះជាឧទាហរណ៍បង្ហាញ (មិនមែនទិន្នន័យពីសៀវភៅ)៖ Dependencies ឆ្ងាយ → បរិបទងាយបាត់។</ReadCard>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l18 = at('l18');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Modeling Long Sequences" kh="សង្ខេប §3.1" color={T.a1} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'Word-by-word translation fails', kh: 'វេយ្យាករណ៍ខុសគ្នា → ត្រូវការបរិបទ', c: T.a3},
      {en: 'Encoder → Decoder', kh: 'អានទាំងមូល · រួចបង្កើតលទ្ធផល', c: T.a2},
      {en: 'RNN updates one Hidden State', kh: 'ជំហាននីមួយៗ · Token ម្ដងមួយ', c: T.a1},
      {en: 'No access to earlier states', kh: 'Dependencies ឆ្ងាយ → បាត់បរិបទ', c: T.gold}]} />
    {f >= l18 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l18)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a2}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a2}}>Next · §3.2 Attention Mechanisms</span></div>}
  </>;
};

export const Lesson31ModelingLongSequencesVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 3.1 · LONG SEQUENCES · KHMER VOICE"
    scenes={{title: TitleScene, translate: TranslateScene, encdec: EncDecScene, rnn: RnnScene, limit: LimitScene, recap: RecapScene}}
    hues={{title: '#0f4048', translate: '#0f4048', encdec: '#40380f', rnn: '#0f4048', limit: '#481818', recap: '#0f4048'}} />;
