import React from 'react';
import {interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {TapCursor} from '../components/TapCursor';
import {Card, Label, SampleBadge, SceneShell} from '../components/Shell';
import {clamp, ease, gaussian, pop, rng} from '../components/anim';
import {C} from '../theme';

// ── illustrative data + a real k-means (k = 3) run, precomputed deterministically ──
type P = {x: number; y: number};
const r = rng(23);
const CENTERS: P[] = [
  {x: 330, y: 760},
  {x: 760, y: 720},
  {x: 540, y: 1080},
];
const PTS: P[] = CENTERS.flatMap((c) => Array.from({length: 16}, () => ({x: c.x + 70 * gaussian(r), y: c.y + 60 * gaussian(r)})));
const COLORS = [C.coral, C.teal, C.violet];

const assign = (cs: P[]) => PTS.map((p) => cs.reduce((best, c, k) => (Math.hypot(p.x - c.x, p.y - c.y) < Math.hypot(p.x - cs[best].x, p.y - cs[best].y) ? k : best), 0));
const STEPS: {cents: P[]; lab: number[]}[] = [];
{
  let cents: P[] = [PTS[3], PTS[5], PTS[20]]; // deliberately poor start
  for (let it = 0; it < 6; it++) {
    const lab = assign(cents);
    STEPS.push({cents, lab});
    const next = cents.map((c, k) => {
      const m = PTS.filter((_, i) => lab[i] === k);
      return m.length ? {x: m.reduce((a, p) => a + p.x, 0) / m.length, y: m.reduce((a, p) => a + p.y, 0) / m.length} : c;
    });
    if (next.every((c, k) => Math.hypot(c.x - cents[k].x, c.y - cents[k].y) < 0.5)) break;
    cents = next;
  }
}
const LAST = STEPS[STEPS.length - 1];
const SIZES = [0, 1, 2].map((k) => LAST.lab.filter((l) => l === k).length);
const RADII = [0, 1, 2].map((k) => Math.max(...PTS.filter((_, i) => LAST.lab[i] === k).map((p) => Math.hypot(p.x - LAST.cents[k].x, p.y - LAST.cents[k].y))) + 26);

const T0 = 18;
const STEP_LEN = Math.min(16, 56 / STEPS.length);

export const Clustering: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.max(0, (f - T0) / STEP_LEN); // fractional iteration index
  const i = Math.min(STEPS.length - 1, Math.floor(t));
  const frac = Math.min(1, t - Math.floor(t));
  const nxt = STEPS[Math.min(STEPS.length - 1, i + 1)];
  const cur = STEPS[i];
  const colorsOn = ease(f, T0 - 4, T0 + 4);
  const cents = cur.cents.map((c, k) => ({
    x: interpolate(frac, [0.4, 1], [c.x, nxt.cents[k].x], clamp),
    y: interpolate(frac, [0.4, 1], [c.y, nxt.cents[k].y], clamp),
  }));
  const done = T0 + STEPS.length * STEP_LEN;
  const hull = ease(f, done - 6, done + 6);
  const tap = Math.round(done + 8);
  const sel = f >= tap ? ease(f, tap, tap + 6) : 0;
  const SELK = 1;

  return (
    <SceneShell tag="PART 4" kh="ការចាត់ក្រុមទិន្នន័យ" en="Clustering" accent={C.violet}>
      <Card x={60} y={500} w={960} h={850} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Label x={100} y={560} anchor="start" size={28} color={C.dim}>
          k-means · k = 3 · iteration {Math.min(STEPS.length, i + 1)}
        </Label>
        <SampleBadge x={790} y={556} opacity={ease(f, 8, 18)} />
        {[0, 1, 2].map((k) => (
          <circle
            key={`h${k}`}
            cx={LAST.cents[k].x}
            cy={LAST.cents[k].y}
            r={RADII[k] * hull}
            fill={COLORS[k]}
            fillOpacity={0.1 + (k === SELK ? 0.12 * sel : 0)}
            stroke={COLORS[k]}
            strokeWidth={k === SELK && sel ? 5 : 2}
            strokeDasharray={k === SELK && sel ? undefined : '10 8'}
            opacity={hull * (sel && k !== SELK ? 0.5 : 1)}
          />
        ))}
        {PTS.map((p, j) => {
          const s = pop(f, j * 0.25, 12);
          const from = COLORS[cur.lab[j]];
          const to = COLORS[nxt.lab[j]];
          const col = interpolateColors(frac, [0, 0.4], [from, to]);
          const fill = interpolateColors(colorsOn, [0, 1], ['#cbd5e1', col]);
          const dim = sel && LAST.lab[j] !== SELK ? 0.45 : 1;
          return <circle key={j} cx={p.x} cy={p.y} r={12 * s} fill={fill} stroke={C.bg0} strokeWidth={2} opacity={dim} />;
        })}
        {cents.map((c, k) => (
          <g key={`c${k}`} opacity={colorsOn} transform={`translate(${c.x} ${c.y})`}>
            <circle r={24} fill={C.bg0} stroke={COLORS[k]} strokeWidth={5} />
            <path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
          </g>
        ))}
        <g opacity={hull}>
          {[0, 1, 2].map((k) => (
            <g key={`l${k}`} transform={`translate(${130 + k * 290} 1250)`}>
              <rect width={260} height={60} rx={30} fill={k === SELK && sel ? COLORS[k] : 'rgba(255,255,255,0.08)'} stroke={COLORS[k]} strokeWidth={2} />
              <text x={130} y={40} textAnchor="middle" fontFamily="InterLocal" fontWeight={800} fontSize={26} fill={k === SELK && sel ? '#06213f' : COLORS[k]}>
                Cluster {k + 1} · {SIZES[k]} pts
              </text>
            </g>
          ))}
        </g>
      </svg>
      <TapCursor
        path={[
          {f: tap - 16, x: 900, y: 1150},
          {f: tap - 2, x: LAST.cents[SELK].x + 20, y: LAST.cents[SELK].y + 30},
          {f: 96, x: LAST.cents[SELK].x + 30, y: LAST.cents[SELK].y + 40},
        ]}
        taps={[tap]}
        show={[tap - 16, 96]}
      />
    </SceneShell>
  );
};
