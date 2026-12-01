import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 4.4 — Adding Shortcut Connections. Identity: "Bypass Plumbing" — slate pipework, amber gradient flow, lime bypass pipe, rails motif. */
export const compositionId = 'Lesson44ShortcutConnectionsVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-4-4-shortcut-connections-voiced';
const T: Theme = {bg0: '#0c0f12', bg1: '#24303a', ink: '#f3f6f8', dim: 'rgba(224,232,238,0.64)', a1: '#ffb347', a2: '#b6f05a', a3: '#6fc3ff',
  gold: '#ffd166', coral: '#ff7a59', panel: 'rgba(18,24,30,0.95)', line: 'rgba(182,240,90,0.32)', motif: 'rails'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// Author's ch04.ipynb ExampleDeepNeuralNetwork (seed 123, input [1, 0, -1], target 0) — recomputed in calc-l44.py
const NO = [0.000202, 0.000120, 0.000715, 0.001399, 0.005050];
const SC = [0.221698, 0.206941, 0.328970, 0.266573, 1.325854];
const fmt = (v: number) => v < 0.01 ? v.toFixed(4) : v.toFixed(4);
const logH = (v: number, H: number) => Math.max(6, ((Math.log10(v) + 4.3) / 4.5) * H);

/** One pipe segment row: layer box with a lime bypass arc. */
const Pipe: React.FC<{f: number; s: number; bypass: number; flow: number}> = ({f, s, bypass, flow}) => {
  const dash = -((f - s) * 4) % 40;
  return <svg width="900" height="420" viewBox="0 0 900 420">
    <path d="M 60 300 L 840 300" stroke="#ffffff22" strokeWidth="34" strokeLinecap="round" fill="none" />
    <path d="M 60 300 L 840 300" stroke={T.a1} strokeWidth="14" strokeLinecap="round" fill="none" strokeDasharray="22 18" strokeDashoffset={dash} opacity={flow} />
    <rect x="330" y="240" width="240" height="120" rx="20" fill="#1c2630" stroke={T.a3} strokeWidth="5" />
    <text x="450" y="292" fill={T.ink} fontFamily={MONO} fontSize="28" fontWeight="800" textAnchor="middle">Layer</text>
    <text x="450" y="330" fill={T.dim} fontFamily={MONO} fontSize="22" textAnchor="middle">Linear + GELU</text>
    {bypass > 0 && <>
      <path d="M 200 300 C 200 80, 700 80, 700 300" stroke={T.a2} strokeWidth="16" fill="none" strokeLinecap="round" strokeDasharray={`${1100 * bypass} 2000`} />
      <path d="M 200 300 C 200 80, 700 80, 700 300" stroke="#0c0f12" strokeWidth="5" fill="none" strokeDasharray="14 22" strokeDashoffset={dash} opacity={bypass > .95 ? .8 : 0} />
      <circle cx="700" cy="300" r={36 * pop(f, s + 25)} fill={T.a2} />
      <text x="700" y="314" fill="#0c0f12" fontFamily={FONT} fontSize="44" fontWeight="900" textAnchor="middle" opacity={bypass > .9 ? 1 : 0}>+</text>
      <text x="450" y="118" fill={T.a2} fontFamily={MONO} fontSize="26" fontWeight="800" textAnchor="middle" opacity={bypass}>shortcut: x</text>
    </>}
    <text x="60" y="380" fill={T.dim} fontFamily={MONO} fontSize="24">x</text>
    <text x="840" y="380" fill={T.dim} fontFamily={MONO} fontSize="24" textAnchor="end">{bypass > 0 ? 'x + layer(x)' : 'layer(x)'}</text>
  </svg>;
};

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01');
  return <>
    <Title f={f} lesson="Lesson 4.4" title="Adding Shortcut Connections" sub="Build a Large Language Model (From Scratch) · §4.4 · pp. 109–112" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 90, top: 640, transform: 'scale(.82)', transformOrigin: '50% 0%', opacity: ramp(f, s + 25, s + 40)}}>
      <Pipe f={f} s={s + 30} bypass={ease(ramp(f, s + 40, s + 90))} flow={1} /></div>
  </>;
};

const WhyScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l02');
  return <>
    <Heading f={f} start={s} en="Vanishing Gradients" kh="Gradients តូចទៅៗ ពេលហូរថយក្រោយ" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 70}}>
        {[5, 4, 3, 2, 1].map((n, i) => { const w = 80 * Math.pow(0.55, i) * ease(ramp(f, s + 10 + i * 18, s + 30 + i * 18)) + 4;
          return <React.Fragment key={n}>
            <div style={{width: 120, height: 120, borderRadius: 18, border: `4px solid ${T.a3}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: T.ink}}>L{n}</div>
            {i < 4 && <div style={{width: 40, height: Math.max(4, w), borderRadius: 6, background: T.a1, opacity: .4 + .6 * Math.pow(0.6, i)}} />}
          </React.Fragment>; })}
      </div>
      <div style={{fontFamily: MONO, fontSize: 26, color: T.a1, textAlign: 'center', marginTop: 40, opacity: ramp(f, s + 90, s + 110)}}>← backward: gradient shrinks layer by layer (illustrative)</div>
    </Panel></div>
  </>;
};

const ShortScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l03'), l04 = at('l04');
  return <>
    <Heading f={f} start={s} en="Shortcut = Skip = Residual" kh="Input + Output នៃស្រទាប់" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490, padding: '20px 16px'}}>
      <Pipe f={f} s={s} bypass={ease(ramp(f, s + 15, s + 60))} flow={f >= l04 ? 1 : .35} />
      {f >= l04 && <div style={{fontFamily: KH, fontSize: 26, color: T.a2, textAlign: 'center', opacity: ramp(f, l04 + 40, l04 + 55)}}>ផ្លូវជំនួសសម្រាប់ Gradient · ResNet (Computer Vision)</div>}
    </Panel></div>
  </>;
};

const DemoScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l05'), l06 = at('l06'), l07 = at('l07'), h01 = at('h01');
  const sizes = ['3→3', '3→3', '3→3', '3→3', '3→1'];
  return <>
    <Heading f={f} start={s} en="ExampleDeepNeuralNetwork" kh="5 Layers · Linear + GELU" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      <div style={{display: 'flex', gap: 14, justifyContent: 'center', marginTop: 30}}>
        {sizes.map((z, i) => { const p = pop(f, s + 15 + i * 8);
          return <div key={i} style={{width: 150, padding: '22px 0', borderRadius: 16, background: '#eef3f6', color: '#16202a', textAlign: 'center', fontFamily: MONO, fontWeight: 800,
            transform: `translateY(${(1 - p) * -90}px) rotate(${(1 - p) * (i % 2 ? 9 : -9)}deg)`, boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>
            <div style={{fontSize: 22}}>Layer {i + 1}</div><div style={{fontSize: 26, marginTop: 6}}>{z}</div></div>; })}
      </div>
      {f >= l06 && <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 40, fontFamily: MONO, fontSize: 26, color: T.ink, opacity: ramp(f, l06, l06 + 15)}}>
        <span>input [1, 0, −1]</span><span style={{color: T.gold}}>target 0</span></div>}
      {f >= l06 && <div style={{height: 10, marginTop: 20, borderRadius: 5, background: `linear-gradient(270deg, ${T.a1}, ${T.a1}00)`, width: `${100 * ease(ramp(f, l06 + 40, l06 + 90))}%`, marginLeft: 'auto'}} />}
      {f >= l06 && <div style={{fontFamily: MONO, fontSize: 24, color: T.a1, textAlign: 'right', marginTop: 8, opacity: ramp(f, l06 + 60, l06 + 75)}}>← loss.backward()</div>}
      {f >= l07 && <div style={{marginTop: 30, opacity: ramp(f, l07, l07 + 15)}}><Tag c={T.gold}>metric: mean(|weight.grad|) per layer</Tag></div>}
    </Panel></div>
    <ReadCard f={f} start={h01} top={1000}>Loss = MSELoss(output, target 0)។ Gradients មកពី loss.backward()។</ReadCard>
  </>;
};

const Bars: React.FC<{f: number; vals: number[]; c: string; start: number; ghost?: number[]}> = ({f, vals, c, start, ghost}) =>
  <div style={{display: 'flex', alignItems: 'flex-end', gap: 26, height: 330, justifyContent: 'center', marginTop: 20}}>
    {vals.map((v, i) => { const h = logH(v, 300) * ease(ramp(f, start + i * 6, start + 30 + i * 6));
      return <div key={i} style={{width: 130, textAlign: 'center', position: 'relative'}}>
        {ghost && <div style={{position: 'absolute', bottom: 40, left: 20, width: 90, height: logH(ghost[i], 300), borderRadius: 8, border: `3px dashed ${T.a1}`}} />}
        <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, color: c, marginBottom: 6}}>{fmt(v)}</div>
        <div style={{height: h, borderRadius: 8, background: c, margin: '0 20px'}} />
        <div style={{fontFamily: MONO, fontSize: 22, color: T.dim, marginTop: 10}}>L{i + 1}</div></div>; })}
  </div>;

const NoScScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l08'); const z = 1 + .15 * Math.sin(Math.PI * ramp(f, s + 60, s + 110));
  return <>
    <Heading f={f} start={s} en="Without Shortcuts" kh="mean |grad| (log scale)" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      <div style={{transform: `scale(${z})`, transformOrigin: '20% 90%'}}><Bars f={f} vals={NO} c={T.a1} start={s + 10} /></div>
    </Panel></div>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) =>
  <>
    <Heading f={f} start={at('l09')} en="Predict · Layer 1 With Shortcuts" kh="Gradient នៃ Layer ទីមួយ?" color={T.gold} />
    <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 30}}>layer 1 mean |grad| ≈ ?</span>} promptH={70} options={['0.00002 (smaller)', '0.0002 (same)', '0.22 (much larger)']} correct={2}
      showAt={at('l09') + 20} thinkId="h02" selectId="h03" revealAt={at('l10')} mono />
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;

const ScScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l10'), h04 = at('h04'); const portal = ease(ramp(f, s, s + 30));
  return <>
    <Heading f={f} start={s} en="With Shortcuts" kh="Gradients មិនបាត់ (log scale)" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a2} style={{minHeight: 490}}>
      <Bars f={f} vals={SC} c={T.a2} start={s + 20} ghost={NO} />
      <div style={{fontFamily: MONO, fontSize: 22, color: T.dim, textAlign: 'center'}}><span style={{color: T.a1}}>- - -</span> without shortcuts</div>
    </Panel></div>
    <ReadCard f={f} start={h04} top={1000}>Layer 1៖ 0.2217 ÷ 0.0002 ≈ 1,100 ដង ធំជាងពេលគ្មាន Shortcut។</ReadCard>
  </>;
};

const CODE = ['def forward(self, x):', '    for layer in self.layers:', '        layer_output = layer(x)', '        if self.use_shortcut and x.shape == layer_output.shape:', '            x = x + layer_output', '        else:', '            x = layer_output', '    return x'];
const CodeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l11'), l12 = at('l12');
  const hl = f >= l12 ? [] : f >= s + 120 ? [3, 5, 6] : [4];
  const zoom = f < l12 ? 1 + .12 * Math.sin(Math.PI * ramp(f, s + 15, s + 70)) : 1;
  return <>
    <Heading f={f} start={s} en="One Line: x = x + layer_output" kh="ពេល Shapes ត្រូវគ្នាប៉ុណ្ណោះ" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490}}>
      {f < l12 ? <div style={{transform: `scale(${zoom})`, transformOrigin: '10% 50%', marginTop: 20}}>
        {CODE.map((c, i) => <div key={i} style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.7, whiteSpace: 'pre', color: hl.includes(i) ? T.a2 : T.ink, background: hl.includes(i) ? `${T.a2}22` : 'transparent', borderRadius: 6}}>{c}</div>)}
      </div> : <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 10}}>
        {['LayerNorm', 'Multi-Head Attention', '+ shortcut', 'LayerNorm', 'Feed Forward', '+ shortcut'].map((b, i) => { const sc = b.includes('shortcut');
          return <div key={i} style={{width: 520, padding: '10px 0', borderRadius: 12, textAlign: 'center', fontFamily: MONO, fontSize: 25, fontWeight: 800, border: `3px solid ${sc ? T.a2 : '#ffffff44'}`,
            color: sc ? T.a2 : T.dim, background: sc ? `${T.a2}22` : 'transparent', opacity: ramp(f, l12 + i * 7, l12 + i * 7 + 10)}}>{b}</div>; })}
        <div style={{fontFamily: KH, fontSize: 24, color: T.dim, marginTop: 6, opacity: ramp(f, l12 + 50, l12 + 65)}}>Transformer Block (មេរៀន 4.5)</div>
      </div>}
    </Panel></div>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l13 = at('l13');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Shortcut Connections" kh="សង្ខេប §4.4" color={T.a2} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'Vanishing gradients in deep nets', kh: 'Layer ដំបូងរៀនយឺត', c: T.a1},
      {en: 'x + layer(x): skip / residual', kh: 'ផ្លូវជំនួសសម្រាប់ Gradient', c: T.a2},
      {en: 'Layer 1: 0.0002 → 0.2217', kh: 'ធំជាងប្រហែល 1,100 ដង', c: T.gold},
      {en: 'Only when shapes match', kh: '3 → 1 គ្មាន Shortcut', c: T.a3}]} />
    {f >= l13 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l13)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a2}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a2}}>Next · §4.5 Transformer Block</span></div>}
  </>;
};

export const Lesson44ShortcutConnectionsVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 4.4 · SHORTCUT CONNECTIONS · KHMER VOICE"
    scenes={{title: TitleScene, why: WhyScene, short: ShortScene, demo: DemoScene, nosc: NoScScene, predict: PredictScene, sc: ScScene, code: CodeScene, recap: RecapScene}}
    hues={{title: '#24303a', why: '#4a3418', short: '#2c4a18', demo: '#183a5c', nosc: '#4a3418', predict: '#4a4018', sc: '#2c4a18', code: '#2c4a18', recap: '#24303a'}} />;
