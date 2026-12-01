import React from 'react';
import {useCurrentFrame} from 'remotion';
import {TapCursor} from '../components/TapCursor';
import {Card, Label, SampleBadge, SceneShell} from '../components/Shell';
import {ease, gaussian, pop, rng} from '../components/anim';
import {C} from '../theme';

// ── illustrative data; the line is a real least-squares fit of these points ──
const r = rng(5);
const PTS = Array.from({length: 28}, () => {
  const x = 0.4 + r() * 9.2;
  return {x, y: 2 + 0.7 * x + 1.0 * gaussian(r)};
});
const n = PTS.length;
const mx = PTS.reduce((a, p) => a + p.x, 0) / n;
const my = PTS.reduce((a, p) => a + p.y, 0) / n;
const B = PTS.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0) / PTS.reduce((a, p) => a + (p.x - mx) ** 2, 0);
const A = my - B * mx;
const SSR = PTS.reduce((a, p) => a + (p.y - (A + B * p.x)) ** 2, 0);
const SST = PTS.reduce((a, p) => a + (p.y - my) ** 2, 0);
const R2 = 1 - SSR / SST;
const FOCUS = PTS.reduce((best, p, i) => (Math.abs(p.y - (A + B * p.x)) > Math.abs(PTS[best].y - (A + B * PTS[best].x)) ? i : best), 0);

const L = 150;
const R = 940;
const T = 600;
const BOT = 1180;
const YMAX = 13;
const sx = (x: number) => L + (x / 10) * (R - L);
const sy = (y: number) => BOT - (Math.max(0, Math.min(YMAX, y)) / YMAX) * (BOT - T);

export const Regression: React.FC = () => {
  const f = useCurrentFrame();
  const line = ease(f, 30, 54);
  const eq = pop(f, 56);
  const tap = 66;
  const focusR = ease(f, tap, tap + 8);
  const allR = ease(f, 76, 94);
  const fp = PTS[FOCUS];

  return (
    <SceneShell tag="PART 3" kh="តំរែតំរង់" en="Regression" accent={C.amber}>
      <Card x={60} y={500} w={960} h={850} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Label x={100} y={560} anchor="start" size={28} color={C.dim}>
          Scatter plot · y vs x
        </Label>
        <SampleBadge x={790} y={556} opacity={ease(f, 8, 18)} />
        <line x1={L} x2={R} y1={BOT} y2={BOT} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        <line x1={L} x2={L} y1={T} y2={BOT} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        <Label x={R} y={BOT + 40} anchor="end" size={24} color={C.dim}>
          x
        </Label>
        <Label x={L - 20} y={T + 10} anchor="end" size={24} color={C.dim}>
          y
        </Label>
        {/* residuals */}
        {PTS.map((p, i) => {
          const o = i === FOCUS ? Math.max(focusR, allR) : allR;
          if (o <= 0) return null;
          return <line key={`r${i}`} x1={sx(p.x)} x2={sx(p.x)} y1={sy(p.y)} y2={sy(A + B * p.x)} stroke={C.coral} strokeWidth={i === FOCUS ? 4 : 2.5} opacity={o} />;
        })}
        {/* fitted line (draws left → right) */}
        <line x1={sx(0)} y1={sy(A)} x2={sx(10 * line)} y2={sy(A + B * 10 * line)} stroke={C.amber} strokeWidth={7} strokeLinecap="round" opacity={line > 0 ? 1 : 0} />
        {PTS.map((p, i) => {
          const s = pop(f, 3 + i * 0.9, 10);
          const isF = i === FOCUS && focusR > 0;
          return <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={(isF ? 15 : 11) * s} fill={isF ? C.coral : '#fff'} stroke={C.bg0} strokeWidth={2} />;
        })}
        {focusR > 0 && (
          <g opacity={focusR}>
            <Label x={sx(fp.x) + 22} y={(sy(fp.y) + sy(A + B * fp.x)) / 2 + 8} anchor="start" size={26} weight={800} color={C.coral}>
              residual
            </Label>
          </g>
        )}
        <g opacity={Math.min(1, eq)} transform={`translate(540 1262) scale(${0.7 + 0.3 * Math.min(1, eq)})`}>
          <rect x={-330} y={-36} width={660} height={68} rx={34} fill="rgba(251,191,36,0.15)" stroke={C.amber} strokeWidth={2} />
          <text x={0} y={10} textAnchor="middle" fontFamily="InterLocal" fontWeight={800} fontSize={32} fill={C.amber}>
            ŷ = {A.toFixed(2)} + {B.toFixed(2)}x · R² = {R2.toFixed(2)}
          </text>
        </g>
      </svg>
      <TapCursor
        path={[
          {f: 40, x: 860, y: 1050},
          {f: tap - 2, x: sx(fp.x), y: sy(fp.y)},
          {f: tap + 10, x: sx(fp.x), y: sy(fp.y)},
          {f: 104, x: sx(fp.x) + 80, y: sy(fp.y) + 120},
        ]}
        taps={[tap]}
        show={[40, 104]}
      />
    </SceneShell>
  );
};
