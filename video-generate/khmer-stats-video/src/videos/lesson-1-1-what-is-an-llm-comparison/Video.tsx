import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFonts} from '../../fonts';
import timeline from './timeline.json';

/**
 * Lesson 1.1 — What Is an LLM? (Comparison Edition)
 * Visual identity: "Token Terminal" — deep indigo/plum night with lime token accents.
 * Narration: re-sequenced authorized-voice phrases (see timeline.json `source`), silent HOLD items are
 * think/reading pauses. Every scene state is driven by the measured item start frames.
 */
export const compositionId = 'Lesson11WhatIsAnLLMComparison';
export const title = 'What Is an LLM? — Comparison Edition';
export const fps = 30;
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-1-1-what-is-an-llm-comparison';

type Item = {id: string; kind: string; scene: string; pose: number; startFrame: number; durationFrames: number; speechFrames?: number; text: string; effect: string};
const ITEMS = timeline.items as Item[];
const at = (id: string) => {
  const it = ITEMS.find(i => i.id === id);
  if (!it) throw new Error(`missing item ${id}`);
  return it.startFrame;
};
const endOf = (id: string) => {
  const it = ITEMS.find(i => i.id === id)!;
  return it.startFrame + it.durationFrames;
};

const itemAt = (f: number) => {
  let cur = ITEMS[0];
  for (const it of ITEMS) if (f >= it.startFrame) cur = it;
  return cur;
};
/** Secondary cards sit beside the presenter, never behind or over them. */
const cardBox = (f: number): React.CSSProperties => {
  const it = itemAt(f);
  const side = sideFor(it.pose, it.scene);
  return side === 'left' ? {left: 456, width: 560} : side === 'right' ? {left: 64, width: 560} : {left: 64, width: 952};
};
const K = {
  bg0: '#0d0b24', bg1: '#24124a', ink: '#f5f3ff', dim: 'rgba(229,222,255,0.62)',
  lime: '#c6f432', coral: '#ff6f61', cyan: '#5ce1e6', violet: '#a78bfa', gold: '#ffc857',
  panel: 'rgba(20,14,48,0.86)', line: 'rgba(198,244,50,0.35)',
};
const FONT = "'InterLocal', 'NotoKhmerLocal', sans-serif";
const KH = "'NotoKhmerLocal', 'InterLocal', sans-serif";
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
const ease = (t: number) => 1 - (1 - t) ** 3;
const pop = (f: number, start: number, fpsv = 30) => spring({frame: f - start, fps: fpsv, config: {damping: 13, stiffness: 140}});

/* ---------- shared bits ---------- */
const Panel: React.FC<{style?: React.CSSProperties; children: React.ReactNode; glow?: string}> = ({style, children, glow = K.line}) =>
  <div style={{background: K.panel, border: `2px solid ${glow}`, borderRadius: 30, padding: '26px 30px', ...style}}>{children}</div>;

