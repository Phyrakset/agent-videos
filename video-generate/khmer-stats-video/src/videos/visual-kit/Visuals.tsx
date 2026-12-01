import React from 'react';
import {Img, interpolate, spring, staticFile} from 'remotion';
import {FONT, KH, Theme} from '../comparison-kit/Kit';

/**
 * Visual kit: diagrams, charts, key-point cards and real-image frames for every video.
 * Pick one per part in visual-plan (image-plan.json "visual"); see the skill reference
 * references/visual-kit.md for when to use each. All motion is frame-driven (f, start),
 * so stills and renders match. Sized for the main stage: x 64..1016 (952 px), y 430..950.
 *
 *   const V = makeVisuals(theme);
 *   <V.FlowSteps f={f} start={at('l03')} steps={[...]} />
 *
 * Every component takes `f` (current frame) and `start` (frame it begins), plus `x`, `y`, `w`
 * to place it (defaults fill the stage). Numbers in charts must be your own computed values
 * or values from an opened source: label illustrations as such with `note`.
 */
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const rmp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
const spr = (f: number, s: number) => (f < s ? 0 : spring({frame: f - s, fps: 30, config: {damping: 14, stiffness: 150}}));
export const MONO = "Consolas, 'Cascadia Mono', 'Courier New', monospace";

export type Box = {x?: number; y?: number; w?: number; h?: number};
type Base = Box & {f: number; start: number};
export type Step = {en: string; kh?: string; sub?: string};
export type Bar = {label: string; value: number; color?: string};

