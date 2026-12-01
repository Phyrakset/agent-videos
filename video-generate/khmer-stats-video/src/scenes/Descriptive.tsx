import React from 'react';
import {useCurrentFrame} from 'remotion';
import {TapCursor} from '../components/TapCursor';
import {Card, Label, SampleBadge, SceneShell} from '../components/Shell';
import {ease, gaussian, pop, rng} from '../components/anim';
import {C} from '../theme';

// ── illustrative data (deterministic) ──
const BARS = [
  {k: 'A', v: 62},
  {k: 'B', v: 78},
  {k: 'C', v: 85},
  {k: 'D', v: 70},
  {k: 'E', v: 55},
];
const r = rng(42);
const SAMPLE = Array.from({length: 200}, () => Math.max(40.01, Math.min(99.99, 68 + 10 * gaussian(r))));
const BIN0 = 40;
const BW = 5;
const BINS = Array.from({length: 12}, (_, i) => SAMPLE.filter((v) => v >= BIN0 + i * BW && v < BIN0 + (i + 1) * BW).length);
const MEAN = SAMPLE.reduce((a, b) => a + b, 0) / SAMPLE.length;
const SORTED = [...SAMPLE].sort((a, b) => a - b);
const MEDIAN = (SORTED[99] + SORTED[100]) / 2;
const SD = Math.sqrt(SAMPLE.reduce((a, b) => a + (b - MEAN) ** 2, 0) / (SAMPLE.length - 1));
const MAXBIN = Math.max(...BINS);

// layout
const BAR_BASE = 870;
const BAR_X0 = 165;
const H_L = 130;
const H_R = 950;
const H_BASE = 1220;
const xOf = (v: number) => H_L + ((v - BIN0) / (BW * 12)) * (H_R - H_L);

export const Descriptive: React.FC = () => {
  const f = useCurrentFrame();
  const tapBar = 40;
  const tapMean = 88;
  const meanIn = ease(f, 70, 84);
  const barHi = f >= tapBar ? ease(f, tapBar, tapBar + 6) : 0;
  const meanHi = f >= tapMean ? ease(f, tapMean, tapMean + 6) : 0;

  return (
    <SceneShell tag="PART 1" kh="ស្ថិតិពិពណ៌នា" en="Descriptive Statistics" accent={C.teal}>
      <Card x={60} y={500} w={960} h={850} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Label x={100} y={555} anchor="start" size={28} color={C.dim}>
          Bar chart · average score by group
        </Label>
        <line x1={120} x2={960} y1={BAR_BASE} y2={BAR_BASE} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        {BARS.map((b, i) => {
          const g = pop(f, 6 + i * 4, 14);
          const h = b.v * 2.5 * g;
          const x = BAR_X0 + i * 160;
          const isC = b.k === 'C';
          return (
            <g key={b.k}>
              <rect x={x} y={BAR_BASE - h} width={110} height={h} rx={14} fill={isC && barHi ? C.amber : C.teal} opacity={barHi && !isC ? 0.45 : 1} />
              <Label x={x + 55} y={BAR_BASE + 40} color={C.dim}>
                {b.k}
              </Label>
              {isC && barHi > 0 && (
                <g opacity={barHi} transform={`translate(${x + 55} ${BAR_BASE - h - 30 - 20 * barHi})`}>
                  <rect x={-70} y={-42} width={140} height={56} rx={16} fill="#fff" />
                  <text x={0} y={-4} textAnchor="middle" fontFamily="InterLocal" fontWeight={800} fontSize={32} fill="#0b2b5c">
                    {b.v}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        <Label x={100} y={965} anchor="start" size={28} color={C.dim}>
          Histogram · n = {SAMPLE.length} scores
        </Label>
        <line x1={H_L} x2={H_R} y1={H_BASE} y2={H_BASE} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        {BINS.map((c, i) => {
          const g = ease(f, 30 + i * 2.5, 46 + i * 2.5);
          const h = (c / MAXBIN) * 210 * g;
          const x = xOf(BIN0 + i * BW);
          const w = xOf(BIN0 + (i + 1) * BW) - x;
          return <rect key={i} x={x + 2} y={H_BASE - h} width={w - 4} height={h} rx={6} fill={C.sky} opacity={0.85} />;
        })}
        {[40, 60, 80, 100].map((t) => (
          <Label key={t} x={xOf(t)} y={H_BASE + 34} size={22} color={C.dim}>
            {t}
          </Label>
        ))}
        {/* mean & median lines — computed from the sample */}
        <g opacity={meanIn}>
          <line x1={xOf(MEAN)} x2={xOf(MEAN)} y1={H_BASE} y2={H_BASE - 240 * meanIn} stroke={C.amber} strokeWidth={5} />
          <line x1={xOf(MEDIAN)} x2={xOf(MEDIAN)} y1={H_BASE} y2={H_BASE - 240 * meanIn} stroke={C.coral} strokeWidth={3} strokeDasharray="8 8" />
        </g>
        {[
          {k: 'Mean', v: MEAN.toFixed(1), c: C.amber, hi: meanHi},
          {k: 'Median', v: MEDIAN.toFixed(1), c: C.coral, hi: 0},
          {k: 'SD', v: SD.toFixed(1), c: C.teal, hi: 0},
        ].map((s, i) => {
          const o = pop(f, 76 + i * 4);
          const x = 120 + i * 285;
          return (
            <g key={s.k} opacity={Math.min(1, o)} transform={`translate(${x} 1265) scale(${1 + 0.06 * s.hi})`}>
              <rect width={260} height={60} rx={30} fill={s.hi ? s.c : 'rgba(255,255,255,0.08)'} stroke={s.c} strokeWidth={2} />
              <text x={130} y={40} textAnchor="middle" fontFamily="InterLocal" fontWeight={800} fontSize={28} fill={s.hi ? '#0b2b5c' : s.c}>
                {s.k} {s.v}
              </text>
            </g>
          );
        })}
        <SampleBadge x={790} y={555} opacity={ease(f, 10, 20)} />
      </svg>
      <TapCursor
        path={[
          {f: 22, x: 820, y: 1150},
          {f: tapBar - 2, x: BAR_X0 + 2 * 160 + 55, y: BAR_BASE - 120},
          {f: tapBar + 14, x: BAR_X0 + 2 * 160 + 55, y: BAR_BASE - 120},
          {f: tapMean - 2, x: 250, y: 1295},
          {f: tapMean + 8, x: 250, y: 1295},
          {f: 112, x: 330, y: 1380},
        ]}
        taps={[tapBar, tapMean]}
        show={[22, 112]}
      />
    </SceneShell>
  );
};