const Tag: React.FC<{c?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({c = K.lime, children, style}) =>
  <span style={{display: 'inline-block', padding: '6px 16px', borderRadius: 999, border: `2px solid ${c}`, color: c, fontSize: 24, fontWeight: 800, letterSpacing: .5, ...style}}>{children}</span>;

const Heading: React.FC<{f: number; start: number; en: string; kh?: string; color?: string}> = ({f, start, en, kh, color = K.lime}) => {
  const t = ease(ramp(f, start, start + 14));
  return <div style={{position: 'absolute', top: 178, left: 64, right: 64, opacity: t, transform: `translateY(${(1 - t) * -24}px)`}}>
    <div style={{fontFamily: FONT, fontSize: 50, lineHeight: 1.18, fontWeight: 800, color}}>{en}</div>
    {kh && <div style={{fontFamily: KH, fontSize: 32, lineHeight: 1.6, color: K.ink, marginTop: 8}}>{kh}</div>}
  </div>;
};

/** Reading card shown during silent reading holds. */
const ReadCard: React.FC<{f: number; start: number; label?: string; children: React.ReactNode; top?: number}> = ({f, start, label = 'អានលើអេក្រង់ · Read', children, top = 975}) => {
  const t = pop(f, start);
  if (f < start) return null;
  return <div style={{position: 'absolute', ...cardBox(f), top, transform: `translateX(${(1 - t) * 1080}px)`}}>
    <Panel glow={K.gold} style={{padding: '20px 26px'}}>
      <Tag c={K.gold}>{label}</Tag>
      <div style={{fontFamily: KH, fontSize: 30, lineHeight: 1.6, marginTop: 10}}>{children}</div>
    </Panel>
  </div>;
};

/** Countdown ring used by think pauses. */
const ThinkRing: React.FC<{f: number; start: number; frames: number; x: number; y: number}> = ({f, start, frames, x, y}) => {
  if (f < start || f >= start + frames) return null;
  const p = ramp(f, start, start + frames);
  const left = Math.max(1, Math.ceil(3 * (1 - p)));
  return <div style={{position: 'absolute', left: x, top: y, width: 150, height: 150, textAlign: 'center'}}>
    <svg width="150" height="150" viewBox="0 0 150 150">
      <circle cx="75" cy="75" r="62" stroke="#ffffff22" strokeWidth="12" fill="none" />
      <circle cx="75" cy="75" r="62" stroke={K.gold} strokeWidth="12" fill="none" strokeLinecap="round"
        strokeDasharray={2 * Math.PI * 62} strokeDashoffset={2 * Math.PI * 62 * p} transform="rotate(-90 75 75)" />
      <text x="75" y="92" textAnchor="middle" fontSize="54" fontWeight="800" fill={K.gold} fontFamily="InterLocal">{left}</text>
    </svg>
    <div style={{fontFamily: KH, fontSize: 26, color: K.gold, marginTop: -4}}>ពេលគិត</div>
  </div>;
};

/** Pointer cursor that travels and presses. */
const Cursor: React.FC<{f: number; start: number; press: number; from: [number, number]; to: [number, number]}> = ({f, start, press, from, to}) => {
  if (f < start) return null;
  const t = ease(ramp(f, start, press));
  const x = from[0] + (to[0] - from[0]) * t, y = from[1] + (to[1] - from[1]) * t;
  const down = f >= press && f < press + 6 ? .82 : 1;
  const ring = ramp(f, press, press + 18);
  return <>
    {f >= press && <div style={{position: 'absolute', left: to[0] - 60 * ring, top: to[1] - 60 * ring, width: 120 * ring, height: 120 * ring, borderRadius: '50%', border: `4px solid ${K.lime}`, opacity: 1 - ring}} />}
    <svg style={{position: 'absolute', left: x - 6, top: y - 4, transform: `scale(${down})`}} width="54" height="64" viewBox="0 0 54 64">
      <path d="M4 3 L4 50 L17 38 L27 60 L36 56 L26 34 L44 34 Z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  </>;
};

/* ---------- presenter (transparent cutout, no card/shadow) ---------- */
const Presenter: React.FC<{f: number; pose: number; side: 'left' | 'right' | 'center'; since: number}> = ({f, pose, side, since}) => {
  const target = side === 'left' ? 20 : side === 'right' ? 640 : 330;
  const xs = target;
  const settle = ease(ramp(f, since, since + 12));
  const bob = Math.sin(f / 24) * 3;
  return <div style={{position: 'absolute', left: xs, top: 985, width: 420, height: 420, transform: `translateY(${bob + (1 - settle) * 10}px)`}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: `url("${staticFile(`presenter/${slug}/presenter-poses-v2.png`)}")`,
      backgroundSize: '300% 200%', backgroundPosition: `${(pose % 3) * 50}% ${Math.floor(pose / 3) * 100}%`, backgroundRepeat: 'no-repeat'}} />
  </div>;
};
const sideFor = (pose: number, scene: string): 'left' | 'right' | 'center' =>
  pose === 2 ? 'left' : pose === 3 ? 'right' : scene === 'title' || scene === 'recap' ? 'center' : 'right';

/* ---------- background ---------- */
const Backdrop: React.FC<{f: number; hue: string}> = ({f, hue}) => {
  const cols = 9, rows = 15;
  return <AbsoluteFill style={{background: `radial-gradient(1200px 900px at 50% 18%, ${hue} 0%, ${K.bg1} 38%, ${K.bg0} 100%)`}}>
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: .5}}>
      {Array.from({length: cols * rows}).map((_, i) => {
        const cx = (i % cols) * 124 + 44, cy = Math.floor(i / cols) * 128 + 50;
        const tw = .2 + .8 * Math.max(0, Math.sin(f / 30 + i * 1.7));
        return <rect key={i} x={cx} y={cy} width="34" height="14" rx="7" fill={K.lime} opacity={.04 + .06 * tw} />;
      })}
    </svg>
  </AbsoluteFill>;
};

/* ---------- scenes ---------- */
const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p01');
  const spot = ease(ramp(f, s, s + 26));
  const lines = ['Lesson 1.1', 'What Is an LLM?', 'Comparison Edition'];
  const p02 = at('p02');
  return <>
    <div style={{position: 'absolute', left: 540 - 520 * spot, top: 560 - 520 * spot, width: 1040 * spot, height: 1040 * spot, borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(198,244,50,0.20) 0%, rgba(198,244,50,0.05) 45%, rgba(0,0,0,0) 70%)'}} />
    <div style={{position: 'absolute', top: 250, left: 64, right: 64, textAlign: 'center'}}>
      {lines.map((l, i) => {
        const t = ease(ramp(f, s + 8 + i * 9, s + 22 + i * 9));
        return <div key={l} style={{fontFamily: FONT, fontWeight: 800, color: i === 1 ? K.ink : i === 0 ? K.lime : K.gold,
          fontSize: i === 1 ? 92 : 40, letterSpacing: i === 1 ? -1 : 3, opacity: t, transform: `translateY(${(1 - t) * 40}px)`, marginTop: i === 1 ? 10 : 18,
          textTransform: i === 1 ? 'none' : 'uppercase'}}>{l}</div>;
      })}
      <div style={{fontFamily: FONT, fontSize: 30, color: K.dim, marginTop: 18, opacity: ramp(f, s + 40, s + 55)}}>Build a Large Language Model (From Scratch) · §1.1 · pp. 2–3</div>
      <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800, color: K.cyan, marginTop: 44, opacity: ramp(f, s + 30, s + 46)}}>Large Language Model (LLM)</div>
      <div style={{display: 'flex', gap: 22, justifyContent: 'center', marginTop: 34}}>
        {['ទំហំគំរូ · Parameters', 'អត្ថបទសម្រាប់រៀន · Training Data'].map((w, i) => {
          const t = pop(f, p02 + 10 + i * 22);
          return <div key={w} style={{fontFamily: KH, fontSize: 30, padding: '14px 22px', borderRadius: 20, border: `2px solid ${i ? K.cyan : K.lime}`,
            color: i ? K.cyan : K.lime, transform: `scale(${f < p02 + 10 + i * 22 ? 0 : t})`}}>{w}</div>;
        })}
      </div>
    </div>
  </>;
};

const DefineScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p03'), p04 = at('p04');
  const portal = ease(ramp(f, s, s + 22));
  const verbs = ['ដំណើរការភាសា', 'បង្កើតអត្ថបទថ្មី', 'ឆ្លើយតប'];
  return <>
    <Heading f={f} start={s} en="Large Language Model (LLM)" kh="Deep Neural Network ដែលរៀនពីអត្ថបទយ៉ាងច្រើន" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, height: 520, clipPath: `circle(${portal * 80}% at 50% 50%)`}}>
      <Panel style={{height: '100%', boxSizing: 'border-box'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 20}}>
          <div style={{fontFamily: KH, fontSize: 30, padding: 18, borderRadius: 20, background: '#2b2160', width: 230, textAlign: 'center'}}>អត្ថបទដែលអ្នកផ្ញើ</div>
          <div style={{fontSize: 48, color: K.lime}}>→</div>
          <div style={{width: 230, height: 190, borderRadius: 26, border: `3px solid ${K.lime}`, display: 'grid', placeItems: 'center', position: 'relative'}}>
            <svg width="190" height="120" viewBox="0 0 190 120">
              {[0, 1, 2, 3].map(c => [0, 1, 2].map(r => <circle key={`${c}${r}`} cx={20 + c * 50} cy={20 + r * 40} r="9" fill={K.lime} opacity={.35 + .65 * Math.max(0, Math.sin(f / 9 - c))} />))}
              {[0, 1, 2].map(c => [0, 1, 2].map(r => [0, 1, 2].map(r2 => <line key={`${c}${r}${r2}`} x1={20 + c * 50} y1={20 + r * 40} x2={70 + c * 50} y2={20 + r2 * 40} stroke={K.lime} strokeWidth="1.5" opacity=".35" />)))}
            </svg>
            <div style={{position: 'absolute', bottom: 8, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: K.lime}}>LLM</div>
          </div>
          <div style={{fontSize: 48, color: K.lime}}>→</div>
          <div style={{fontFamily: KH, fontSize: 30, padding: 18, borderRadius: 20, background: '#173d3f', width: 230, textAlign: 'center', opacity: ramp(f, p04, p04 + 12)}}>អត្ថបទឆ្លើយតប</div>
        </div>
        <div style={{display: 'flex', gap: 16, justifyContent: 'center', marginTop: 54}}>
          {verbs.map((v, i) => {
            const st = p04 + i * 26;
            return <div key={v} style={{fontFamily: KH, fontSize: 32, padding: '12px 22px', borderRadius: 18, background: f >= st ? '#3a2d78' : 'transparent',
              border: `2px solid ${f >= st ? K.cyan : '#ffffff22'}`, color: f >= st ? K.ink : K.dim, transform: `scale(${f >= st ? .9 + .1 * pop(f, st) : .9})`}}>{v}</div>;
          })}
        </div>
        <div style={{fontFamily: FONT, fontSize: 26, color: K.dim, textAlign: 'center', marginTop: 40}}>Deep Neural Network · trained on massive text</div>
      </Panel>
    </div>
    <ReadCard f={f} start={at('h01')}>LLM រៀនពីអត្ថបទយ៉ាងច្រើន — ពេលខ្លះជាផ្នែកធំនៃអត្ថបទសាធារណៈលើ Internet។</ReadCard>
  </>;
};

const Dials: React.FC<{f: number; active: number; nudge?: number; cols?: number; rows?: number; size?: number}> = ({f, active, nudge = -1, cols = 5, rows = 4, size = 62}) =>
  <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 12, justifyContent: 'center'}}>
    {Array.from({length: cols * rows}).map((_, i) => {
      const base = (i * 47) % 360;
      const turn = active * Math.sin(f / 11 + i) * 70 + (nudge >= 0 ? ease(ramp(f, nudge, nudge + 20)) * (i % 3 === 0 ? 40 : -25) : 0);
      return <svg key={i} width={size} height={size} viewBox="0 0 62 62">
        <circle cx="31" cy="31" r="26" fill="#1c1640" stroke={active > .1 ? K.lime : '#ffffff40'} strokeWidth="3" />
        <line x1="31" y1="31" x2={31 + 19 * Math.cos(((base + turn) * Math.PI) / 180)} y2={31 + 19 * Math.sin(((base + turn) * Math.PI) / 180)} stroke={active > .1 ? K.lime : '#ffffff70'} strokeWidth="5" strokeLinecap="round" />
      </svg>;
    })}
  </div>;

const LargeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p05'), p06 = at('p06'), h02 = at('h02'), p08 = at('p08'), p09 = at('p09'), h03 = at('h03');
  const paramsOn = f >= p06 && f < p08 ? 1 : 0;
  const dataOn = f >= p08 && f < h03 ? 1 : 0;
  const cmp = f >= h03;
  const count = interpolate(f, [h02 + 6, h02 + 80], [10, 100], clamp);
  return <>
    <Heading f={f} start={s} en="What Does “Large” Mean in Large Language Model?" kh="Large = Parameters ច្រើន + Training Data ធំ" color={K.gold} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 470, display: 'flex', gap: 22, opacity: cmp ? 0 : 1}}>
      {/* Training Data */}
      <Panel glow={dataOn ? K.cyan : '#ffffff25'} style={{flex: 1, height: 470, boxSizing: 'border-box', position: 'relative', zIndex: 3, transform: `scale(${dataOn ? 1.03 : 1})`}}>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: K.cyan}}>Training Data</div>
        <div style={{fontFamily: KH, fontSize: 26, color: K.dim, marginTop: 4}}>អត្ថបទដែលគំរូអាន</div>
        <div style={{position: 'relative', height: 300, marginTop: 20}}>
          {Array.from({length: 7}).map((_, i) => {
            const st = p09 + i * 9;
            const fly = ease(ramp(f, st, st + 26));
            const x = 20 + (i % 3) * 60 + fly * 520, y = 10 + i * 18 - fly * 40;
            return <div key={i} style={{position: 'absolute', left: x, top: y, width: 110, height: 140, borderRadius: 10, background: '#efeaff',
              transform: `rotate(${(i % 2 ? 6 : -5) + fly * 25}deg) scale(${1 - fly * .4})`, opacity: f >= p08 ? 1 - fly * .9 : .55, padding: 12, boxSizing: 'border-box', zIndex: 5}}>
              {[0, 1, 2, 3, 4, 5].map(l => <div key={l} style={{height: 8, background: '#9b8fd1', borderRadius: 4, marginBottom: 10, width: `${60 + ((l * 13 + i * 7) % 40)}%`}} />)}
            </div>;
          })}
        </div>
      </Panel>
      {/* Parameters */}
      <Panel glow={paramsOn ? K.lime : '#ffffff25'} style={{flex: 1, height: 470, boxSizing: 'border-box', transform: `scale(${paramsOn ? 1.03 : 1})`}}>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: K.lime}}>Parameters</div>
        <div style={{fontFamily: KH, fontSize: 26, color: K.dim, marginTop: 4}}>តម្លៃដែលគំរូរៀន (learned values)</div>
        <div style={{marginTop: 26}}><Dials f={f} active={paramsOn || (f >= p09 && f < h03) ? 1 : 0} cols={4} rows={4} size={64} /></div>
      </Panel>
    </div>
    {f >= h02 && f < p08 && <div style={{position: 'absolute', ...cardBox(f), top: 975}}>
      <Panel glow={K.lime} style={{textAlign: 'center', padding: '18px 22px'}}>
        <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: K.lime}}>{Math.round(count)}{count >= 99.5 ? '+' : ''} billion</div>
        <div style={{fontFamily: KH, fontSize: 30, lineHeight: 1.55}}>LLM ប្រភេទនេះច្រើនមាន Parameters រាប់សិប ឬរាប់រយ billion</div>
      </Panel>
    </div>}
    {cmp && <div style={{position: 'absolute', left: 64, right: 64, top: 470}}>
      {[{c: K.cyan, en: 'Training Data', kh: 'អត្ថបទដែលគំរូ “អាន” ជាឧទាហរណ៍ — មកពីខាងក្រៅ', },
        {c: K.lime, en: 'Parameters', kh: 'តម្លៃដែលគំរូ “រៀន” ហើយរក្សាទុកខាងក្នុង — កែសម្រួលពេលបង្វឹក'}].map((r, i) => {
        const t = pop(f, h03 + i * 14);
        return <Panel key={r.en} glow={r.c} style={{marginBottom: 22, transform: `translateX(${(1 - t) * (i ? 900 : -900)}px)`}}>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: r.c}}>{r.en}</div>
          <div style={{fontFamily: KH, fontSize: 32, lineHeight: 1.6, marginTop: 6}}>{r.kh}</div>
        </Panel>;
      })}
      <div style={{fontFamily: KH, fontSize: 27, color: K.dim, textAlign: 'center', opacity: ramp(f, h03 + 40, h03 + 55)}}>ឧទាហរណ៍ប្រៀបធៀប (មិនមែនពីសៀវភៅ)៖ សៀវភៅដែលសិស្សអាន ≠ អ្វីដែលសិស្សចងចាំ</div>
    </div>}
  </>;
};

