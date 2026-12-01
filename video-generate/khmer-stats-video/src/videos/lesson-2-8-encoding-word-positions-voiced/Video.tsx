import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 2.8 — Encoding Word Positions (voiced edition; same visuals as the silent draft, timing from measured VoxCPM2 phrases). Identity: "Concert Seat Tickets" — plum night, amber tickets, teal seat numbers, grid motif. */
export const compositionId = 'Lesson28EncodingWordPositionsVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-2-8-encoding-word-positions-voiced';
const T: Theme = {bg0: '#120a1c', bg1: '#2a1640', ink: '#fbf6ff', dim: 'rgba(240,228,255,0.62)', a1: '#ffb347', a2: '#38d9c9', a3: '#ff6fa8',
  gold: '#ffd166', coral: '#ff6fa8', panel: 'rgba(28,16,42,0.94)', line: 'rgba(255,179,71,0.35)', motif: 'grid'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

/** A token ticket with an optional seat (position) stub. */
const Ticket: React.FC<{w: string; seat?: number; c?: string; seatOn?: number; s?: number}> = ({w, seat, c = T.a1, seatOn = 0, s = 1}) =>
  <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', margin: '0 10px', transform: `scale(${s})`}}>
    <div style={{minWidth: 150, padding: '16px 18px', borderRadius: '16px 16px 6px 6px', background: c, color: '#1d0f26', fontFamily: FONT, fontWeight: 800, fontSize: 38, textAlign: 'center',
      boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>{w}</div>
    {seat !== undefined && <div style={{marginTop: 6, width: 120, padding: '6px 0', borderRadius: 8, border: `3px dashed ${T.a2}`, color: T.a2, fontFamily: MONO, fontWeight: 800, fontSize: 24,
      textAlign: 'center', opacity: seatOn}}>pos {seat}</div>}
  </div>;

/** Identical colour bars = identical token-embedding vectors (illustrative). */
const VEC: Record<string, string[]> = {dog: ['#ffb347', '#7a5cff', '#38d9c9'], bites: ['#ff6fa8', '#38d9c9', '#ffd166'], man: ['#38d9c9', '#ffb347', '#ff6fa8']};
const Bars: React.FC<{w: string}> = ({w}) => <div style={{display: 'flex', gap: 4, justifyContent: 'center', marginTop: 8}}>
  {VEC[w].map((c, i) => <div key={i} style={{width: 34, height: 54, borderRadius: 6, background: c, opacity: .85}} />)}</div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01'), l02 = at('l02');
  return <>
    <Title f={f} lesson="Lesson 2.8" title="Encoding Word Positions" sub="Build a Large Language Model (From Scratch) · §2.8 · pp. 43–49" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 690, textAlign: 'center'}}>
      {['the', 'cat', 'sat'].map((w, i) => { const st = s + 50 + i * 10; return f >= st &&
        <div key={w} style={{display: 'inline-block', transform: `translateY(${(1 - pop(f, st)) * -140}px)`}}><Ticket w={w} seat={i} seatOn={ramp(f, s + 90 + i * 8, s + 100 + i * 8)} s={.9} /></div>; })}
    </div>
    {f >= l02 && <div style={{position: 'absolute', left: 64, right: 64, top: 900, textAlign: 'center', transform: `scale(${pop(f, l02 + 6)})`}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: T.a2, padding: '10px 22px', border: `3px solid ${T.a2}`, borderRadius: 14}}>Token ID → row → Vector</span></div>}
  </>;
};

const ProblemScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l03'), l04 = at('l04'), l05 = at('l05');
  const shuffle = f >= l04 && f < l05 ? Math.sin((f - l04) / 9) : 0;
  const esc = ramp(f, l05 + 10, l05 + 50);
  const row = (words: string[], top: number, st: number, out = 0) => <div style={{position: 'absolute', left: 40, right: 40, top, display: 'flex', justifyContent: 'center'}}>
    {words.map((w, i) => <div key={i} style={{opacity: ramp(f, st + i * 8, st + i * 8 + 10),
      transform: `translate(${shuffle * (i - 1) * -60}px, ${out * Math.sin(Math.PI * esc) * -120}px) rotate(${shuffle * (i - 1) * 6}deg)`}}>
      <Ticket w={w} c={w === 'man' ? T.a2 : T.a1} s={.82} /><Bars w={w} /></div>)}</div>;
  return <>
    <Heading f={f} start={s} en="Same Token ID → Same Vector" kh="ទីតាំងណាក៏ Vector ដដែល" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{height: 500}} /></div>
    <div style={{position: 'absolute', left: 90, top: 450}}><Tag c={T.a1}>dog bites man</Tag></div>
    {row(['dog', 'bites', 'man'], 510, s + 6)}
    {f >= l04 && <div style={{position: 'absolute', left: 64, right: 64, top: 700, textAlign: 'center', fontFamily: KH, fontSize: 28, color: T.gold, opacity: f < l05 ? ramp(f, l04, l04 + 10) : 0}}>
      Self-Attention តែឯង៖ មិនដឹងលំដាប់</div>}
    {f >= l05 && <><div style={{position: 'absolute', left: 90, top: 690}}><Tag c={T.a3}>man bites dog</Tag></div>{row(['man', 'bites', 'dog'], 745, l05 + 4, 1)}</>}
    {f >= l05 + 60 && <div style={{position: 'absolute', ...K.cardBox(f), top: 975, opacity: ramp(f, l05 + 60, l05 + 72)}}>
      <Panel glow={T.a3} style={{padding: '14px 22px', fontFamily: KH, fontSize: 27, lineHeight: 1.55}}>Vector ដូចគ្នាទាំងបី · អត្ថន័យផ្ទុយគ្នា<br /><span style={{color: T.dim, fontSize: 22}}>ពណ៌ = ឧទាហរណ៍បង្ហាញ</span></Panel></div>}
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) => {
  const l07 = at('l07');
  return <>
    <Heading f={f} start={at('l06')} en="Predict · man at pos 0 vs pos 2" kh="Token Embedding ដូចគ្នា ឬខុសគ្នា?" color={T.a2} />
    <Quiz f={f} prompt={<span>man (pos 0) និង man (pos 2)</span>} promptH={80} options={['Same Token Embedding', 'Different Token Embeddings', 'Depends on the sentence']} correct={0}
      showAt={at('l06') + 20} thinkId="h01" selectId="h02" revealAt={l07} label="ទាយមើល · Predict"
      why="Embedding Layer = lookup ដោយ Token ID តែប៉ុណ្ណោះ → ទីតាំងមិនប៉ះពាល់ទេ។" />
    <ThinkRing f={f} id="h01" x={180} y={1010} />
  </>;
};

const TypesScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l08'), l09 = at('l09'), l10 = at('l10'), l11 = at('l11'), l12 = at('l12'), h03 = at('h03'), l13 = at('l13');
  const portal = ease(ramp(f, s, s + 30));
  const words = ['the', 'cat', 'sat', 'down'];
  const board = f >= h03 && f < l13;
  const stretch = 1 + .25 * ease(ramp(f, l12 + 10, l12 + 60));
  return <>
    <Heading f={f} start={s} en="Absolute vs Relative Positions" kh="វិធីពីរ ដើម្បីបញ្ចូល Position" color={T.a2} />
    {board ? <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.9 + .1 * pop(f, h03)})`}}>
      <Panel glow={T.gold} style={{padding: 0, overflow: 'hidden'}}>
        {[['', 'Absolute', 'Relative'], ['ប្រាប់អ្វី?', 'ទីតាំងលេខប៉ុន្មាន', 'នៅឆ្ងាយពីគ្នាប៉ុន្មាន'], ['របៀប', 'Embedding មួយ / ទីតាំង បូកនឹង Token', 'ចម្ងាយរវាង Token ពីរ'], ['ចំណុចខ្លាំង', 'សាមញ្ញ · GPT ប្រើ', 'ប្រវែង Sequence ខុសៗគ្នា']].map((r, i) =>
          <div key={i} style={{display: 'grid', gridTemplateColumns: '210px 1fr 1fr', borderTop: i ? '2px solid #ffffff1c' : 'none', background: i === 0 ? '#ffffff0d' : 'transparent', opacity: ramp(f, h03 + i * 10, h03 + i * 10 + 10)}}>
            {r.map((c, j) => <div key={j} style={{padding: '18px 16px', fontFamily: i === 0 ? FONT : KH, fontWeight: i === 0 || j === 0 ? 800 : 500, fontSize: i === 0 ? 32 : 27, lineHeight: 1.45,
              color: j === 1 ? T.a1 : j === 2 ? T.a3 : T.dim}}>{c}</div>)}
          </div>)}
      </Panel></div> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430, display: 'flex', gap: 20}}>
        {[{n: 'Absolute', c: T.a1, on: f < l11 || f >= l13}, {n: 'Relative', c: T.a3, on: f >= l11}].map((d, k) =>
          <div key={d.n} style={{flex: 1, height: 500, borderRadius: 30, border: `4px solid ${d.c}`, background: T.panel, opacity: d.on ? 1 : .35,
            transform: `scale(${.6 + .4 * portal})`, boxShadow: d.on ? `0 0 40px ${d.c}44` : 'none', position: 'relative', overflow: 'hidden'}}>
            <div style={{textAlign: 'center', marginTop: 20}}><Tag c={d.c}>{d.n}</Tag></div>
            {k === 0 ? <div style={{marginTop: 26, paddingLeft: 26}}>
              {words.map((w, i) => <div key={w} style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, opacity: ramp(f, l09 + i * 10, l09 + i * 10 + 10)}}>
                <span style={{width: 92, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.ink}}>{w}</span>
                {f >= l10 && <span style={{fontFamily: FONT, fontSize: 30, color: T.gold, opacity: ramp(f, l10 + i * 8, l10 + i * 8 + 8)}}>+</span>}
                <span style={{padding: '6px 12px', borderRadius: 8, border: `3px dashed ${T.a2}`, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: T.a2}}>pos {i}</span>
              </div>)}
            </div> : <svg width="100%" height="380" viewBox="0 0 440 380" style={{marginTop: 10}}>
              {words.map((w, i) => <text key={w} x={40 + i * 110 * (i ? stretch : 1) / (stretch > 1 ? 1.12 : 1)} y="300" fill={T.ink} fontSize="26" fontWeight="800" fontFamily="InterLocal" textAnchor="middle">{w}</text>)}
              {[[0, 1], [0, 2], [1, 3]].map(([a, b], i) => { const x1 = 40 + a * 110, x2 = 40 + b * 110, mx = (x1 + x2) / 2, h = 50 + (b - a) * 55 * stretch, p = ramp(f, l11 + 10 + i * 18, l11 + 34 + i * 18);
                return <g key={i} opacity={p}><path d={`M${x1} 270 Q ${mx} ${270 - h * 2} ${x2} 270`} stroke={T.a3} strokeWidth="4" fill="none" strokeDasharray="400" strokeDashoffset={400 * (1 - p)} />
                  <text x={mx} y={262 - h} fill={T.gold} fontSize="24" fontWeight="800" fontFamily="InterLocal" textAnchor="middle">Δ{b - a}</text></g>; })}
            </svg>}
          </div>)}
      </div>}
    {f >= l13 && <ReadCard f={f} start={l13 + 4} top={975} label="គោលដៅ · Goal">វិធីទាំងពីរ៖ ជួយ LLM យល់លំដាប់ និងទំនាក់ទំនងរវាង Token។</ReadCard>}
  </>;
};

const GptScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l14'), l15 = at('l15');
  const glass = (c: string, st: number): React.CSSProperties => ({flex: 1, height: 470, borderRadius: 34, padding: 24, position: 'relative', overflow: 'hidden',
    background: `linear-gradient(140deg, ${c}40, rgba(255,255,255,0.06) 55%, ${c}22)`, border: `2px solid ${c}aa`, opacity: ramp(f, st, st + 14), transform: `translateY(${(1 - ease(ramp(f, st, st + 18))) * 50}px)`});
  return <>
    <Heading f={f} start={s} en="GPT Uses Learned Absolute Positions" kh="Optimize ពេល Training · មិនថេរ" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, display: 'flex', gap: 20}}>
      <div style={glass(T.a1, s + 6)}>
        <div style={{position: 'absolute', left: -200 + 900 * ramp(f, s + 20, s + 80), top: 0, width: 120, height: 470, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent)', transform: 'skewX(-18deg)'}} />
        <Tag c={T.a1}>GPT · learned</Tag>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 40}}>
          {Array.from({length: 12}).map((_, i) => { const a = Math.sin(i * 1.7) * 120 + Math.sin(f / 18 + i) * 40 * ramp(f, s + 30, s + 60);
            return <svg key={i} width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" fill="none" stroke={T.a1} strokeWidth="5" opacity=".7" />
              <line x1="40" y1="40" x2={40 + 24 * Math.cos(a * Math.PI / 180)} y2={40 + 24 * Math.sin(a * Math.PI / 180)} stroke={T.gold} strokeWidth="6" strokeLinecap="round" /></svg>; })}
        </div>
        <div style={{fontFamily: KH, fontSize: 25, color: T.ink, marginTop: 18}}>តម្លៃកែប្រែពេល Training</div>
      </div>
      <div style={glass(T.a2, l15)}>
        <Tag c={T.a2}>Original Transformer · fixed</Tag>
        <svg width="100%" height="230" viewBox="0 0 400 230" style={{marginTop: 26}}>
          {[0, 1, 2].map(k => <path key={k} d={Array.from({length: 41}).map((_, i) => `${i ? 'L' : 'M'}${i * 10} ${60 + k * 60 + 22 * Math.sin(i / (2 + k * 2))}`).join(' ')}
            stroke={[T.a2, T.gold, T.a3][k]} strokeWidth="4" fill="none" strokeDasharray="700" strokeDashoffset={700 * (1 - ramp(f, l15 + 10 + k * 12, l15 + 50 + k * 12))} />)}
        </svg>
        <div style={{fontFamily: KH, fontSize: 25, color: T.ink, marginTop: 14}}>កំណត់ទុកជាមុនដោយរូបមន្ត (sin / cos)</div>
      </div>
    </div>
  </>;
};

const Vec: React.FC<{v: number[]; c: string; label: string; op?: number; s?: number}> = ({v, c, label, op = 1, s = 1}) =>
  <div style={{textAlign: 'center', opacity: op, transform: `scale(${s})`}}>
    <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: c, marginBottom: 6, whiteSpace: 'nowrap'}}>{label}</div>
    {v.map((x, i) => <div key={i} style={{width: 118, height: 54, marginBottom: 6, borderRadius: 10, border: `3px solid ${c}`, background: `${c}22`, fontFamily: MONO, fontSize: 26, fontWeight: 800,
      color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{x.toFixed(1).replace('-', '−')}</div>)}
  </div>;

const AddScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l16'), l17 = at('l17');
  const man = [1.2, -0.5, 0.3], p0 = [0.1, 0.4, -0.2], p2 = [-0.3, 0.2, 0.5];
  const sum = (a: number[], b: number[]) => a.map((x, i) => Math.round((x + b[i]) * 10) / 10);
  const snap = (st: number) => f >= st ? 1 + .12 * Math.sin(Math.PI * ramp(f, st, st + 16)) : 1;
  const op = (st: number) => ramp(f, st, st + 12);
  const eq = (p: number[], pl: string, st: number) => <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16}}>
    <Vec v={man} c={T.a2} label="man" op={op(st)} /><span style={{fontFamily: FONT, fontSize: 44, color: T.gold, opacity: op(st + 8)}}>+</span>
    <Vec v={p} c={T.a1} label={pl} op={op(st + 10)} /><span style={{fontFamily: FONT, fontSize: 44, color: T.gold, opacity: op(st + 20)}}>=</span>
    <Vec v={sum(man, p)} c={T.a3} label="input" op={op(st + 24)} s={snap(l17 + 6)} /></div>;
  return <>
    <Heading f={f} start={s} en="Token + Position = Input Embedding" kh="ឧទាហរណ៍បង្ហាញ (3 Dimensions)" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 420}}>
      <Panel glow={T.a3} style={{padding: '18px 10px'}}>
        <div style={{display: 'flex', justifyContent: 'space-around'}}>
          <div>{eq(p0, 'pos 0', s + 20)}</div>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-around'}}>{eq(p2, 'pos 2', s + 70)}</div>
      </Panel>
    </div>
    {f >= l17 + 20 && <div style={{position: 'absolute', ...K.cardBox(f), top: 1005, opacity: ramp(f, l17 + 20, l17 + 32)}}>
      <Panel glow={T.a3} style={{padding: '12px 20px', fontFamily: KH, fontSize: 26, lineHeight: 1.5}}>[1.3, −0.1, 0.1] ≠ [0.9, −0.3, 0.8]<br /><span style={{fontSize: 21, color: T.dim}}>លេខឧទាហរណ៍ មិនមែនពីសៀវភៅ</span></Panel></div>}
  </>;
};

const IDS = [[40, 367, 2885, 1464], [1807, 3619, 402, 271], [10899, 2138, 257, 7026], [15632, 438, 2016, 257], [922, 5891, 1576, 438], [568, 340, 373, 645], [1049, 5975, 284, 502], [284, 3285, 326, 11]];
const CodeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l18'), l19 = at('l19'), h04 = at('h04'), l20 = at('l20');
  const zoom = 1 + .35 * (1 - ease(ramp(f, s, s + 30)));
  const depth = ease(ramp(f, l20 + 10, l20 + 90));
  return <>
    <Heading f={f} start={s} en="Token Embeddings in Code" kh="vocab 50,257 · output_dim 256 · batch 8 × 4" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a1} style={{minHeight: 500, transform: `scale(${zoom})`, transformOrigin: '20% 10%'}}>
        <div style={{fontFamily: MONO, fontSize: 25, lineHeight: 1.55, color: T.ink}}>
          <div><span style={{color: T.a2}}>vocab_size</span> = 50257</div>
          <div><span style={{color: T.a2}}>output_dim</span> = 256</div>
          <div style={{color: T.dim}}>token_embedding_layer = nn.Embedding(...)</div>
        </div>
        {f >= l19 && f < l20 && <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 14}}>
          {IDS.flat().map((v, i) => <div key={i} style={{height: 34, borderRadius: 6, background: `${T.a1}26`, border: `2px solid ${T.a1}66`, fontFamily: MONO, fontSize: 21, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(f, l19 + 10 + i * 2, l19 + 16 + i * 2)}}>{v}</div>)}
          <div style={{gridColumn: '1 / span 4', fontFamily: MONO, fontSize: 24, color: T.a1, fontWeight: 800, marginTop: 4}}>inputs.shape = (8, 4)</div>
        </div>}
        {f >= l20 && <div style={{position: 'relative', height: 330, marginTop: 10}}>
          {Array.from({length: 8}).map((_, k) => <div key={k} style={{position: 'absolute', left: 160 + k * 22 * depth, top: 40 + k * 18 * depth, width: 380, height: 160, borderRadius: 12,
            border: `2px solid ${T.a2}`, background: `rgba(56,217,201,${.08 + k * .02})`, transform: `scale(${1 - .02 * k})`}} />)}
          <div style={{position: 'absolute', left: 0, top: 260, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: T.a2, opacity: ramp(f, l20 + 60, l20 + 72)}}>token_embeddings (8, 4, 256)</div>
        </div>}
      </Panel>
    </div>
    <ReadCard f={f} start={h04} end={l20} top={985}>Batch ទីមួយ (stride 4) · ជួរដេក 0 = “I”, “ H”, “AD”, “ always”</ReadCard>
  </>;
};

const PosScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l21'), l22 = at('l22'), h05 = at('h05');
  return <>
    <Heading f={f} start={s} en="Positional Embedding Layer" kh="nn.Embedding(context_length, 256)" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a2} style={{minHeight: 480}}>
        <div style={{fontFamily: MONO, fontSize: 25, color: T.ink, marginBottom: 14}}>pos_embedding_layer = nn.Embedding(<span style={{color: T.a1}}>4</span>, 256)</div>
        {[0, 1, 2, 3].map(r => { const on = f >= l22 && Math.floor((f - l22 - 20) / 16) === r;
          return <div key={r} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, opacity: ramp(f, s + 20 + r * 10, s + 30 + r * 10)}}>
            {f >= l22 && <div style={{width: 60, height: 52, borderRadius: 10, background: T.a1, color: '#1d0f26', fontFamily: MONO, fontWeight: 800, fontSize: 28, display: 'grid', placeItems: 'center',
              transform: `scale(${pop(f, l22 + r * 8)})`}}>{r}</div>}
            <span style={{fontFamily: MONO, fontSize: 24, color: on ? T.a2 : T.dim, width: 90}}>row {r}</span>
            <div style={{flex: 1, height: 52, borderRadius: 10, border: `2px solid ${on ? T.a2 : T.a2 + '55'}`, background: on ? `${T.a2}33` : '#ffffff08',
              backgroundImage: `repeating-linear-gradient(90deg, transparent 0 18px, ${T.a2}22 18px 20px)`}} />
          </div>; })}
        {f >= l22 + 70 && <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: T.a2, transform: `scale(${pop(f, l22 + 70)})`, transformOrigin: 'left'}}>torch.arange(4) → pos_embeddings (4, 256)</div>}
      </Panel>
    </div>
    <ReadCard f={f} start={h05} top={985}>context_length = ប្រវែង Input អតិបរមាដែល LLM គាំទ្រ (នៅទីនេះ = max_length = 4)។</ReadCard>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => {
  const l24 = at('l24');
  return <>
    <Heading f={f} start={at('l23')} en="Quick Check · Add the Shapes" kh="(8, 4, 256) + (4, 256) = ?" color={T.gold} />
    {f < l24 + 40 ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 32}}>token + pos → shape?</span>} promptH={70} options={['(8, 4, 256)', '(12, 4, 256)', '(8, 8, 256)']} correct={0}
      showAt={at('l23') + 20} thinkId="h06" selectId="h07" revealAt={l24} mono why="Broadcast៖ (4, 256) ត្រូវបានបូកទៅ Sample នីមួយៗ។" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 480}}>
        <div style={{fontFamily: MONO, fontSize: 28, color: T.gold, fontWeight: 800, marginBottom: 14}}>input_embeddings (8, 4, 256)</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14}}>
          {Array.from({length: 8}).map((_, k) => { const st = l24 + 40 + k * 8; const p = ease(ramp(f, st, st + 16));
            return <div key={k} style={{height: 150, borderRadius: 14, border: `2px solid ${T.a1}`, background: `${T.a1}18`, position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 8, top: 6, fontFamily: MONO, fontSize: 20, color: T.a1}}>sample {k}</div>
              <div style={{position: 'absolute', left: 10, right: 10, top: 40 - (1 - p) * 140, height: 96, borderRadius: 10, background: `${T.a2}55`, border: `2px solid ${T.a2}`,
                fontFamily: MONO, fontSize: 20, color: T.ink, display: 'grid', placeItems: 'center'}}>+ pos (4, 256)</div>
            </div>; })}
        </div>
      </Panel></div>}
    <ThinkRing f={f} id="h06" x={180} y={1010} />
  </>;
};

const STEPS = ['Input Text', 'Tokens', 'Token IDs', 'Token Embeddings', '+ Positional Embeddings', 'Input Embeddings', 'GPT Model'];
const PipelineScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l25'), l26 = at('l26');
  const cur = Math.min(5, Math.floor(Math.max(0, f - s - 10) / 40));
  return <>
    <Heading f={f} start={s} en="Chapter 2 Pipeline" kh="ពីអត្ថបទ ទៅ Input Embeddings" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 410}}>
      {STEPS.map((st, i) => { const show = i < 6 ? f >= s + 10 + i * 40 : f >= l26 + 20; const on = (i === cur && f < l26) || (i === 6 && f >= l26 + 20);
        const z = on ? 1 + .08 * Math.sin(Math.PI * ramp(f, i < 6 ? s + 10 + i * 40 : l26 + 20, (i < 6 ? s + 10 + i * 40 : l26 + 20) + 20)) : 1;
        const c = i === 4 ? T.a2 : i === 6 ? T.a3 : T.a1;
        return <div key={st} style={{display: 'flex', alignItems: 'center', gap: 14, height: 76, opacity: show ? (on ? 1 : .7) : 0, transform: `scale(${show ? z : .6})`, transformOrigin: 'left center'}}>
          <div style={{width: 40, fontFamily: FONT, fontSize: 26, color: T.dim}}>{i ? '↓' : ''}</div>
          <div style={{padding: '12px 22px', borderRadius: 16, border: `3px solid ${c}`, background: on ? `${c}33` : T.panel, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c}}>{st}</div>
        </div>; })}
    </div>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l27 = at('l27');
  return <>
    <Heading f={f} start={at('h08')} en="Recap · Encoding Word Positions" kh="សង្ខេប §2.8" color={T.a1} />
    <Checklist f={f} start={at('h08')} gap={22} top={420} rows={[
      {en: 'Same Token ID → same vector', kh: 'Embedding Layer មិនដឹងទីតាំង', c: T.a1},
      {en: 'Absolute vs Relative', kh: 'ទីតាំងលេខ · ឬចម្ងាយរវាង Token', c: T.a3},
      {en: 'GPT: learned absolute', kh: 'Optimize ពេល Training', c: T.a2},
      {en: 'token (8,4,256) + pos (4,256)', kh: '= Input Embeddings (8, 4, 256)', c: T.gold}]} />
    {f >= l27 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l27)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a3}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a3}}>Next · §3.1 Modeling Long Sequences</span></div>}
  </>;
};

export const Lesson28EncodingWordPositionsVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 2.8 · WORD POSITIONS · KHMER VOICE"
    scenes={{title: TitleScene, problem: ProblemScene, predict: PredictScene, types: TypesScene, gpt: GptScene, add: AddScene, code: CodeScene, pos: PosScene, quiz: QuizScene, pipeline: PipelineScene, recap: RecapScene}}
    hues={{title: '#4a2a5c', problem: '#4a3018', predict: '#16404a', types: '#3a2050', gpt: '#4a3018', add: '#4a1838', code: '#4a3018', pos: '#16404a', quiz: '#4a4018', pipeline: '#3a2050', recap: '#4a2a5c'}} />;
