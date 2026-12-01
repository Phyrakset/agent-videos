import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 3.2 — Capturing Data Dependencies with Attention Mechanisms. Identity: "Searchlight Harbor" — navy night, cyan searchlight beams, lime focus, dot motif. */
export const compositionId = 'Lesson32AttentionMechanismsVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-3-2-attention-mechanisms-voiced';
const T: Theme = {bg0: '#060a1a', bg1: '#111a3c', ink: '#f4f7ff', dim: 'rgba(220,228,255,0.62)', a1: '#4fd8ff', a2: '#b6f04a', a3: '#ff8a5c',
  gold: '#ffd166', coral: '#ff8a5c', panel: 'rgba(10,16,40,0.94)', line: 'rgba(79,216,255,0.35)', motif: 'dots'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

const DE = ['Kannst', 'du', 'mir', 'helfen', 'diesen', 'Satz'];
const IMPORTANCE = [.25, .2, .45, 1, .2, .3]; // illustrative relative beam strengths for output "help" (no real weights)

/** Decoder at bottom-centre shining beams to the input words on top. */
const Beams: React.FC<{f: number; start: number; strength?: number[]; on?: number; label?: string}> = ({f, start, strength, on = 1, label = 'help'}) => {
  const xs = DE.map((_, i) => 80 + i * 150);
  return <svg width="952" height="460" viewBox="0 0 952 460">
    {xs.map((x, i) => { const p = ramp(f, start + i * 6, start + i * 6 + 14) * on; const w = strength ? 4 + 34 * strength[i] : 10;
      return <polygon key={i} points={`476,380 ${x - w / 2},110 ${x + w / 2},110`} fill={T.a1} opacity={.12 + .5 * p * (strength ? strength[i] : .5)} />; })}
    {DE.map((w, i) => <g key={w}><rect x={xs[i] - 66} y="54" width="132" height="54" rx="12" fill={strength && strength[i] === 1 ? `${T.a2}44` : '#ffffff10'} stroke={strength && strength[i] === 1 ? T.a2 : T.a1} strokeWidth="3" />
      <text x={xs[i]} y="90" textAnchor="middle" fill={T.ink} fontSize="25" fontWeight="800" fontFamily="InterLocal">{w}</text></g>)}
    <rect x="386" y="380" width="180" height="62" rx="16" fill={`${T.gold}33`} stroke={T.gold} strokeWidth="4" />
    <text x="476" y="420" textAnchor="middle" fill={T.gold} fontSize="27" fontWeight="800" fontFamily="InterLocal">→ {label}</text>
    <text x="476" y="30" textAnchor="middle" fill={T.dim} fontSize="22" fontFamily="InterLocal">encoder inputs (German)</text>
  </svg>;
};

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01');
  const sweep = Math.sin((f - s) / 22) * 40;
  return <>
    <Title f={f} lesson="Lesson 3.2" title="Capturing Data Dependencies with Attention" sub="Build a Large Language Model (From Scratch) · §3.2 · p. 54" edition="Full-Section Lesson" />
    <svg width="1080" height="420" style={{position: 'absolute', left: 0, top: 640}}>
      <polygon points={`540,400 ${380 + sweep * 3},40 ${700 + sweep * 3},40`} fill={T.a1} opacity={.18 * ramp(f, s + 40, s + 60)} />
      <circle cx="540" cy="400" r="20" fill={T.gold} opacity={ramp(f, s + 40, s + 50)} />
    </svg>
  </>;
};

const RecallScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l02');
  const fade = (i: number, n: number) => 1 - .85 * (i / (n - 1)) * ramp(f, s + 40, s + 120);
  const row = (words: string[], ok: boolean, top: number) => <div style={{position: 'absolute', left: 30, right: 30, top}}>
    <Tag c={ok ? T.a2 : T.a3}>{ok ? 'short ✓' : 'long ✗'}</Tag>
    <div style={{marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8}}>{words.map((w, i) => <span key={i} style={{padding: '6px 12px', borderRadius: 10, border: `2px solid ${ok ? T.a2 : T.a3}`,
      fontFamily: FONT, fontSize: 24, fontWeight: 700, color: T.ink, opacity: ok ? 1 : fade(words.length - 1 - i, words.length)}}>{w}</span>)}</div></div>;
  return <>
    <Heading f={f} start={s} en="Recall: RNNs Struggle with Long Text" kh="គ្មានការចូលមើលពាក្យមុនៗដោយផ្ទាល់" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{height: 480, position: 'relative'}}>
      {row(['Can', 'you', 'help', 'me?'], true, 30)}
      {row('The report that the team which the manager hired last spring wrote was finally approved'.split(' '), false, 200)}
      <div style={{position: 'absolute', left: 30, bottom: 26, fontFamily: KH, fontSize: 24, color: T.dim}}>ពាក្យដំបូងៗ “រលាយ” ពេលរត់ដល់ចុងប្រយោគ (ឧទាហរណ៍បង្ហាញ)</div>
    </Panel></div>
  </>;
};

const BahdanauScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l03'), l04 = at('l04'), l05 = at('l05'), l06 = at('l06');
  const head = ease(ramp(f, s, s + 20));
  return <>
    <Heading f={f} start={s} en="2014 · Bahdanau Attention" kh="Decoder ជ្រើសមើល Input នៅជំហាននីមួយៗ" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{height: 500, padding: 0, position: 'relative', overflow: 'hidden'}}>
      {f < l04 ? <div style={{padding: 40, transform: `scale(${.8 + .2 * head})`, opacity: head}}>
        <div style={{fontFamily: FONT, fontSize: 120, fontWeight: 800, color: T.gold, lineHeight: 1}}>2014</div>
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: T.ink, marginTop: 16}}>Bahdanau attention</div>
        <div style={{fontFamily: FONT, fontSize: 28, color: T.dim, marginTop: 10}}>for encoder-decoder RNNs</div>
      </div> : <Beams f={f} start={l04 + 10} strength={f >= l06 + 10 ? IMPORTANCE : undefined} on={f >= l05 ? 1 : .6} />}
    </Panel></div>
    {f >= l06 + 20 && <div style={{position: 'absolute', ...K.cardBox(f), top: 985, opacity: ramp(f, l06 + 20, l06 + 32)}}>
      <Panel glow={T.a2} style={{padding: '12px 20px', fontFamily: KH, fontSize: 26, lineHeight: 1.5}}>ពន្លឺធំ = សំខាន់ជាង<br /><span style={{fontSize: 21, color: T.dim}}>កម្រាស់ពន្លឺជាឧទាហរណ៍បង្ហាញ</span></Panel></div>}
  </>;
};

const ChooseScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('l07')} en="Choose · Which Input Matters Most?" kh="Output word៖ help" color={T.a2} />
  <Quiz f={f} prompt={<span style={{fontFamily: FONT, fontSize: 30}}>Decoder is writing “help” → focus on?</span>} promptH={80} options={['du', 'helfen', 'Satz']} correct={1}
    showAt={at('l07') + 20} thinkId="h01" selectId="h02" revealAt={at('l08')} label="ជ្រើសរើស · Choose" why="helfen = help → Attention ខ្លាំងជាងគេ សម្រាប់ Output Token នេះ។" />
  <ThinkRing f={f} id="h01" x={180} y={1010} />
</>;

const WeightsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l09'), h03 = at('h03');
  return <>
    <Heading f={f} start={s} en="Attention Weights" kh="កម្រិតសំខាន់នៃ Input នីមួយៗ" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{height: 480, position: 'relative'}}>
      <div style={{position: 'absolute', left: 40, right: 40, bottom: 70, height: 320, display: 'flex', alignItems: 'flex-end', gap: 22}}>
        {DE.map((w, i) => { const h = 300 * IMPORTANCE[i] * ease(ramp(f, s + 20 + i * 8, s + 60 + i * 8));
          return <div key={w} style={{flex: 1, textAlign: 'center'}}>
            <div style={{height: h, borderRadius: '12px 12px 0 0', background: IMPORTANCE[i] === 1 ? T.a2 : `${T.a1}88`}} />
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: T.ink, marginTop: 8}}>{w}</div></div>; })}
      </div>
      <div style={{position: 'absolute', left: 30, top: 24}}><Tag c={T.gold}>output: help · illustrative</Tag></div>
    </Panel></div>
    <ReadCard f={f} start={h03} top={985}>Bars ជាឧទាហរណ៍បង្ហាញ — មិនមែនលេខពិត។ យើងនឹងគណនា Attention Weights ពិតៗនៅ §3.3។</ReadCard>
  </>;
};

const TransformerScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l10'), l11 = at('l11');
  const out = ease(ramp(f, s + 40, s + 110));
  return <>
    <Heading f={f} start={s} en="2017 · No RNN Needed" kh="Transformer ដើម + Self-Attention" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{height: 500, position: 'relative', overflow: 'visible'}}>
      {f < l11 ? <div style={{position: 'absolute', left: 40, top: 160, display: 'flex', gap: 14}}>
        {['h1', 'h2', 'h3', 'h4', 'h5'].map((h, i) => <div key={h} style={{width: 130, height: 96, borderRadius: 18, border: `4px solid ${T.a3}`, display: 'grid', placeItems: 'center', fontFamily: FONT,
          fontSize: 30, fontWeight: 800, color: T.ink, transform: `translate(${out * (300 + i * 60)}px, ${-out * (240 + i * 30)}px) rotate(${out * (20 + i * 8)}deg)`, opacity: 1 - out * .8}}>{h}</div>)}
        <div style={{position: 'absolute', left: 0, top: -100, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: T.a3}}>RNN ✕</div>
      </div> : <div style={{padding: 40}}>
        <div style={{fontFamily: FONT, fontSize: 28, letterSpacing: 4, color: T.gold, fontWeight: 800, opacity: ramp(f, l11, l11 + 10)}}>2017 · ORIGINAL</div>
        <div style={{fontFamily: FONT, fontSize: 96, fontWeight: 800, color: T.ink, lineHeight: 1, marginTop: 10, transform: `scale(${pop(f, l11 + 6)})`, transformOrigin: 'left'}}>Transformer</div>
        <div style={{display: 'flex', gap: 14, marginTop: 30}}><Tag c={T.a1} style={{opacity: ramp(f, l11 + 30, l11 + 40)}}>Self-Attention</Tag>
          <Tag c={T.dim} style={{opacity: ramp(f, l11 + 50, l11 + 60)}}>inspired by Bahdanau</Tag></div>
      </div>}
    </Panel></div>
  </>;
};