export const makeVisuals = (T: Theme) => {
  const accents = [T.a1, T.a2, T.a3, T.gold, T.coral];
  const pos = ({x = 64, y = 430, w = 952, h}: Box): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});

  /** Small source / credit line: only what the viewer needs (source, and author + licence when CC BY/BY-SA requires it).
   *  Never put "screenshot", capture dates or other production notes on screen: they belong in provenance.json and DELIVERY.md. */
  const SourceTag: React.FC<{text: string; style?: React.CSSProperties}> = ({text, style}) =>
    <div style={{fontFamily: FONT, fontSize: 19, color: '#fff', background: 'rgba(0,0,0,.62)', padding: '4px 12px', borderRadius: 8,
      lineHeight: 1.35, ...style}}>{text}</div>;

  /** Real image (photo, screenshot, book excerpt) in a frame with Ken Burns, optional highlight box and credit. */
  const RealImage: React.FC<Base & {src: string; credit?: string; caption?: string; fit?: 'cover' | 'contain';
    focus?: {x: number; y: number; w: number; h: number; at?: number; label?: string}; zoom?: number; bg?: string;
    /** CSS object-position for cover crops, e.g. 'center top' to keep a page title */ pos?: string}> =
    ({f, start, src, credit, caption, fit = 'cover', focus, zoom = 0.06, bg = '#0b0b0b', pos: at = 'center', ...b}) => {
      const h = b.h ?? 520;
      const t = spr(f, start);
      const k = rmp(f, start, start + 150);
      const fa = focus ? rmp(f, start + (focus.at ?? 30), start + (focus.at ?? 30) + 14) : 0;
      return <div style={{...pos({...b, h}), opacity: rmp(f, start, start + 8), transform: `scale(${0.92 + 0.08 * t})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 24, overflow: 'hidden', border: `3px solid ${T.line}`, background: bg}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: fit, objectPosition: at, transformOrigin: at, transform: `scale(${1 + zoom * k})`}} />
          {focus && <div style={{position: 'absolute', left: `${focus.x * 100}%`, top: `${focus.y * 100}%`, width: `${focus.w * 100}%`,
            height: `${focus.h * 100}%`, border: `5px solid ${T.a1}`, borderRadius: 12, opacity: fa, transform: `scale(${1.15 - 0.15 * fa})`,
            boxShadow: `0 0 0 2000px rgba(0,0,0,${0.45 * fa})`}}>
            {focus.label && <div style={{position: 'absolute', top: -46, left: 0, fontFamily: KH, fontSize: 24, fontWeight: 700, color: '#111',
              background: T.a1, padding: '2px 12px', borderRadius: 8, whiteSpace: 'nowrap'}}>{focus.label}</div>}
          </div>}
          {credit && <SourceTag text={credit} style={{position: 'absolute', right: 10, bottom: 10, maxWidth: '92%'}} />}
        </div>
        {caption && <div style={{position: 'absolute', top: h + 12, left: 0, right: 0, fontFamily: KH, fontSize: 26, color: T.dim, lineHeight: 1.5}}>{caption}</div>}
      </div>;
    };

  /** Process / pipeline: numbered steps with arrows drawing in, one after another. `active` highlights a step. */
  const FlowSteps: React.FC<Base & {steps: Step[]; gap?: number; active?: number; vertical?: boolean}> =
    ({f, start, steps, gap = 18, active, vertical = true, ...b}) => {
      const n = steps.length;
      const every = gap;
      return <div style={{...pos(b), display: 'flex', flexDirection: vertical ? 'column' : 'row', gap: vertical ? 10 : 8, alignItems: 'stretch'}}>
        {steps.map((s, i) => {
          const a = start + i * every, t = spr(f, a), on = active === undefined || active === i;
          const c = accents[i % accents.length];
          return <React.Fragment key={i}>
            <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 18, padding: vertical ? '14px 20px' : '16px 12px',
              flexDirection: vertical ? 'row' : 'column', textAlign: vertical ? 'left' : 'center',
              background: T.panel, border: `3px solid ${on ? c : T.line}`, borderRadius: 20, opacity: t * (on ? 1 : 0.45),
              transform: vertical ? `translateX(${(1 - t) * -60}px)` : `translateY(${(1 - t) * 40}px)`}}>
              <div style={{flex: '0 0 auto', width: 54, height: 54, borderRadius: 27, background: c, color: '#111', display: 'grid', placeItems: 'center',
                fontFamily: FONT, fontSize: 28, fontWeight: 800}}>{i + 1}</div>
              <div>
                <div style={{fontFamily: FONT, fontSize: vertical ? 32 : 26, fontWeight: 800, color: T.ink, lineHeight: 1.2}}>{s.en}</div>
                {s.kh && <div style={{fontFamily: KH, fontSize: vertical ? 26 : 22, color: T.dim, lineHeight: 1.5}}>{s.kh}</div>}
                {s.sub && <div style={{fontFamily: MONO, fontSize: 22, color: c, marginTop: 4}}>{s.sub}</div>}
              </div>
            </div>
            {i < n - 1 && <div style={{alignSelf: 'center', fontFamily: FONT, fontSize: 30, color: T.a1, lineHeight: 1,
              opacity: rmp(f, a + every * 0.6, a + every), transform: vertical ? 'none' : 'rotate(-90deg)'}}>▼</div>}
          </React.Fragment>;
        })}
      </div>;
    };

  /** Architecture stack: layers build from the bottom up (e.g. embedding -> transformer blocks -> output head). */
  const Layers: React.FC<Base & {layers: Step[]; gap?: number; highlight?: number; repeat?: {index: number; label: string}}> =
    ({f, start, layers, gap = 14, highlight, repeat, ...b}) =>
      <div style={{...pos(b), display: 'flex', flexDirection: 'column-reverse', gap: 12}}>
        {layers.map((l, i) => {
          const t = spr(f, start + i * gap), c = accents[i % accents.length], hi = highlight === i;
          return <div key={i} style={{position: 'relative', padding: '16px 24px', borderRadius: 18, background: hi ? c : T.panel,
            border: `3px solid ${c}`, opacity: t, transform: `translateY(${(1 - t) * 50}px) scale(${hi ? 1.03 : 1})`}}>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: hi ? '#111' : T.ink}}>{l.en}</div>
            {l.kh && <div style={{fontFamily: KH, fontSize: 25, color: hi ? '#222' : T.dim, lineHeight: 1.5}}>{l.kh}</div>}
            {repeat?.index === i && <div style={{position: 'absolute', right: 18, top: '50%', transform: 'translateY(-50%)', fontFamily: FONT,
              fontSize: 28, fontWeight: 800, color: hi ? '#111' : c}}>{repeat.label}</div>}
          </div>;
        })}
      </div>;

  /** Two-level tree: a root concept and its branches (lines draw, then children pop). */
  const Tree: React.FC<Base & {root: Step; kids: Step[]; gap?: number}> = ({f, start, root, kids, gap = 10, ...b}) => {
    const w = b.w ?? 952, n = kids.length, cw = (w - (n - 1) * 16) / n;
    const lt = rmp(f, start + 10, start + 24);
    return <div style={{...pos(b), height: 440}}>
      <div style={{position: 'absolute', left: w / 2 - 230, width: 460, top: 0, padding: '16px 20px', textAlign: 'center', borderRadius: 20,
        background: T.a1, transform: `scale(${spr(f, start)})`}}>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: '#111'}}>{root.en}</div>
        {root.kh && <div style={{fontFamily: KH, fontSize: 25, color: '#222'}}>{root.kh}</div>}
      </div>
      <svg width={w} height={120} style={{position: 'absolute', top: 120}}>
        {kids.map((_, i) => {
          const x2 = i * (cw + 16) + cw / 2, len = Math.hypot(x2 - w / 2, 110);
          return <line key={i} x1={w / 2} y1={0} x2={x2} y2={110} stroke={accents[i % accents.length]} strokeWidth={5}
            strokeDasharray={len} strokeDashoffset={len * (1 - lt)} />;
        })}
      </svg>
      {kids.map((k, i) => <div key={i} style={{position: 'absolute', top: 236, left: i * (cw + 16), width: cw, padding: '14px 12px',
        textAlign: 'center', borderRadius: 18, background: T.panel, border: `3px solid ${accents[i % accents.length]}`,
        transform: `scale(${spr(f, start + 24 + i * gap)})`}}>
        <div style={{fontFamily: FONT, fontSize: n > 3 ? 24 : 28, fontWeight: 800, color: T.ink, lineHeight: 1.2}}>{k.en}</div>
        {k.kh && <div style={{fontFamily: KH, fontSize: n > 3 ? 20 : 23, color: T.dim, lineHeight: 1.5, marginTop: 4}}>{k.kh}</div>}
      </div>)}
    </div>;
  };

  /** Side-by-side contrast (before/after, A vs B). Rows reveal in pairs. */
  const Compare: React.FC<Base & {left: string; right: string; rows: [string, string][]; gap?: number; winner?: 'left' | 'right'}> =
    ({f, start, left, right, rows, gap = 14, winner, ...b}) => {
      const col = (title: string, c: string, side: 0 | 1) => <div style={{flex: 1, borderRadius: 22, background: T.panel,
        border: `3px solid ${winner && (winner === 'left') === (side === 0) ? c : T.line}`, padding: '16px 18px',
        transform: `translateX(${(1 - spr(f, start)) * (side ? 120 : -120)}px)`, opacity: rmp(f, start, start + 10)}}>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c, marginBottom: 10}}>{title}</div>
        {rows.map((r, i) => <div key={i} style={{fontFamily: KH, fontSize: 26, lineHeight: 1.5, color: T.ink, padding: '8px 0',
          borderTop: i ? `1px solid ${T.line}` : 'none', opacity: rmp(f, start + 12 + i * gap, start + 20 + i * gap)}}>{r[side]}</div>)}
      </div>;
      return <div style={{...pos(b), display: 'flex', gap: 18}}>{col(left, T.a2, 0)}{col(right, T.a1, 1)}</div>;
    };

  /** Bar chart with growing bars and value labels. Use your own computed numbers. */
  const BarChart: React.FC<Base & {bars: Bar[]; unit?: string; max?: number; highlight?: number; note?: string; decimals?: number}> =
    ({f, start, bars, unit = '', max, highlight, note, decimals = 0, ...b}) => {
      const w = b.w ?? 952, h = b.h ?? 460, top = Math.max(...bars.map((x) => x.value), max ?? 0) || 1;
      const bw = (w - 40) / bars.length;
      return <div style={{...pos({...b, h})}}>
        <div style={{position: 'absolute', left: 20, right: 20, bottom: 60, height: 2, background: T.line}} />
        {bars.map((x, i) => {
          const g = rmp(f, start + i * 8, start + i * 8 + 24), bh = (h - 130) * (x.value / top) * g;
          const c = x.color ?? (highlight === undefined || highlight === i ? accents[i % accents.length] : T.line);
          return <React.Fragment key={i}>
            <div style={{position: 'absolute', bottom: 62, left: 20 + i * bw + bw * 0.15, width: bw * 0.7, height: bh}}>
              <div style={{position: 'absolute', bottom: bh + 8, width: '100%', textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800,
                color: T.ink, opacity: g}}>{(x.value * g).toFixed(decimals)}{unit}</div>
              <div style={{position: 'absolute', bottom: 0, width: '100%', height: bh, background: c, borderRadius: '12px 12px 0 0'}} />
            </div>
            <div style={{position: 'absolute', bottom: 0, height: 54, left: 20 + i * bw, width: bw, textAlign: 'center', fontFamily: KH, fontSize: 23,
              color: T.dim, lineHeight: 1.3}}>{x.label}</div>
          </React.Fragment>;
        })}
        {note && <div style={{position: 'absolute', top: 0, right: 20, fontFamily: KH, fontSize: 20, color: T.dim}}>{note}</div>}
      </div>;
    };

  /** Line chart: the line draws left to right; points and labels follow. */
  const LineChart: React.FC<Base & {points: number[]; labels?: string[]; yLabel?: string; xLabel?: string; note?: string; mark?: number}> =
    ({f, start, points, labels, yLabel, xLabel, note, mark, ...b}) => {
      const w = b.w ?? 952, h = b.h ?? 460, L = 70, R = 30, Tp = 40, B = 70;
      const lo = Math.min(...points), hi = Math.max(...points), span = hi - lo || 1;
      const xy = points.map((p, i) => [L + (w - L - R) * (i / Math.max(1, points.length - 1)), Tp + (h - Tp - B) * (1 - (p - lo) / span)]);
      const d = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
      const len = xy.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - xy[i - 1][0], p[1] - xy[i - 1][1]) : 0), 0);
      const t = rmp(f, start + 6, start + 50);
      return <div style={pos({...b, h})}>
        <svg width={w} height={h}>
          <line x1={L} y1={h - B} x2={w - R} y2={h - B} stroke={T.line} strokeWidth={2} />
          <line x1={L} y1={Tp} x2={L} y2={h - B} stroke={T.line} strokeWidth={2} />
          <path d={d} fill="none" stroke={T.a1} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - t)} />
          {xy.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={mark === i ? 13 : 7} fill={mark === i ? T.a3 : T.a2}
            opacity={t >= i / Math.max(1, points.length - 1) ? 1 : 0} />)}
        </svg>
        {labels?.map((l, i) => <div key={i} style={{position: 'absolute', top: h - B + 10, left: xy[i][0] - 60, width: 120, textAlign: 'center',
          fontFamily: KH, fontSize: 20, color: T.dim}}>{l}</div>)}
        {yLabel && <div style={{position: 'absolute', top: 0, left: 0, fontFamily: KH, fontSize: 22, color: T.dim}}>{yLabel}</div>}
        {xLabel && <div style={{position: 'absolute', bottom: 0, right: R, fontFamily: KH, fontSize: 22, color: T.dim}}>{xLabel}</div>}
        {note && <div style={{position: 'absolute', top: 0, right: R, fontFamily: KH, fontSize: 20, color: T.dim}}>{note}</div>}
      </div>;
    };

  /** Matrix / heatmap (attention weights, confusion matrix, embeddings). Values 0..1 shade the cells. */
  const Matrix: React.FC<Base & {rows: string[]; cols: string[]; values: number[][]; decimals?: number; highlight?: [number, number][]; byRow?: boolean}> =
    ({f, start, rows, cols, values, decimals = 2, highlight = [], byRow = true, ...b}) => {
      const w = b.w ?? 952, lab = 150, cw = (w - lab) / cols.length, ch = Math.min(80, cw * 0.8);
      const hex = T.a2.replace('#', '');
      const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',');
      return <div style={pos(b)}>
        {cols.map((c, j) => <div key={c + j} style={{position: 'absolute', left: lab + j * cw, width: cw, top: 0, textAlign: 'center', fontFamily: FONT,
          fontSize: 23, fontWeight: 600, color: T.dim}}>{c}</div>)}
        {rows.map((r, i) => <React.Fragment key={r + i}>
          <div style={{position: 'absolute', left: 0, width: lab - 12, top: 44 + i * (ch + 6), height: ch, display: 'flex', alignItems: 'center',
            justifyContent: 'flex-end', fontFamily: FONT, fontSize: 23, fontWeight: 600, color: T.dim}}>{r}</div>
          {cols.map((_, j) => {
            const v = values[i]?.[j] ?? 0, a = start + (byRow ? i * 8 + j * 2 : (i + j) * 4), t = rmp(f, a, a + 10);
            const hi = highlight.some(([y, x]) => y === i && x === j);
            return <div key={j} style={{position: 'absolute', left: lab + j * cw + 3, width: cw - 6, top: 44 + i * (ch + 6), height: ch, borderRadius: 10,
              background: `rgba(${rgb},${(0.12 + 0.88 * v) * t})`, border: hi ? `4px solid ${T.a1}` : `1px solid ${T.line}`, display: 'grid', placeItems: 'center',
              fontFamily: FONT, fontSize: cw < 110 ? 20 : 24, fontWeight: 800, color: v > 0.55 ? '#111' : T.ink, opacity: t}}>{v.toFixed(decimals)}</div>;
          })}
        </React.Fragment>)}
      </div>;
    };

  /** Main-point card: the one sentence the learner must remember, with a sweep underline. */
  const KeyPoint: React.FC<Base & {label?: string; en: string; kh?: string; example?: string; color?: string}> =
    ({f, start, label = 'Key point · ចំណុចសំខាន់', en, kh, example, color = T.a1, ...b}) => {
      const t = spr(f, start), u = rmp(f, start + 10, start + 30);
      return <div style={{...pos(b), padding: '26px 30px', borderRadius: 26, background: T.panel, border: `4px solid ${color}`,
        transform: `scale(${0.85 + 0.15 * t})`, opacity: t}}>
        <div style={{display: 'inline-block', fontFamily: KH, fontSize: 23, fontWeight: 700, color: '#111', background: color, padding: '3px 14px',
          borderRadius: 999}}>{label}</div>
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: T.ink, lineHeight: 1.2, marginTop: 14}}>{en}</div>
        <div style={{height: 7, width: `${u * 100}%`, background: color, borderRadius: 4, marginTop: 10}} />
        {kh && <div style={{fontFamily: KH, fontSize: 30, color: T.ink, lineHeight: 1.6, marginTop: 12, opacity: rmp(f, start + 16, start + 28)}}>{kh}</div>}
        {example && <div style={{fontFamily: MONO, fontSize: 25, color, marginTop: 12, opacity: rmp(f, start + 26, start + 38)}}>{example}</div>}
      </div>;
    };

  /** Code card: lines type in; `hl` lines are highlighted. Keep code short and exactly as in the source. */
  const CodeCard: React.FC<Base & {code: string; title?: string; hl?: number[]; perLine?: number; credit?: string}> =
    ({f, start, code, title, hl = [], perLine = 6, credit, ...b}) => {
      const lines = code.replace(/\n$/, '').split('\n');
      return <div style={{...pos(b), borderRadius: 22, background: '#0d1117', border: `3px solid ${T.line}`, overflow: 'hidden', opacity: rmp(f, start, start + 8)}}>
        <div style={{display: 'flex', gap: 8, alignItems: 'center', padding: '10px 16px', background: '#161b22'}}>
          {['#ff5f56', '#ffbd2e', '#27c93f'].map((c) => <span key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
          {title && <span style={{fontFamily: MONO, fontSize: 21, color: '#8b949e', marginLeft: 10}}>{title}</span>}
          {credit && <span style={{marginLeft: 'auto', fontFamily: FONT, fontSize: 19, color: '#c9d1d9'}}>{credit}</span>}
        </div>
        <div style={{padding: '12px 0'}}>{lines.map((l, i) => {
          const a = start + 8 + i * perLine, shown = Math.round(l.length * rmp(f, a, a + perLine));
          return <div key={i} style={{fontFamily: MONO, fontSize: 25, lineHeight: 1.5, whiteSpace: 'pre', padding: '0 18px',
            color: '#e6edf3', background: hl.includes(i) && f >= a ? `${T.a1}33` : 'transparent', borderLeft: `5px solid ${hl.includes(i) && f >= a ? T.a1 : 'transparent'}`}}>
            <span style={{color: '#6e7681', marginRight: 16}}>{String(i + 1).padStart(2, ' ')}</span>{l.slice(0, shown)}</div>;
        })}</div>
      </div>;
    };

  return {SourceTag, RealImage, FlowSteps, Layers, Tree, Compare, BarChart, LineChart, Matrix, KeyPoint, CodeCard};
};
