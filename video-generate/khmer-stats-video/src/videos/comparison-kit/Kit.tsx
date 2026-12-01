import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFonts} from '../../fonts';
import {LiveCaption, wordTiming} from './LiveCaption';

/**
 * Comparison-edition kit (VIDEO-METHOD.md). Timeline-driven building blocks shared by the
 * *-comparison lesson editions: measured items (say/hold), presenter placement by pose,
 * side cards opposite the presenter, think rings, cursor selection, quiz, checklist, captions.
 */
export type Item = {id: string; kind: string; scene: string; pose: number; startFrame: number; durationFrames: number; speechFrames?: number; text: string; effect: string;
  speechRuns?: number[][]; env?: number[]};   // written by `vp.py assemble` (2026-11-23+); used by <Shell live />
export type Timeline = {durationInFrames: number; items: Item[]};
export type Theme = {
  bg0: string; bg1: string; ink: string; dim: string; a1: string; a2: string; a3: string; gold: string; coral: string;
  panel: string; line: string; motif: 'tokens' | 'grid' | 'dots' | 'rails' | 'hex' | 'waves' | 'paper' | 'dashes' | 'rings';
  paperInk?: boolean;
};
export const FONT = "'InterLocal', 'NotoKhmerLocal', sans-serif";
export const KH = "'NotoKhmerLocal', 'InterLocal', sans-serif";
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
export const ease = (t: number) => 1 - (1 - t) ** 3;
export const pop = (f: number, start: number) => spring({frame: f - start, fps: 30, config: {damping: 13, stiffness: 140}});
export type Side = 'left' | 'right' | 'center';
export const sideFor = (pose: number, scene: string): Side =>
  pose === 2 ? 'left' : pose === 3 ? 'right' : pose !== 4 && (scene === 'title' || scene === 'recap') ? 'center' : 'right';

