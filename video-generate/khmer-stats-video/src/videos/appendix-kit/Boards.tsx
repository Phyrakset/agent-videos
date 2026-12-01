import React from 'react';
import {FONT, KH, Theme, ease, pop, ramp} from '../comparison-kit/Kit';

/**
 * Appendix-kit (2026-11-22): reusable teaching boards on top of comparison-kit for the
 * Appendix A/D/E lessons. Every board takes the scene start frame and duration so reveals
 * follow the measured narration. Content zone: y 430..960 (presenter sits below).
 */
export const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
export const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};

export const makeBoards = (T: Theme, Panel: React.FC<{style?: React.CSSProperties; children?: React.ReactNode; glow?: string}>,
  Tag: React.FC<{c?: string; children: React.ReactNode; style?: React.CSSProperties}>) => {
  const cols = [T.a1, T.a2, T.a3, T.gold];

  /** Code card; lines reveal in turn; `hi` lists line indexes that glow after `hiAt` (0..1 of duration). */
  const Code: React.FC<{f: number; s: number; d: number; lines: string[]; title?: string; hi?: number[]; hiAt?: number; size?: number}> =
    ({f, s, d, lines, title, hi = [], hiAt = 0.5, size = 26}) => {
      const g = ramp(f, s + d * hiAt, s + d * hiAt + 14);
      return <div style={box}><Panel glow={T.a2}>
        {title && <Tag c={T.a2}>{title}</Tag>}
        <div style={{marginTop: title ? 12 : 0}}>
          {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: size, lineHeight: 1.5, whiteSpace: 'pre', padding: '0 8px', borderRadius: 8,
            color: hi.includes(i) ? T.ink : T.dim, background: hi.includes(i) ? `rgba(255,255,255,${0.1 * g})` : 'transparent',
            borderLeft: hi.includes(i) ? `5px solid ${T.a1}` : '5px solid transparent', opacity: ramp(f, s + 8 + i * 5, s + 16 + i * 5)}}>{l || ' '}</div>)}
        </div>
      </Panel></div>;
    };

  /** Numbered steps lighting up across the duration. */
  const Steps: React.FC<{f: number; s: number; d: number; items: [string, string?][]; from?: number; to?: number}> = ({f, s, d, items, from = 0.05, to = 0.8}) =>
    <div style={box}>{items.map(([t, sub], i) => {
      const a = s + d * (from + (to - from) * (i / Math.max(1, items.length - 1)));
      const p = f < a ? 0 : Math.min(1, pop(f, a)); const c = cols[i % 4];
      return <div key={t} style={{display: 'flex', gap: 16, alignItems: 'center', marginBottom: 14, opacity: 0.3 + 0.7 * p, transform: `translateX(${(1 - p) * 40}px)`}}>
        <div style={{width: 56, height: 56, flex: 'none', borderRadius: 14, background: p > 0 ? c : '#ffffff14', color: T.bg0, display: 'grid', placeItems: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28}}>{i + 1}</div>
        <Panel glow={p > 0 ? c : T.line} style={{flex: 1, padding: '12px 18px'}}>
          <div style={{fontFamily: FONT, fontSize: 29, fontWeight: 800, color: p > 0 ? c : T.dim}}>{t}</div>
          {sub && <div style={{fontFamily: sub.match(/[ក-៿]/) ? KH : FONT, fontSize: 23, color: T.dim}}>{sub}</div>}
        </Panel>
      </div>;
    })}</div>;

  /** Horizontal bars with live numbers. */
  const Bars: React.FC<{f: number; s: number; d: number; rows: [string, number][]; unit?: string; digits?: number; max?: number; note?: string; compact?: boolean}> = ({f, s, d, rows, unit = '', digits = 2, max, note, compact}) => {
    const m = max ?? Math.max(...rows.map(r => r[1]));
    return <div style={box}><Panel glow={T.a1}>
      {rows.map(([n, v], i) => {
        const g = ease(ramp(f, s + 10 + i * d * 0.12, s + 34 + i * d * 0.12)); const c = cols[i % 4];
        return <div key={n} style={{marginTop: i ? (compact ? 8 : 18) : 0}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: compact ? 23 : 27, fontWeight: 700}}><span style={{color: T.dim}}>{n}</span><span style={{color: c}}>{digits === 0 ? Math.round(v * g).toLocaleString('en-US') : (v * g).toFixed(digits)}{unit}</span></div>
          <div style={{height: compact ? 18 : 34, marginTop: compact ? 3 : 6, width: `${Math.max(1, (v / m) * 100) * g}%`, borderRadius: 8, background: c}} />
        </div>;
      })}
      {note && <div style={{fontFamily: note.match(/[ក-៿]/) ? KH : FONT, fontSize: 23, color: T.dim, marginTop: 16}}>{note}</div>}
    </Panel></div>;
  };

  /** Two side-by-side cards; the second can be marked as the chosen one. */
  const Pair: React.FC<{f: number; s: number; d: number; left: [string, string[]]; right: [string, string[]]; choose?: 'left' | 'right'; at?: number}> = ({f, s, d, left, right, choose, at = 0.55}) => {
    const card = ([t, lines]: [string, string[]], i: number) => {
      const st = s + 10 + i * d * 0.3; const chosen = choose === (i ? 'right' : 'left') && f >= s + d * at;
      return <div key={t} style={{flex: 1, opacity: ramp(f, st, st + 12) * (choose && f >= s + d * at && !chosen ? 0.55 : 1), transform: `translateY(${(1 - ease(ramp(f, st, st + 14))) * 40}px) scale(${chosen ? 1.03 : 1})`}}>
        <Panel glow={cols[i]} style={{minHeight: 400, padding: '18px 18px', boxShadow: chosen ? `0 0 0 4px ${cols[i]}66` : 'none'}}>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: cols[i]}}>{t}</div>
          {lines.map(l => <div key={l} style={{fontFamily: l.match(/[ក-៿]/) ? KH : FONT, fontSize: 25, lineHeight: 1.4, marginTop: 12}}>{l}</div>)}
        </Panel></div>;
    };
    return <div style={{...box, display: 'flex', gap: 18}}>{card(left, 0)}{card(right, 1)}</div>;
  };

  /** One big number with label. */
  const Big: React.FC<{f: number; s: number; value: number; digits?: number; label: string; sub?: string; color?: string; prefix?: string; suffix?: string}> = ({f, s, value, digits = 0, label, sub, color = T.a1, prefix = '', suffix = ''}) => {
    const g = ease(ramp(f, s + 10, s + 40));
    return <div style={box}><Panel glow={color} style={{textAlign: 'center', padding: '34px 20px'}}>
      <div style={{fontFamily: FONT, fontSize: 30, color: T.dim}}>{label}</div>
      <div style={{fontFamily: FONT, fontSize: 120, fontWeight: 800, color}}>{prefix}{(value * g).toLocaleString('en-US', {minimumFractionDigits: digits, maximumFractionDigits: digits})}{suffix}</div>
      {sub && <div style={{fontFamily: sub.match(/[ក-៿]/) ? KH : MONO, fontSize: 25, color: T.dim}}>{sub}</div>}
    </Panel></div>;
  };

  /** A grid of numbers (matrix / tensor). */
  const Grid: React.FC<{f: number; s: number; rows: (number | string)[][]; label?: string; cell?: number; color?: string; top?: number; left?: number}> = ({f, s, rows, label, cell = 110, color = T.a2, top = 0, left = 0}) =>
    <div style={{position: 'absolute', top: 430 + top, left: 64 + left}}>
      {label && <div style={{fontFamily: MONO, fontSize: 24, color, marginBottom: 8, opacity: ramp(f, s, s + 10)}}>{label}</div>}
      {rows.map((r, i) => <div key={i} style={{display: 'flex', gap: 8, marginBottom: 8}}>{r.map((v, j) => {
        const st = s + 6 + (i * r.length + j) * 3;
        return <div key={j} style={{width: cell, height: 70, borderRadius: 12, border: `3px solid ${color}`, background: `${color}18`, display: 'grid', placeItems: 'center',
          fontFamily: MONO, fontSize: 30, fontWeight: 700, color: T.ink, transform: `scale(${f < st ? 0 : pop(f, st)})`}}>{v}</div>;
      })}</div>)}
    </div>;

  return {Code, Steps, Bars, Pair, Big, Grid, cols};
};