const CHOICES = [
  {w: 'បណ្ណាល័យ', p: .78}, {w: 'មិត្តភក្តិ', p: .52}, {w: 'ផ្ទះបាយ', p: .14}, {w: 'ពពក', p: .05},
];
const TokenScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p10'), p11 = at('p11'), h04 = at('h04'), h05 = at('h05'), p12 = at('p12'), p13 = at('p13'), p14 = at('p14'), h06 = at('h06');
  const chosen = f >= h05 + 22;
  const snap = chosen ? 1 + .12 * Math.sin(Math.PI * ramp(f, h05 + 22, h05 + 38)) : 1;
  const take = ease(ramp(f, s, s + 16));
  return <>
    <Heading f={f} start={s} en="Next-Token Prediction" kh="សាកទាយ៖ តើពាក្យអ្វីមកបន្ទាប់?" color={K.cyan} />
    {/* chat takeover window */}
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `translateY(${(1 - take) * 700}px)`}}>
      <Panel glow={K.cyan} style={{padding: '22px 26px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 22, color: K.dim}}>
          <span>● ● ●  LLM demo</span><span style={{fontFamily: KH, color: K.gold}}>ឧទាហរណ៍បង្ហាញ</span>
        </div>
        <div style={{fontFamily: KH, fontSize: 50, fontWeight: 700, margin: '22px 0 8px', lineHeight: 1.5}}>
          សិស្ស<span style={{color: f >= p13 ? K.gold : K.ink}}>ខ្ចីសៀវភៅ</span>ពី
          <span style={{display: 'inline-block', minWidth: 210, marginLeft: 12, color: K.lime, borderBottom: `4px solid ${chosen ? K.lime : K.ink}`,
            transform: `scale(${f >= p12 ? 1 + .08 * Math.sin(Math.PI * ramp(f, p12, p12 + 14)) : 1})`}}>
            {f >= p12 ? 'បណ្ណាល័យ' : (Math.floor(f / 15) % 2 ? '▌' : ' ')}</span>
        </div>
        {/* choices + illustrative bars */}
        <div style={{display: 'grid', gap: 12, marginTop: 14, opacity: f >= p11 ? 1 : 0}}>
          {CHOICES.map((c, i) => {
            const show = f >= p11 + i * 6;
            const bar = chosen ? ease(ramp(f, h05 + 26, h05 + 50)) * c.p : 0;
            const win = chosen && i === 0;
            return <div key={c.w} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: show ? (chosen && !win ? .6 : 1) : 0,
              transform: win ? `scale(${snap})` : 'none', transformOrigin: 'left center'}}>
              <div style={{width: 230, fontFamily: KH, fontSize: 34, padding: '8px 14px', borderRadius: 16, textAlign: 'center',
                border: `3px solid ${win ? K.lime : '#ffffff35'}`, background: win ? '#3b5410' : '#1a1440', color: win ? K.lime : K.ink}}>{win ? '✓ ' : ''}{c.w}</div>
              <div style={{flex: 1, height: 26, borderRadius: 13, background: '#ffffff12', overflow: 'hidden'}}>
                <div style={{width: `${bar * 100}%`, height: '100%', background: win ? K.lime : K.violet, borderRadius: 13}} />
              </div>
              <div style={{width: 44, fontFamily: FONT, fontSize: 30, color: K.dim}}>{!chosen && f >= h04 ? '?' : ''}</div>
            </div>;
          })}
        </div>
        <div style={{fontFamily: KH, fontSize: 24, color: K.dim, marginTop: 12, opacity: chosen ? 1 : 0}}>របារ = ឱកាសប្រៀបធៀបសម្រាប់បង្ហាញ (មិនមែនលេខពិត)</div>
      </Panel>
      <Cursor f={f} start={h05 - 4} press={h05 + 22} from={[860, 560]} to={[150, 162]} />
    </div>
    <ThinkRing f={f} start={h04} frames={ITEMS.find(i => i.id === 'h04')!.durationFrames} x={180} y={1010} />
    {/* reveal: training target */}
    {f >= p13 && f < h06 && <div style={{position: 'absolute', ...cardBox(f), top: 975}}>
      <Panel glow={K.gold} style={{padding: '18px 24px'}}>
        <Tag c={K.gold}>Training Data · Target</Tag>
        <div style={{fontFamily: KH, fontSize: 32, lineHeight: 1.6, marginTop: 8}}>… សិស្សខ្ចីសៀវភៅពី <span style={{background: K.lime, color: '#14102e', padding: '0 10px', borderRadius: 8}}>បណ្ណាល័យ</span> …</div>
        <div style={{fontFamily: KH, fontSize: 26, color: K.dim}}>ពាក្យបន្ទាប់ដែលមានក្នុងអត្ថបទ = ចម្លើយគោល</div>
        {f >= p14 && <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 10}}>
          <Dials f={f} active={0} nudge={p14} cols={6} rows={1} size={46} />
          <span style={{fontFamily: FONT, fontSize: 24, color: K.lime}}>Parameters adjust</span>
        </div>}
      </Panel>
    </div>}
    <ReadCard f={f} start={h06}>Next-word prediction ជាកិច្ចការសាមញ្ញ ប៉ុន្តែវាអាចបង្កើតគំរូដែលមានសមត្ថភាពខ្ពស់ — អ្នកស្រាវជ្រាវជាច្រើនភ្ញាក់ផ្អើល។</ReadCard>
  </>;
};

const AttentionScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p15'), p16 = at('p16'), p17 = at('p17');
  const zoom = ease(ramp(f, s, s + 18));
  const words = ['សិស្ស', 'ខ្ចី', 'សៀវភៅ', 'ពី', 'បណ្ណាល័យ'];
  const xs = [100, 260, 440, 600, 790];
  const beam = ease(ramp(f, p16 + 10, p16 + 50));
  const clue = f >= p17;
  return <>
    <Heading f={f} start={s} en="Transformer · Attention" kh="ផ្ដល់ទម្ងន់ច្រើនដល់ផ្នែកដែលពាក់ព័ន្ធ" color={K.violet} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 440, transform: `scale(${1.6 - .6 * zoom})`, opacity: zoom, transformOrigin: '50% 30%'}}>
      <Panel glow={K.violet} style={{height: 500, boxSizing: 'border-box', position: 'relative'}}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: K.violet}}>Transformer block</div>
        <svg width="890" height="300" viewBox="0 0 890 300" style={{position: 'absolute', left: 10, top: 90}}>
          {[1, 2].map(i => <path key={i} d={`M${xs[i]} 170 C ${xs[i]} 40, ${xs[4]} 40, ${xs[4]} 165`} fill="none" stroke={K.gold} strokeWidth={i === 2 ? 12 : 9}
            strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - beam} opacity={.9} />)}
          {[0, 3].map(i => <path key={i} d={`M${xs[i]} 170 C ${xs[i]} 110, ${xs[4]} 110, ${xs[4]} 165`} fill="none" stroke="#ffffff" strokeWidth={2}
            strokeDasharray="6 10" opacity={.25 * beam} />)}
        </svg>
        <div style={{position: 'absolute', left: 30, right: 30, top: 270, display: 'flex', justifyContent: 'space-between'}}>
          {words.map((w, i) => {
            const hot = clue && (i === 1 || i === 2);
            return <div key={w} style={{fontFamily: KH, fontSize: 36, fontWeight: 700, padding: '8px 14px', borderRadius: 14,
              background: i === 4 ? '#3b5410' : hot ? '#6b4a10' : '#1a1440', color: i === 4 ? K.lime : hot ? K.gold : f >= p16 && !hot && clue ? K.dim : K.ink,
              transform: `scale(${hot ? 1 + .06 * Math.sin(f / 6) : 1})`}}>{w}</div>;
          })}
        </div>
        <div style={{position: 'absolute', bottom: 26, left: 30, right: 30, fontFamily: KH, fontSize: 28, color: K.gold, opacity: clue ? 1 : 0}}>
          តម្រុយ៖ «ខ្ចី» + «សៀវភៅ» → «បណ្ណាល័យ» <span style={{color: K.dim, fontSize: 22}}>(ឧទាហរណ៍បង្ហាញ)</span></div>
      </Panel>
    </div>
  </>;
};

const RINGS = [
  {en: 'AI', c: K.cyan, r: 225, id: 'p18'},
  {en: 'Machine Learning', c: K.violet, r: 175, id: 'p19'},
  {en: 'Deep Learning', c: K.gold, r: 122, id: 'p21'},
  {en: 'LLM', c: K.lime, r: 66, id: 'p22'},
];
const HierarchyScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p18'), p20 = at('p20'), h07 = at('h07'), h08 = at('h08'), p21 = at('p21');
  const latest = [...RINGS].reverse().find(r => f >= at(r.id));
  const focus = latest ? RINGS.indexOf(latest) : 0;
  const zoom = 1 + focus * .06;
  return <>
    <Heading f={f} start={s} en="Where Do LLMs Fit in AI?" kh="AI ⊃ Machine Learning ⊃ Deep Learning ⊃ LLM" color={K.cyan} />
    <div style={{position: 'absolute', left: 540 - 230, top: 410, width: 460, height: 460, transform: `scale(${zoom})`}}>
      {RINGS.map((r, i) => {
        const st = at(r.id);
        const t = pop(f, st);
        if (f < st) return null;
        return <div key={r.en} style={{position: 'absolute', left: 230 - r.r, top: 230 - r.r, width: 2 * r.r, height: 2 * r.r, borderRadius: '50%',
          border: `4px solid ${r.c}`, background: i === focus ? `${r.c}22` : 'rgba(20,14,48,.55)', transform: `scale(${t})`, textAlign: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: i === 3 ? 32 : 24, fontWeight: 800, color: r.c, marginTop: i === 3 ? r.r - 22 : 12}}>{r.en}</div>
        </div>;
      })}
          </div>
    {/* spam filter paper cutouts */}
    {f >= p20 && f < h08 && <div style={{position: 'absolute', ...cardBox(f), top: 985}}>
      <Panel glow={K.violet} style={{padding: '16px 22px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          {[{t: 'Spam', c: K.coral, kh: 'សាររំខាន'}, {t: 'Not spam', c: K.lime, kh: 'សារធម្មតា'}].map((b, bi) => <div key={b.t} style={{width: 200, height: 150, border: `3px dashed ${b.c}`, borderRadius: 18, textAlign: 'center', paddingTop: 12, boxSizing: 'border-box'}}>
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: b.c}}>{b.t}</div><div style={{fontFamily: KH, fontSize: 24}}>{b.kh}</div>
          </div>)}
        </div>
        {Array.from({length: 4}).map((_, i) => {
          const st = p20 + 10 + i * 22;
          const t = ease(ramp(f, st, st + 18));
          const spam = i % 2 === 0;
          const x = 242 + (spam ? -158 : 158) * t;
          return <div key={i} style={{position: 'absolute', left: x, top: 100 + (i < 2 ? 0 : 10), width: 76, height: 50, background: '#efeaff', borderRadius: 8,
            transform: `rotate(${(1 - t) * (spam ? -10 : 10)}deg)`, opacity: f < st ? 0 : 1, display: 'grid', placeItems: 'center'}}>
            <svg width="60" height="40" viewBox="0 0 60 40"><rect x="2" y="2" width="56" height="36" rx="4" fill="none" stroke="#4a3d8f" strokeWidth="4"/><path d="M4 5 L30 24 L56 5" fill="none" stroke="#4a3d8f" strokeWidth="4"/></svg></div>;
        })}
      </Panel>
    </div>}
    {f < at('p19') && <ReadCard f={f} start={h07}>AI៖ បង្កើតម៉ាស៊ីនដែលធ្វើកិច្ចការត្រូវការបញ្ញាដូចមនុស្ស — យល់ភាសា ស្គាល់លំនាំ និងសម្រេចចិត្ត។</ReadCard>}
    {f >= h08 && f < p21 && <ReadCard f={f} start={h08}>Machine Learning រៀនពីទិន្នន័យ ដោយមិនចាំបាច់សរសេរច្បាប់ផ្ទាល់។ Spam Filter កាត់បន្ថយកំហុសលើ Training Dataset រួចចាត់ថ្នាក់អ៊ីមែលថ្មី។</ReadCard>}
    {f >= p21 && <div style={{position: 'absolute', ...cardBox(f), top: 1010, fontFamily: KH, fontSize: 30, lineHeight: 1.6, color: K.gold}}>Deep Learning = Neural Network មាន 3 ស្រទាប់ ឬច្រើនជាង</div>}
  </>;
};