export const makeKit = (timeline: Timeline, T: Theme, slug: string) => {
  const ITEMS = timeline.items;
  const at = (id: string) => {
    const it = ITEMS.find(i => i.id === id);
    if (!it) throw new Error(`missing item ${id}`);
    return it.startFrame;
  };
  const dur = (id: string) => ITEMS.find(i => i.id === id)!.durationFrames;
  const itemAt = (f: number) => {
    let cur = ITEMS[0];
    for (const it of ITEMS) if (f >= it.startFrame) cur = it;
    return cur;
  };
  const cardBox = (f: number): React.CSSProperties => {
    const it = itemAt(f);
    const side = sideFor(it.pose, it.scene);
    return side === 'left' ? {left: 456, width: 560} : side === 'right' ? {left: 64, width: 560} : {left: 64, width: 952};
  };

  const Panel: React.FC<{style?: React.CSSProperties; children?: React.ReactNode; glow?: string}> = ({style, children, glow = T.line}) =>
    <div style={{background: T.panel, border: `2px solid ${glow}`, borderRadius: 28, padding: '24px 28px', ...style}}>{children}</div>;

  const Tag: React.FC<{c?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({c = T.a1, children, style}) =>
    <span style={{display: 'inline-block', padding: '5px 15px', borderRadius: 999, border: `2px solid ${c}`, color: c, fontSize: 23, fontWeight: 800, fontFamily: KH, ...style}}>{children}</span>;

  const Heading: React.FC<{f: number; start: number; en: string; kh?: string; color?: string}> = ({f, start, en, kh, color = T.a1}) => {
    const t = ease(ramp(f, start, start + 14));
    return <div style={{position: 'absolute', top: 178, left: 64, right: 64, opacity: t, transform: `translateY(${(1 - t) * -24}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 50, lineHeight: 1.18, fontWeight: 800, color}}>{en}</div>
      {kh && <div style={{fontFamily: KH, fontSize: 31, lineHeight: 1.6, color: T.ink, marginTop: 8}}>{kh}</div>}
    </div>;
  };

  const ReadCard: React.FC<{f: number; start: number; end?: number; label?: string; children: React.ReactNode; top?: number}> =
    ({f, start, end, label = 'អានលើអេក្រង់ · Read', children, top = 975}) => {
      if (f < start || (end !== undefined && f >= end)) return null;
      const t = pop(f, start);
      return <div style={{position: 'absolute', ...cardBox(f), top, transform: `translateX(${(1 - t) * 1080}px)`}}>
        <Panel glow={T.gold} style={{padding: '18px 24px'}}>
          <Tag c={T.gold}>{label}</Tag>
          <div style={{fontFamily: KH, fontSize: 30, lineHeight: 1.6, marginTop: 10, color: T.ink}}>{children}</div>
        </Panel>
      </div>;
    };

  const ThinkRing: React.FC<{f: number; id: string; x: number; y: number}> = ({f, id, x, y}) => {
    const start = at(id), frames = dur(id);
    if (f < start || f >= start + frames) return null;
    const p = ramp(f, start, start + frames);
    const left = Math.max(1, Math.ceil(3 * (1 - p)));
    const C = 2 * Math.PI * 62;
    return <div style={{position: 'absolute', left: x, top: y, width: 150, textAlign: 'center'}}>
      <svg width="150" height="150" viewBox="0 0 150 150">
        <circle cx="75" cy="75" r="62" stroke="#ffffff22" strokeWidth="12" fill="none" />
        <circle cx="75" cy="75" r="62" stroke={T.gold} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * p} transform="rotate(-90 75 75)" />
        <text x="75" y="92" textAnchor="middle" fontSize="54" fontWeight="800" fill={T.gold} fontFamily="InterLocal">{left}</text>
      </svg>
      <div style={{fontFamily: KH, fontSize: 26, color: T.gold, marginTop: -4}}>ពេលគិត</div>
    </div>;
  };

  const Cursor: React.FC<{f: number; start: number; press: number; from: [number, number]; to: [number, number]}> = ({f, start, press, from, to}) => {
    if (f < start) return null;
    const t = ease(ramp(f, start, press));
    const x = from[0] + (to[0] - from[0]) * t, y = from[1] + (to[1] - from[1]) * t;
    const down = f >= press && f < press + 6 ? .82 : 1;
    const ring = ramp(f, press, press + 18);
    return <>
      {f >= press && <div style={{position: 'absolute', left: to[0] - 60 * ring, top: to[1] - 60 * ring, width: 120 * ring, height: 120 * ring, borderRadius: '50%', border: `4px solid ${T.a1}`, opacity: 1 - ring}} />}
      <svg style={{position: 'absolute', left: x - 6, top: y - 4, transform: `scale(${down})`}} width="54" height="64" viewBox="0 0 54 64">
        <path d="M4 3 L4 50 L17 38 L27 60 L36 56 L26 34 L44 34 Z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    </>;
  };

  /** Viewer-prediction quiz: options -> think hold (ring) -> cursor press + snap zoom -> reveal. */
  const Quiz: React.FC<{f: number; top?: number; prompt: React.ReactNode; promptH?: number; options: string[]; correct: number;
    showAt: number; thinkId: string; selectId: string; revealAt: number; note?: React.ReactNode; label?: string; mono?: boolean; why?: React.ReactNode; snapScale?: number}> =
    ({f, top = 430, prompt, promptH = 96, options, correct, showAt, thinkId, selectId, revealAt, note, label = 'ទាយមើល · Predict', mono, why, snapScale = .1}) => {
      const sel = at(selectId), press = sel + 22;
      const chosen = f >= press;
      const snap = chosen ? 1 + snapScale * Math.sin(Math.PI * ramp(f, press, press + 16)) : 1;
      const rowY = (i: number) => 24 + 40 + promptH + i * 76 + 30;
      return <div style={{position: 'absolute', left: 64, right: 64, top}}>
        <Panel glow={T.a2} style={{position: 'relative'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 40}}>
            <Tag c={T.a2}>{label}</Tag>{f >= at(thinkId) && !chosen && <span style={{fontFamily: KH, fontSize: 24, color: T.gold}}>ជ្រើសចម្លើយមួយ…</span>}
          </div>
          <div style={{height: promptH, display: 'flex', alignItems: 'center', fontFamily: KH, fontSize: 40, fontWeight: 700, color: T.ink}}>{prompt}</div>
          {options.map((o, i) => {
            const show = f >= showAt + i * 6;
            const win = chosen && i === correct;
            return <div key={o} style={{height: 64, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 14, opacity: show ? (chosen && !win ? .45 : 1) : 0,
              transform: `translateX(${show ? 0 : 40}px) scale(${win ? snap : 1})`, transformOrigin: 'left center'}}>
              <div style={{width: 46, height: 46, borderRadius: 12, display: 'grid', placeItems: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 24,
                background: win ? T.a1 : '#ffffff14', color: win ? T.bg0 : T.dim}}>{win ? '✓' : String.fromCharCode(65 + i)}</div>
              <div style={{flex: 1, fontFamily: mono ? 'monospace' : KH, fontSize: mono ? 32 : 32, padding: '8px 16px', borderRadius: 14,
                border: `3px solid ${win ? T.a1 : '#ffffff30'}`, background: win ? `${T.a1}33` : '#ffffff08', color: win ? T.a1 : T.ink}}>{o}</div>
            </div>;
          })}
          {f >= revealAt && why && <div style={{fontFamily: KH, fontSize: 27, color: T.a1, lineHeight: 1.55, marginTop: 4, opacity: ramp(f, revealAt, revealAt + 12)}}>{why}</div>}
          {note && <div style={{fontFamily: KH, fontSize: 22, color: T.dim, marginTop: 6}}>{note}</div>}
          <Cursor f={f} start={sel - 4} press={press} from={[860, rowY(options.length - 1) + 160]} to={[120, rowY(correct)]} />
        </Panel>
      </div>;
    };

  const Checklist: React.FC<{f: number; start: number; rows: {en: string; kh: string; c?: string}[]; top?: number; gap?: number}> = ({f, start, rows, top = 470, gap = 18}) =>
    <div style={{position: 'absolute', left: 64, right: 64, top, display: rows.length > 4 ? 'grid' : 'block', gridTemplateColumns: '1fr 1fr', columnGap: 16}}>
      {rows.map((r, i) => {
        const st = start + i * gap;
        if (f < st) return null;
        const t = pop(f, st), c = r.c ?? [T.a1, T.a2, T.a3, T.gold][i % 4];
        return <Panel key={r.en} glow={c} style={{marginBottom: 16, display: 'flex', gap: 20, alignItems: 'center', padding: '16px 22px', transform: `scale(${.85 + .15 * t})`, opacity: t}}>
          <div style={{width: rows.length > 4 ? 48 : 62, height: rows.length > 4 ? 48 : 62, flex: 'none', borderRadius: 16, background: c, color: T.bg0, fontSize: 40, fontWeight: 800, display: 'grid', placeItems: 'center', transform: `scale(${pop(f, st + 6)})`}}>✓</div>
          <div><div style={{fontFamily: FONT, fontSize: rows.length > 4 ? 26 : 32, fontWeight: 800, color: c, lineHeight: 1.2}}>{r.en}</div>
            <div style={{fontFamily: KH, fontSize: rows.length > 4 ? 23 : 26, lineHeight: 1.5, color: T.ink}}>{r.kh}</div></div>
        </Panel>;
      })}
    </div>;

  const Backdrop: React.FC<{f: number; hue: string}> = ({f, hue}) => {
    const g = `radial-gradient(1200px 900px at 50% 18%, ${hue} 0%, ${T.bg1} 40%, ${T.bg0} 100%)`;
    const m = T.motif;
    return <AbsoluteFill style={{background: g}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: .55}}>
        {m === 'tokens' && Array.from({length: 135}).map((_, i) => <rect key={i} x={(i % 9) * 124 + 44} y={Math.floor(i / 9) * 128 + 50} width="34" height="14" rx="7" fill={T.a1} opacity={.04 + .06 * Math.max(0, Math.sin(f / 30 + i * 1.7))} />)}
        {m === 'grid' && Array.from({length: 40}).map((_, i) => i < 20
          ? <line key={i} x1={i * 56} y1="0" x2={i * 56} y2="1920" stroke={T.a1} strokeWidth="1" opacity=".07" />
          : <line key={i} x1="0" y1={(i - 20) * 100 + (f % 100)} x2="1080" y2={(i - 20) * 100 + (f % 100)} stroke={T.a1} strokeWidth="1" opacity=".07" />)}
        {m === 'dots' && Array.from({length: 160}).map((_, i) => <circle key={i} cx={(i % 10) * 112 + 40} cy={Math.floor(i / 10) * 122 + 40} r={3 + 2 * Math.max(0, Math.sin(f / 25 + i))} fill={T.a2} opacity=".12" />)}
        {m === 'rails' && Array.from({length: 9}).map((_, i) => <path key={i} d={`M0 ${200 + i * 200} C 360 ${140 + i * 200}, 720 ${260 + i * 200}, 1080 ${200 + i * 200}`} stroke={i % 2 ? T.a1 : T.a2} strokeWidth="3" fill="none" strokeDasharray="14 18" strokeDashoffset={-f * 2} opacity=".14" />)}
        {m === 'hex' && Array.from({length: 96}).map((_, i) => { const c = i % 8, r = Math.floor(i / 8); const x = c * 140 + (r % 2) * 70 + 20, y = r * 120 + 40;
          return <polygon key={i} points={`${x},${y + 30} ${x + 26},${y + 15} ${x + 52},${y + 30} ${x + 52},${y + 60} ${x + 26},${y + 75} ${x},${y + 60}`} fill="none" stroke={T.a3} strokeWidth="2" opacity={.05 + .08 * Math.max(0, Math.sin(f / 35 + i))} />; })}
        {m === 'waves' && Array.from({length: 12}).map((_, i) => <path key={i} d={Array.from({length: 28}).map((__, k) => `${k ? 'L' : 'M'}${k * 40} ${160 * i + 60 + 18 * Math.sin(k / 3 + f / 20 + i)}`).join(' ')} stroke={T.a2} strokeWidth="2" fill="none" opacity=".12" />)}
        {m === 'dashes' && Array.from({length: 110}).map((_, i) => { const x = (i * 97) % 1080, y = ((i * 173) % 1920 + f * (1 + i % 3)) % 1920;
          return <line key={i} x1={x} y1={y} x2={x + 26} y2={y - 26} stroke={i % 2 ? T.a1 : T.a2} strokeWidth="4" strokeLinecap="round" opacity=".12" />; })}
        {m === 'rings' && Array.from({length: 8}).map((_, i) => <circle key={i} cx="540" cy="700" r={(i * 150 + f * 1.5) % 1200} fill="none" stroke={i % 2 ? T.a1 : T.a3} strokeWidth="2" opacity=".1" />)}
        {m === 'paper' && Array.from({length: 48}).map((_, i) => <line key={i} x1="0" y1={i * 40} x2="1080" y2={i * 40} stroke={T.a3} strokeWidth="1" opacity=".08" />)}
      </svg>
    </AbsoluteFill>;
  };

  const Presenter: React.FC<{f: number; pose: number; side: Side; since: number}> = ({f, pose, side, since}) => {
    const x = side === 'left' ? 20 : side === 'right' ? 640 : 330;
    const settle = ease(ramp(f, since, since + 12));
    return <div style={{position: 'absolute', left: x, top: 985, width: 420, height: 420, transform: `translateY(${Math.sin(f / 24) * 3 + (1 - settle) * 10}px)`}}>
      {/* <Img> is awaited by Remotion before each frame renders (a CSS background-image is not). */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img src={staticFile(`presenter/${slug}/presenter-poses-v2.png`)} style={{position: 'absolute', width: '300%', height: '200%', maxWidth: 'none',
          left: `${-(pose % 3) * 100}%`, top: `${-Math.floor(pose / 3) * 100}%`}} />
      </div>
    </div>;
  };

  /**
   * Live presenter (opt-in with <Shell live />). Uses only the saved pose photos, never warps the face:
   *  - gesture beats: on long explaining lines (poses 0/1/5) the pose changes at each sentence, with a short crossfade;
   *  - camera editing: consecutive lines alternate medium shot / close-up / slow push-in (like a multi-camera edit);
   *  - speech-reactive body motion from the line's loudness (item.env) and a small nod on each English term;
   *  - the presenter glides when changing side instead of jumping.
   */
  const NEUTRAL = [1, 5, 0];
  const poseState = (idx: number, f: number): {pose: number; since: number; prev: number} => {
    const it = ITEMS[idx];
    const prevItem = idx > 0 ? ITEMS[idx - 1] : undefined;
    const prevEnd = prevItem ? poseState(idx - 1, it.startFrame - 1).pose : it.pose;
    const n = NEUTRAL.indexOf(it.pose);
    if (n < 0 || (it.kind !== 'say' && it.kind !== 'line') || (it.speechFrames ?? 0) < 120) return {pose: it.pose, since: it.startFrame, prev: prevEnd};
    const toks = wordTiming(it);
    const starts = toks.filter((t, i) => i > 0 && toks[i - 1].strong && t.start - it.startFrame > 45).map(t => t.start);
    let k = 0;
    for (const s of starts) if (f >= s) k++;
    const pose = NEUTRAL[(n + k) % 3];
    return k === 0 ? {pose, since: it.startFrame, prev: prevEnd} : {pose, since: starts[k - 1], prev: NEUTRAL[(n + k - 1) % 3]};
  };
  const LivePresenter: React.FC<{f: number}> = ({f}) => {
    const item = itemAt(f), idx = ITEMS.indexOf(item);
    const side = sideFor(item.pose, item.scene);
    const prevSide = idx > 0 ? sideFor(ITEMS[idx - 1].pose, ITEMS[idx - 1].scene) : side;
    const X = {left: 20, right: 640, center: 330};
    const glide = ease(ramp(f, item.startFrame, item.startFrame + 14));
    const x = X[prevSide] + (X[side] - X[prevSide]) * glide;
    const {pose, since, prev} = poseState(idx, f);
    const fade = ramp(f, since, since + 6);
    const local = f - item.startFrame;
    const env = item.env ?? [];
    const amp = env.length ? ((env[local] ?? 0) + (env[local - 1] ?? 0) + (env[local - 2] ?? 0)) / 27 : 0;
    const speaking = (item.kind === 'say' || item.kind === 'line') && local < (item.speechFrames ?? 0);
    const nodTok = speaking ? wordTiming(item).find(t => t.latin && f >= t.start && f < t.start + 10) : undefined;
    const nod = nodTok ? Math.sin(Math.PI * (f - nodTok.start) / 10) * 4 : 0;
    const centred = item.scene === 'title' || item.scene === 'recap' || side === 'center';
    const shot = centred ? 0 : idx % 3;                       // 0 medium · 1 close-up · 2 slow push-in
    const zoom = shot === 1 ? 1.32 : shot === 2 ? 1.04 + .08 * ramp(f, item.startFrame, item.startFrame + item.durationFrames) : 1;
    const sheet = staticFile(`presenter/${slug}/presenter-poses-v2.png`);
    const layer = (p: number, o: number) => <Img src={sheet} style={{position: 'absolute', width: '300%', height: '200%', maxWidth: 'none', opacity: o,
      left: `${-(p % 3) * 100}%`, top: `${-Math.floor(p / 3) * 100}%`}} />;
    return <div style={{position: 'absolute', left: x, top: 985, width: 420, height: 420,
      transform: `translateY(${Math.sin(f / 24) * 2 - amp * 5 + nod}px)`}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom * (1 + amp * .012)})`, transformOrigin: '50% 24%'}}>
          {fade < 1 && prev !== pose && layer(prev, 1)}
          {layer(pose, prev !== pose ? fade : 1)}
        </div>
      </div>
    </div>;
  };

  const Shell: React.FC<{scenes: Record<string, React.FC<{f: number}>>; hues: Record<string, string>; topLabel: string; music?: boolean; live?: boolean; captionBudget?: number}> = ({scenes, hues, topLabel, music = true, live = true, captionBudget}) => {
    loadFonts();
    const f = useCurrentFrame();
    const {durationInFrames: total} = useVideoConfig();
    const item = itemAt(f);
    const sceneStart = ITEMS.find(i => i.scene === item.scene)!.startFrame;
    const Scene = scenes[item.scene];
    const cut = ramp(f, sceneStart, sceneStart + 10);
    // 'line' = planned narration shown as a timed Khmer reading caption (draft edition awaiting authorized-voice synthesis).
    const speaking = (item.kind === 'say' || item.kind === 'line') && f < item.startFrame + (item.speechFrames ?? 0);
    const e = item.effect;
    const holdLabel = item.kind === 'hold' ? (e.includes('think') ? 'ពេលគិត · Think' : e.includes('select') ? 'ជ្រើសរើស · Select' : e.includes('checklist') || e.includes('answer') ? 'ចម្លើយ · Answer' : e.includes('trace') ? 'តាមដាន · Trace' : 'អានលើអេក្រង់ · Read') : '';
    return <AbsoluteFill style={{color: T.ink, fontFamily: KH, overflow: 'hidden'}}>
      <Backdrop f={f} hue={hues[item.scene] ?? T.bg1} />
      <AbsoluteFill style={{opacity: cut}}>{Scene ? <Scene f={f} /> : null}</AbsoluteFill>
      {live ? <LivePresenter f={f} /> : <Presenter f={f} pose={item.pose} side={sideFor(item.pose, item.scene)} since={item.startFrame} />}
      <div style={{position: 'absolute', left: 64, right: 64, top: 1420, minHeight: 150, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {speaking && live ? <LiveCaption f={f} it={item} accent={T.a1} gold={T.gold} line={T.line} khFont={KH} enFont={FONT} budget={captionBudget} />
          : speaking ? <div style={{background: 'rgba(8,8,20,0.93)', border: `2px solid ${T.line}`, borderRadius: 24, padding: '18px 28px', fontFamily: KH,
          fontSize: item.kind === 'line' && item.text.length > 70 ? 33 : 37, lineHeight: 1.62, textAlign: 'center', fontWeight: 500, color: '#f7f7ff'}}>{item.text}</div>
          : holdLabel ? <div style={{fontFamily: KH, fontSize: 28, color: T.gold, opacity: .9}}>{holdLabel}</div> : null}
      </div>
      <div style={{position: 'absolute', left: 64, top: 112, fontFamily: FONT, fontSize: 22, letterSpacing: 3, color: T.dim, fontWeight: 800}}>{topLabel}</div>
      <Audio src={staticFile(`audio/${slug}/narration.wav`)} />
      {music && <Audio loop src={staticFile('audio/music-bed.mp3')} volume={(af) => .07 * Math.min(1, af / 30, Math.max(0, total - af) / 45)} />}
    </AbsoluteFill>;
  };

  /** Title card shared pattern: spotlight studio reveal + staggered headline lines. */
  const Title: React.FC<{f: number; lesson: string; title: string; sub: string; chips?: string[]; chipsAt?: number; edition?: string}> = ({f, lesson, title, sub, chips = [], chipsAt, edition = 'Comparison Edition'}) => {
    const s = ITEMS[0].startFrame;
    const spot = ease(ramp(f, s, s + 26));
    const lines = [lesson, title, edition];
    return <>
      <div style={{position: 'absolute', left: 540 - 520 * spot, top: 560 - 520 * spot, width: 1040 * spot, height: 1040 * spot, borderRadius: '50%',
        background: `radial-gradient(circle, ${T.a1}33 0%, ${T.a1}0d 45%, rgba(0,0,0,0) 70%)`}} />
      <div style={{position: 'absolute', top: 240, left: 64, right: 64, textAlign: 'center'}}>
        {lines.map((l, i) => {
          const t = ease(ramp(f, s + 8 + i * 9, s + 22 + i * 9));
          return <div key={i} style={{fontFamily: FONT, fontWeight: 800, color: i === 1 ? T.ink : i === 0 ? T.a1 : T.gold, fontSize: i === 1 ? (title.length > 26 ? 66 : 84) : 38,
            lineHeight: 1.12, letterSpacing: i === 1 ? -1 : 3, opacity: t, transform: `translateY(${(1 - t) * 40}px)`, marginTop: i === 1 ? 12 : 18, textTransform: i === 1 ? 'none' : 'uppercase'}}>{l}</div>;
        })}
        <div style={{fontFamily: FONT, fontSize: 28, color: T.dim, marginTop: 18, opacity: ramp(f, s + 40, s + 55)}}>{sub}</div>
        <div style={{display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginTop: 34}}>
          {chips.map((w, i) => {
            const st = (chipsAt ?? s + 50) + i * 14;
            return <div key={w} style={{fontFamily: KH, fontSize: 28, padding: '12px 20px', borderRadius: 18, border: `2px solid ${[T.a1, T.a2, T.a3][i % 3]}`,
              color: [T.a1, T.a2, T.a3][i % 3], transform: `scale(${f < st ? 0 : pop(f, st)})`}}>{w}</div>;
          })}
        </div>
      </div>
    </>;
  };

  return {ITEMS, at, dur, itemAt, cardBox, Panel, Tag, Heading, ReadCard, ThinkRing, Cursor, Quiz, Checklist, Backdrop, Presenter, Shell, Title};
};
