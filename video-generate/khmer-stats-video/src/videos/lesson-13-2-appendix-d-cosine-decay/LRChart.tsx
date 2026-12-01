import React from 'react';
import {Theme} from '../comparison-kit/Kit';

/** Appendix D learning-rate schedule (135 steps, 27 warmup, initial 1e-4, peak 1e-2, min 1e-5). */
export const lrAt = (step: number, cosine: boolean, linear = false) => {
  const W = 27, T = 135, i0 = 0.0001, pk = 0.01, mn = 0.00001;
  if (step < W) return i0 + step * (pk - i0) / W;
  if (!cosine) return pk;
  const p = (step - W) / (T - W);
  return linear ? pk - (pk - mn) * p : mn + (pk - mn) * 0.5 * (1 + Math.cos(Math.PI * p));
};
export const LRChart: React.FC<{T: Theme; draw: number; cosine: boolean; linear?: number; marker?: number; label?: string}> = ({T, draw, cosine, linear = 0, marker, label}) => {
  const Wd = 900, H = 400, x = (s: number) => 70 + (s / 134) * (Wd - 100), y = (v: number) => H - 50 - (v / 0.0105) * (H - 90);
  const n = Math.max(1, Math.round(draw * 134));
  const path = (lin: boolean) => Array.from({length: n + 1}, (_, s) => `${s ? 'L' : 'M'}${x(s)} ${y(lrAt(s, cosine, lin))}`).join(' ');
  return <svg width={Wd} height={H}>
    {[0, 0.005, 0.01].map(v => <g key={v}><line x1="70" x2={Wd - 20} y1={y(v)} y2={y(v)} stroke="#ffffff22" /><text x="8" y={y(v) + 8} fill={T.dim} fontSize="20" fontFamily="InterLocal">{v}</text></g>)}
    <line x1={x(27)} x2={x(27)} y1="20" y2={H - 50} stroke={T.line} strokeDasharray="8 8" />
    <text x={x(27) + 8} y="36" fill={T.dim} fontSize="20" fontFamily="InterLocal">step 27 · end of warmup</text>
    {linear > 0 && <path d={path(true)} stroke={T.a3} strokeWidth="4" fill="none" strokeDasharray="12 8" opacity={linear} />}
    <path d={path(false)} stroke={T.a1} strokeWidth="6" fill="none" />
    {marker !== undefined && <g><circle cx={x(marker)} cy={y(lrAt(marker, cosine))} r="13" fill={T.a2} />
      {label && <text x={x(marker) + 18} y={y(lrAt(marker, cosine)) + 44} fill={T.a2} fontSize="26" fontWeight="800" fontFamily="InterLocal">{label}</text>}</g>}
    <text x={Wd - 20} y={H - 14} textAnchor="end" fill={T.dim} fontSize="20" fontFamily="InterLocal">step index 0 → 134</text>
  </svg>;
};
