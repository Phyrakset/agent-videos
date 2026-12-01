import React from 'react';
import {useCurrentFrame} from 'remotion';
import {TapCursor} from '../components/TapCursor';
import {Card, Label, SampleBadge, SceneShell} from '../components/Shell';
import {ease, rng} from '../components/anim';
import {C} from '../theme';

// ── illustrative population (deterministic) ──
const COLS = 12;
const ROWS = 8;
const r = rng(11);
const DOTS = Array.from({length: COLS * ROWS}, (_, i) => ({
  x: 150 + (i % COLS) * (780 / (COLS - 1)),
  y: 610 + Math.floor(i / COLS) * 40,
  yes: r() < 0.4,
}));
const POP_P = DOTS.filter((d) => d.yes).length / DOTS.length;
const LASSO = {cx: 610, cy: 750, r: 132};
const SEL = DOTS.map((d) => Math.hypot(d.x - LASSO.cx, d.y - LASSO.cy) < LASSO.r);
const N = SEL.filter(Boolean).length;
const K = DOTS.filter((d, i) => SEL[i] && d.yes).length;
const PHAT = K / N;
const SE = Math.sqrt((PHAT * (1 - PHAT)) / N);
const LO = Math.max(0, PHAT - 1.96 * SE);
const HI = Math.min(1, PHAT + 1.96 * SE);

// curve layout
const X0 = 130;
const X1 = 950;
const BASE = 1215;
const xOf = (p: number) => X0 + p * (X1 - X0);
const yOf = (p: number) => BASE - 200 * Math.exp(-0.5 * ((p - PHAT) / SE) ** 2);
const curve = (a: number, b: number) => {
  const pts: string[] = [];
  for (let p = a; p <= b + 1e-9; p += 0.005) pts.push(`${xOf(p).toFixed(1)},${yOf(p).toFixed(1)}`);
  return pts;
};

export const Inferential: React.FC = () => {
  const f = useCurrentFrame();
  const lasso = ease(f, 14, 42);
  const picked = ease(f, 42, 50);
  const curveIn = ease(f, 52, 76);
  const ci = ease(f, 74, 90);
  const tapCi = 96;
  const circ = 2 * Math.PI * LASSO.r;
  const full = curve(0, 1);
  const shown = full.slice(0, Math.max(2, Math.round(full.length * curveIn)));
  const ciPts = curve(PHAT - (PHAT - LO) * ci, PHAT + (HI - PHAT) * ci);

  // finger traces the lasso circle
  const lassoPath = Array.from({length: 9}, (_, i) => {
    const a = -Math.PI / 2 + (i / 8) * Math.PI * 2;
    return {f: 14 + (i / 8) * 28, x: LASSO.cx + LASSO.r * Math.cos(a), y: LASSO.cy + LASSO.r * Math.sin(a)};
  });

  return (
    <SceneShell tag="PART 2" kh="ស្តិតិអនុមាណ" en="Inferential Statistics" accent={C.sky}>
      <Card x={60} y={500} w={960} h={850} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Label x={100} y={560} anchor="start" size={28} color={C.dim}>
          Population · N = {DOTS.length}
        </Label>
        <SampleBadge x={790} y={556} opacity={ease(f, 8, 18)} />
        {DOTS.map((d, i) => {
          const dim = picked * (SEL[i] ? 0 : 0.7);
          return (
            <g key={i} opacity={(1 - dim) * ease(f, i * 0.25, i * 0.25 + 8)}>
              <circle cx={d.x} cy={d.y} r={13} fill={d.yes ? C.amber : C.sky} />
              {SEL[i] && picked > 0 && <circle cx={d.x} cy={d.y} r={13 + 7 * picked} fill="none" stroke="#fff" strokeWidth={3} />}
            </g>
          );
        })}
        <circle
          cx={LASSO.cx}
          cy={LASSO.cy}
          r={LASSO.r}
          fill={`rgba(255,255,255,${0.06 * picked})`}
          stroke="#fff"
          strokeWidth={4}
          strokeDasharray={`${circ * lasso} ${circ}`}
          transform={`rotate(-90 ${LASSO.cx} ${LASSO.cy})`}
          opacity={lasso > 0 ? 1 : 0}
        />
        <g opacity={picked}>
          <rect x={110} y={905} width={860} height={50} rx={25} fill="rgba(96,165,250,0.15)" />
          <Label x={540} y={940} size={28} weight={800} color={C.text}>
            Sample n = {N} · p̂ = {K}/{N} = {PHAT.toFixed(2)}
          </Label>
        </g>

        {/* approx. sampling distribution of p̂ */}
        <line x1={X0} x2={X1} y1={BASE} y2={BASE} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <Label key={t} x={xOf(t)} y={BASE + 34} size={22} color={C.dim} opacity={curveIn}>
            {t}
          </Label>
        ))}
        {ci > 0 && <polygon points={`${xOf(PHAT - (PHAT - LO) * ci)},${BASE} ${ciPts.join(' ')} ${xOf(PHAT + (HI - PHAT) * ci)},${BASE}`} fill="rgba(96,165,250,0.35)" />}
        <polyline points={shown.join(' ')} fill="none" stroke={C.sky} strokeWidth={5} />
        <g opacity={curveIn}>
          <line x1={xOf(PHAT)} x2={xOf(PHAT)} y1={BASE} y2={BASE - 210} stroke={C.amber} strokeWidth={4} />
          <Label x={xOf(PHAT)} y={BASE - 222} size={26} weight={800} color={C.amber}>
            p̂
          </Label>
        </g>
        <g opacity={ci}>
          <line x1={xOf(POP_P)} x2={xOf(POP_P)} y1={BASE} y2={BASE - 150} stroke="#fff" strokeWidth={3} strokeDasharray="6 6" />
          <rect x={540 - 270} y={1268} width={540} height={58} rx={29} fill={f >= tapCi ? C.sky : 'rgba(255,255,255,0.08)'} stroke={C.sky} strokeWidth={2} />
          <Label x={540} y={1307} size={28} weight={800} color={f >= tapCi ? '#06213f' : C.sky}>
            95% CI [{LO.toFixed(2)}, {HI.toFixed(2)}]
          </Label>
          <Label x={xOf(POP_P) + 10} y={BASE - 130} anchor="start" size={20} color={C.dim}>
            population p = {POP_P.toFixed(2)}
          </Label>
        </g>
      </svg>
      <TapCursor
        path={[{f: 6, x: LASSO.cx, y: LASSO.cy - LASSO.r - 60}, ...lassoPath, {f: tapCi - 4, x: 540, y: 1297}, {f: tapCi + 6, x: 540, y: 1297}, {f: 112, x: 640, y: 1385}]}
        drags={[[14, 42]]}
        taps={[tapCi]}
        show={[6, 112]}
      />
    </SceneShell>
  );
};