const SW = ['Your', 'journey', 'starts', 'with', 'one', 'step'];
const SelfScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l12'), l13 = at('l13'), l14 = at('l14'), h04 = at('h04'), l15 = at('l15');
  const src = Math.floor(Math.max(0, f - s - 20) / 40) % SW.length;
  const cx = (i: number) => 476 + 300 * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / SW.length), cy = (i: number) => 230 + 190 * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / SW.length);
  const zoom = f >= l15 ? 1 + 1.4 * ease(ramp(f, l15, l15 + 40)) : 1;
  const board = f >= h04 && f < l15;
  return <>
    <Heading f={f} start={s} en="Self-Attention: Tokens Attend to Each Other" kh="ក្នុង Sequence តែមួយ" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{height: 500, padding: 0, position: 'relative', overflow: 'hidden'}}>
      {board ? <div style={{padding: 0}}>
        {[['', 'Bahdanau (2014)', 'Self-Attention (2017)'], ['ពីណា → ទៅណា', 'Decoder → Encoder states', 'Token ↔ Token'], ['Sequence', 'ពីរ (Input + Output)', 'តែមួយ'], ['ក្នុង', 'RNN', 'Transformer · GPT']].map((r, i) =>
          <div key={i} style={{display: 'grid', gridTemplateColumns: '220px 1fr 1fr', borderTop: i ? '2px solid #ffffff1c' : 'none', background: i === 0 ? '#ffffff0d' : 'transparent', opacity: ramp(f, h04 + i * 10, h04 + i * 10 + 10)}}>
            {r.map((c, j) => <div key={j} style={{padding: '22px 16px', fontFamily: i === 0 ? FONT : KH, fontWeight: i === 0 || j === 0 ? 800 : 500, fontSize: i === 0 ? 28 : 27, lineHeight: 1.45,
              color: j === 1 ? T.a3 : j === 2 ? T.a1 : T.dim}}>{c}</div>)}</div>)}
      </div> : <div style={{transform: `scale(${zoom})`, transformOrigin: `${cx(src) / 952 * 100}% ${cy(src) / 500 * 100}%`, opacity: 1 - ramp(f, l15 + 30, l15 + 40)}}>
        <svg width="952" height="500" viewBox="0 0 952 500">
          {SW.map((_, j) => j !== src && <line key={j} x1={cx(src)} y1={cy(src)} x2={cx(j)} y2={cy(j)} stroke={T.a1} strokeWidth="4" opacity={.25 + .6 * ramp(f, s + 20 + src * 40 + j * 3, s + 30 + src * 40 + j * 3)} />)}
          {SW.map((w, i) => <g key={w}><circle cx={cx(i)} cy={cy(i)} r="58" fill={i === src ? `${T.a2}55` : f >= l13 ? `${T.a1}33` : '#ffffff10'} stroke={i === src ? T.a2 : T.a1} strokeWidth="4" />
            <text x={cx(i)} y={cy(i) + 9} textAnchor="middle" fill={T.ink} fontSize="25" fontWeight="800" fontFamily="InterLocal">{w}</text></g>)}
          {f >= l14 && <g transform={`translate(476 230) scale(${pop(f, l14 + 6)})`}><rect x="-90" y="-36" width="180" height="72" rx="18" fill={T.gold} /><text x="0" y="12" textAnchor="middle" fill="#1a1406" fontSize="32" fontWeight="800" fontFamily="InterLocal">GPT</text></g>}
        </svg>
      </div>}
      {f >= l15 + 34 && <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: ramp(f, l15 + 34, l15 + 46)}}>
        <div style={{textAlign: 'center'}}><div style={{fontFamily: FONT, fontSize: 30, color: T.dim, letterSpacing: 4, fontWeight: 800}}>CHAPTER 3 FOCUS</div>
          <div style={{fontFamily: FONT, fontSize: 52, color: T.a2, fontWeight: 800, marginTop: 10}}>Self-Attention in GPT-like models</div></div></div>}
    </Panel></div>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l16 = at('l16');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Attention Mechanisms" kh="សង្ខេប §3.2" color={T.a1} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: '2014 Bahdanau attention', kh: 'Decoder ជ្រើសមើល Input ទាំងអស់', c: T.a1},
      {en: 'Some tokens matter more', kh: 'កំណត់ដោយ Attention Weights', c: T.a2},
      {en: '2017 Transformer, no RNN', kh: 'Self-Attention ទាញគំនិតពី Bahdanau', c: T.a3},
      {en: 'Self-Attention = core of GPT', kh: 'Token ↔ Token ក្នុង Sequence តែមួយ', c: T.gold}]} />
    {f >= l16 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l16)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a2}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a2}}>Next · §3.3 Self-Attention</span></div>}
  </>;
};

export const Lesson32AttentionMechanismsVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 3.2 · ATTENTION MECHANISMS · KHMER VOICE"
    scenes={{title: TitleScene, recall: RecallScene, bahdanau: BahdanauScene, choose: ChooseScene, weights: WeightsScene, transformer: TransformerScene, self: SelfScene, recap: RecapScene}}
    hues={{title: '#123a5c', recall: '#4a2018', bahdanau: '#123a5c', choose: '#2c4a12', weights: '#2c4a12', transformer: '#4a2818', self: '#123a5c', recap: '#123a5c'}} />;