const FeaturesScene: React.FC<{f: number}> = ({f}) => {
  const s = at('h09');
  const feats = ['“prize” · “win” · “free”', 'ចំនួន “!!!”', 'ALL CAPS', 'Link គួរឱ្យសង្ស័យ'];
  return <>
    <Heading f={f} start={s} en="Manual Features vs. Learned Features" kh="Traditional Machine Learning ⟷ Deep Learning" color={K.gold} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 440, display: 'flex', gap: 22}}>
      <Panel glow={K.violet} style={{flex: 1, minHeight: 520}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: K.violet}}>Traditional ML</div>
        <div style={{fontFamily: KH, fontSize: 26, color: K.dim, margin: '4px 0 14px'}}>អ្នកជំនាញជ្រើស Features ដោយដៃ</div>
        {feats.map((x, i) => {
          const st = s + 8 + i * 14;
          return <div key={x} style={{fontFamily: KH, fontSize: 27, padding: '9px 12px', marginBottom: 10, borderRadius: 12, background: '#1a1440',
            border: `2px solid ${f >= st ? K.violet : '#ffffff20'}`, opacity: f >= st ? 1 : .2}}>{f >= st ? '→ ' : ''}{x}</div>;
        })}
      </Panel>
      <Panel glow={K.lime} style={{flex: 1, minHeight: 520, opacity: ramp(f, s + 70, s + 86)}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: K.lime}}>Deep Learning</div>
        <div style={{fontFamily: KH, fontSize: 26, color: K.dim, margin: '4px 0 14px'}}>មិនត្រូវការ Manual Feature Extraction</div>
        <div style={{marginTop: 20}}><Dials f={f} active={1} cols={3} rows={3} size={70} /></div>
        <div style={{fontFamily: KH, fontSize: 26, marginTop: 18, color: K.lime}}>រៀនលំនាំពីទិន្នន័យដោយខ្លួនឯង</div>
      </Panel>
    </div>
    <div style={{position: 'absolute', left: 64, right: 64, top: 1000, fontFamily: KH, fontSize: 24, color: K.dim, textAlign: 'center'}}>អានលើអេក្រង់ · ឧទាហរណ៍ Spam ពី §1.1</div>
  </>;
};

const GenAIScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p23'), p24 = at('p24'), h10 = at('h10'), p25 = at('p25');
  const cover = ease(ramp(f, s, s + 20));
  const others = ['Rule-based systems', 'Genetic algorithms', 'Expert systems', 'Fuzzy logic', 'Symbolic reasoning'];
  return <>
    <div style={{position: 'absolute', top: 190, left: 64, right: 64, transform: `scale(${1.25 - .25 * cover})`, opacity: cover, transformOrigin: 'left top'}}>
      <div style={{fontFamily: FONT, fontSize: 26, letterSpacing: 6, color: K.coral, fontWeight: 800}}>LLM GENERATES TEXT →</div>
      <div style={{fontFamily: FONT, fontSize: 96, lineHeight: 1, fontWeight: 800, color: K.ink}}>Generative AI</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: K.coral}}>(GenAI)</div>
    </div>
    <div style={{position: 'absolute', left: 64, right: 64, top: 520, display: 'flex', gap: 22}}>
      <Panel glow={f >= p24 && f < p25 ? K.coral : '#ffffff25'} style={{flex: 1, opacity: f >= p24 ? 1 : 0}}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: K.coral}}>Rules</div>
        <div style={{fontFamily: 'monospace', fontSize: 25, lineHeight: 1.6, marginTop: 10, color: K.ink}}>IF “free” in email<br />THEN spam</div>
        <div style={{fontFamily: KH, fontSize: 24, color: K.dim, marginTop: 8}}>មនុស្សសរសេរច្បាប់</div>
      </Panel>
      <Panel glow={f >= p25 ? K.lime : '#ffffff25'} style={{flex: 1, opacity: f >= p25 ? 1 : .15}}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: K.lime}}>Learn from data</div>
        <div style={{marginTop: 12}}><Dials f={f} active={f >= p25 ? 1 : 0} cols={4} rows={2} size={50} /></div>
        <div style={{fontFamily: KH, fontSize: 24, color: K.dim, marginTop: 8}}>រៀនលំនាំពីទិន្នន័យ</div>
      </Panel>
    </div>
    {f >= h10 && <div style={{position: 'absolute', ...cardBox(f), top: 940}}>
      <Panel glow={K.gold} style={{padding: '16px 22px'}}>
        <Tag c={K.gold}>អានលើអេក្រង់ · Read</Tag>
        <div style={{fontFamily: KH, fontSize: 27, margin: '8px 0'}}>AI ក៏រួមមានវិធីផ្សេងទៀតដែរ៖</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>
          {others.map((o, i) => <span key={o} style={{fontFamily: FONT, fontSize: 24, padding: '6px 14px', borderRadius: 12, border: `2px solid ${K.gold}`,
            opacity: f >= h10 + i * 8 ? 1 : 0, transform: `translateY(${f >= h10 + i * 8 ? 0 : 20}px)`}}>{o}</span>)}
        </div>
      </Panel>
    </div>}
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p26'), h11 = at('h11'), h12 = at('h12');
  const rows = [
    {en: 'Many Parameters', kh: 'តម្លៃដែលគំរូរៀន (learned values) — រាប់សិប ឬរាប់រយ billion', c: K.lime},
    {en: 'Large Training Data', kh: 'អត្ថបទយ៉ាងច្រើនដែលគំរូអានដើម្បីរៀន', c: K.cyan},
  ];
  return <>
    <Heading f={f} start={s} en="Quick Check" kh="ក្នុងឈ្មោះ Large Language Model តើ Large សំដៅលើអ្វីខ្លះ?" color={K.lime} />
    <ThinkRing f={f} start={h11} frames={ITEMS.find(i => i.id === 'h11')!.durationFrames} x={465} y={520} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 520}}>
      {rows.map((r, i) => {
        const st = h12 + i * 22;
        if (f < st) return null;
        const t = pop(f, st);
        return <Panel key={r.en} glow={r.c} style={{marginBottom: 24, display: 'flex', gap: 22, alignItems: 'center', transform: `scale(${.85 + .15 * t})`, opacity: t}}>
          <div style={{width: 74, height: 74, borderRadius: 20, background: r.c, color: '#14102e', fontSize: 50, fontWeight: 800, display: 'grid', placeItems: 'center',
            transform: `scale(${pop(f, st + 6)})`}}>✓</div>
          <div><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: r.c}}>{r.en}</div>
            <div style={{fontFamily: KH, fontSize: 28, lineHeight: 1.55}}>{r.kh}</div></div>
        </Panel>;
      })}
      <div style={{fontFamily: FONT, fontSize: 28, color: K.dim, textAlign: 'center', opacity: ramp(f, h12 + 60, h12 + 75)}}>Next: Lesson 1.2 · Applications of LLMs</div>
    </div>
  </>;
};

const SCENES: Record<string, React.FC<{f: number}>> = {
  title: TitleScene, define: DefineScene, large: LargeScene, token: TokenScene, attention: AttentionScene,
  hierarchy: HierarchyScene, features: FeaturesScene, genai: GenAIScene, recap: RecapScene,
};
const HUES: Record<string, string> = {title: '#3b2a7a', define: '#33256e', large: '#4a3a1c', token: '#163f52', attention: '#3d2a6e',
  hierarchy: '#1d3c5a', features: '#4a3a1c', genai: '#57203a', recap: '#2d4a14'};

export const Lesson11WhatIsAnLLMComparison: React.FC = () => {
  loadFonts();
  const f = useCurrentFrame();
  const {durationInFrames: total} = useVideoConfig();
  const idx = Math.max(0, ITEMS.findIndex((it, i) => f >= it.startFrame && (i === ITEMS.length - 1 || f < ITEMS[i + 1].startFrame)));
  const item = ITEMS[idx];
  const sceneStart = ITEMS.find(i => i.scene === item.scene)!.startFrame;
  const Scene = SCENES[item.scene];
  const cut = ramp(f, sceneStart, sceneStart + 10);
  const speaking = item.kind === 'say' && f < item.startFrame + (item.speechFrames ?? 0);
  const caption = speaking ? item.text : '';
  const holdLabel = item.kind === 'hold' ? (item.effect.includes('think') ? 'ពេលគិត · Think' : item.effect.includes('selection') ? 'ជ្រើសរើស · Select' : item.effect.includes('checklist') ? 'ចម្លើយ · Answer' : 'អានលើអេក្រង់ · Read') : '';
  return <AbsoluteFill style={{color: K.ink, fontFamily: KH, overflow: 'hidden'}}>
    <Backdrop f={f} hue={HUES[item.scene]} />
    <AbsoluteFill style={{opacity: cut}}><Scene f={f} /></AbsoluteFill>
    <Presenter f={f} pose={item.pose} side={sideFor(item.pose, item.scene)} since={item.startFrame} />
    {/* stable caption area */}
    <div style={{position: 'absolute', left: 64, right: 64, top: 1420, minHeight: 150, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {caption ? <div style={{background: 'rgba(10,8,28,0.93)', border: `2px solid ${K.line}`, borderRadius: 24, padding: '18px 28px', fontFamily: KH,
        fontSize: 38, lineHeight: 1.62, textAlign: 'center', fontWeight: 500}}>{caption}</div>
        : holdLabel ? <div style={{fontFamily: KH, fontSize: 28, color: K.gold, opacity: .85}}>{holdLabel}</div> : null}
    </div>
    <div style={{position: 'absolute', left: 64, top: 112, fontFamily: FONT, fontSize: 22, letterSpacing: 3, color: K.dim, fontWeight: 800}}>LESSON 1.1 · WHAT IS AN LLM? · COMPARISON EDITION</div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)} />
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={(af) => .07 * Math.min(1, af / 30, Math.max(0, total - af) / 45)} />
  </AbsoluteFill>;
};
