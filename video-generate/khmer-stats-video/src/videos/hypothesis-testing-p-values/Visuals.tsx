// Teaching diagrams for Hypothesis Testing & P-Values. All numbers are checked in calculations.json.
// Illustrative data: 20 patients, crossover drug vs placebo, exact two-sided binomial (sign) test, H0 p = 0.5.
import React from 'react';
import {C, FONT, KHMER} from '../../theme';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => {const t = clamp(x); return t * t * (3 - 2 * t);};
type VP = {step: number; t: number}; // step = active phrase index; t = frames since that phrase began

const Kh: React.FC<{size?: number; color?: string; weight?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({size = 30, color = C.text, weight = 700, children, style}) =>
  <div style={{fontFamily: KHMER, fontSize: size, color, fontWeight: weight, lineHeight: 1.55, ...style}}>{children}</div>;

const Pill: React.FC<{color: string; children: React.ReactNode; on?: boolean; style?: React.CSSProperties}> = ({color, children, on = true, style}) =>
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 20px', borderRadius: 999, border: `2px solid ${on ? color : '#ffffff25'}`, background: on ? color + '22' : 'transparent', color: on ? C.text : C.dim, fontFamily: KHMER, fontSize: 26, fontWeight: 700, whiteSpace: 'nowrap', opacity: on ? 1 : .45, ...style}}>{children}</div>;

const Appear: React.FC<{on: boolean; t?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({on, t = 99, children, style}) =>
  <div style={{opacity: on ? ease(t / 12) : 0, transform: `translateY(${on ? 14 * (1 - ease(t / 12)) : 14}px)`, ...style}}>{children}</div>;

// Person icon used for the 20 patients.
const Person: React.FC<{x: number; y: number; color: string; s?: number}> = ({x, y, color, s = 1}) =>
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx="0" cy="-14" r="11" fill={color}/><path d="M-17 24 Q-17 0 0 0 Q17 0 17 24 Z" fill={color}/></g>;

const Patients: React.FC<{n: number; drug: number; reveal: number; mode: 'neutral' | 'split'}> = ({n, drug, reveal, mode}) => {
  const shown = Math.round(n * clamp(reveal));
  return <svg width="100%" height="230" viewBox="0 0 860 230" aria-label={`${n} patients`}>
    {Array.from({length: n}, (_, i) => {
      const col = i % 10, row = Math.floor(i / 10);
      const color = mode === 'neutral' ? '#93a7c9' : i < drug ? C.teal : C.violet;
      return i < shown ? <Person key={i} x={70 + col * 80} y={70 + row * 105} color={color}/> : null;
    })}
  </svg>;
};

const S01: React.FC<VP> = ({step, t}) => <div style={{display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center', textAlign: 'center', paddingTop: 6}}>
  <div style={{fontSize: 58, fontWeight: 800, color: C.text, lineHeight: 1.15}}>Hypothesis Testing<br/><span style={{color: C.teal}}>&amp; P-Values</span></div>
  <Appear on={step >= 1} t={step === 1 ? t : 99}><div style={{fontSize: 34, fontWeight: 800, color: C.amber, padding: '12px 26px', border: `2px dashed ${C.amber}`, borderRadius: 18}}>“Statistically Significant” = ?</div></Appear>
  <Appear on={step >= 2} t={step === 2 ? t : 99}><Kh size={30} color={C.sky}>ចម្លើយ៖ <span style={{fontFamily: FONT, fontWeight: 800}}>P-Value</span></Kh></Appear>
  <Appear on={step >= 3} t={step === 3 ? t : 99} style={{display: 'flex', gap: 14}}>
    {['① H0 & H1', '② Test', '③ P-Value'].map((x, i) => <Pill key={x} color={[C.teal, C.sky, C.violet][i]} style={{fontFamily: FONT, fontSize: 25}}>{x}</Pill>)}
  </Appear>
</div>;

const S02: React.FC<VP> = ({step, t}) => <div>
  <div style={{display: 'flex', justifyContent: 'center', gap: 24}}>
    <Pill color={C.teal} on={step >= 0}>ថ្នាំថ្មី</Pill>
    <Pill color={C.violet} on={step >= 1}>Placebo</Pill>
  </div>
  <Patients n={20} drug={0} reveal={step >= 1 ? (step === 1 ? t / 40 : 1) : 0} mode="neutral"/>
  <Appear on={step >= 2} t={step === 2 ? t : 99} style={{textAlign: 'center'}}><Kh size={28} color={C.sky}>សំណួរ៖ ខាងណាធូរស្រាលជាង? <span style={{fontFamily: FONT, color: C.dim, fontSize: 23}}>(one answer each)</span></Kh></Appear>
  <Appear on={step >= 3} t={step === 3 ? t : 99} style={{textAlign: 'center', marginTop: 10}}><span style={{fontSize: 22, color: C.amber, fontWeight: 800, border: `1px solid ${C.amber}`, borderRadius: 10, padding: '6px 14px'}}>ILLUSTRATIVE DATA • ឧទាហរណ៍សម្រាប់រៀន</span></Appear>
</div>;

const Coin: React.FC<{t: number}> = ({t}) => {const sx = Math.cos(t / 6); return <svg width="110" height="110" viewBox="-55 -55 110 110"><ellipse rx={46 * Math.abs(sx) + 3} ry="46" fill={sx > 0 ? C.amber : '#d59f17'} stroke="#fff6" strokeWidth="3"/><text y="12" textAnchor="middle" fontSize="34" fontWeight="800" fill="#3b2a00">{sx > 0 ? '½' : '½'}</text></svg>;};

const S03: React.FC<VP> = ({step, t}) => <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
  <div style={{padding: '16px 22px', borderRadius: 18, border: `2px solid ${C.teal}`, background: '#0f3a48'}}>
    <div style={{fontSize: 30, fontWeight: 800, color: C.teal}}>H0 · Null hypothesis</div>
    <Appear on={step >= 1} t={step === 1 ? t : 99}><Kh size={30}>ឱកាសជ្រើសថ្នាំ = 0.5 <span style={{fontFamily: FONT, color: C.dim, fontSize: 24}}>(no systematic preference)</span></Kh></Appear>
  </div>
  <Appear on={step >= 2} t={step === 2 ? t : 99} style={{display: 'flex', alignItems: 'center', gap: 18}}>
    <Coin t={step === 2 ? t : 0}/>
    <div><Kh size={27}>បើ H0 ពិត៖ អ្នកជំងឺម្នាក់ៗ ៥០ / ៥០</Kh><div style={{fontSize: 24, color: C.dim}}>P(better on drug) = 0.5, like a fair coin</div></div>
  </Appear>
  <Appear on={step >= 3} t={step === 3 ? t : 99} style={{padding: '12px 22px', borderRadius: 18, border: `2px solid ${C.sky}`, background: '#10305a'}}>
    <div style={{fontSize: 28, fontWeight: 800, color: C.sky}}>H1 · Alternative</div><Kh size={28}>ឱកាសជ្រើសថ្នាំ ≠ 0.5 <span style={{fontFamily: FONT, color: C.dim, fontSize: 23}}>(P ≠ 0.5, either direction)</span></Kh>
  </Appear>
  <Appear on={step >= 4} t={step === 4 ? t : 99} style={{alignSelf: 'center'}}><Pill color={C.amber} style={{fontFamily: FONT}}>α = 0.05 (5%) · set before seeing data</Pill></Appear>
</div>;

const S04: React.FC<VP> = ({step, t}) => {
  const fill = step >= 1 ? (step === 1 ? t / 45 : 1) : 0;
  return <div>
    <Kh size={26} color={C.dim} style={{textAlign: 'center'}}>គំរូ ខុសពី H0 កម្រិតណា? <span style={{fontFamily: FONT}}>· distance from H0</span></Kh>
    <Patients n={20} drug={15} reveal={fill} mode={step >= 1 ? 'split' : 'neutral'}/>
    <div style={{display: 'flex', gap: 14, justifyContent: 'center'}}>
      <Appear on={step >= 1} t={step === 1 ? t - 30 : 99}><Pill color={C.teal} style={{fontFamily: FONT, fontSize: 24}}>Drug better: 15 / 20</Pill></Appear>
      <Appear on={step >= 2} t={step === 2 ? t : 99}><Pill color={C.amber} style={{fontFamily: FONT, fontSize: 24}}>If H0 true: expect ≈ 10</Pill></Appear>
    </div>
  </div>;
};

// Exact Binomial(20, 0.5) probabilities: C(20,k) / 2^20.
const comb = (n: number, k: number) => {let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r;};
const pmf = Array.from({length: 21}, (_, k) => comb(20, k) / 2 ** 20);
export const pTwoSided15 = 2 * pmf.slice(15).reduce((a, b) => a + b, 0); // 0.04139

const S05: React.FC<VP> = ({step, t}) => {
  const tails = step >= 2, max = pmf[10];
  return <div>
    <svg width="100%" height="310" viewBox="0 0 860 310" aria-label="Exact null distribution Binomial n=20 p=0.5">
      <text x="430" y="24" textAnchor="middle" fill={C.dim} fontSize="22" fontFamily={FONT}>If H0 is true: number of patients better on the drug (n = 20)</text>
      <line x1="30" y1="250" x2="840" y2="250" stroke="#ffffff66" strokeWidth="2"/>
      {pmf.map((p, k) => {
        const h = 200 * p / max * clamp(step >= 1 ? (step === 1 ? t / 30 : 1) : .35), x = 40 + k * 38.5;
        const tail = tails && (k <= 5 || k >= 15);
        return <g key={k}><rect x={x} y={250 - h} width="30" height={h} rx="4" fill={tail ? (k >= 15 ? C.teal : C.violet) : '#5b7299'} opacity={tail ? .6 + .4 * ease((step === 2 ? t : 30) / 20) : 1}/>
          {(k % 5 === 0) && <text x={x + 15} y="276" textAnchor="middle" fill="white" fontSize="21" fontFamily={FONT}>{k}</text>}</g>;
      })}
      {step >= 1 && <text x={40 + 10 * 38.5 + 15} y="298" textAnchor="middle" fill={C.amber} fontSize="20" fontFamily={FONT}>expected 10</text>}
      {tails && <><text x={40 + 17 * 38.5} y="150" textAnchor="middle" fill={C.teal} fontSize="21" fontWeight="800" fontFamily={FONT}>≥ 15</text><text x={40 + 3 * 38.5} y="150" textAnchor="middle" fill={C.violet} fontSize="21" fontWeight="800" fontFamily={FONT}>≤ 5</text></>}
    </svg>
    <Appear on={step >= 3} t={step === 3 ? t : 99} style={{textAlign: 'center'}}>
      <div style={{fontSize: 27, color: C.text, fontWeight: 700}}>P = 2 × 21,700 / 1,048,576 ≈ <span style={{color: C.amber, fontSize: 40, fontWeight: 800}}>0.041</span></div>
      <Kh size={25} color={C.dim}>ប្រហែល ៤ ដងក្នុង ១០០ · about 4 in 100</Kh>
    </Appear>
    {step < 3 && <Appear on={step >= 2} t={step === 2 ? t : 99} style={{textAlign: 'center'}}><Kh size={25} color={C.dim}>“ខ្លាំងដូចនេះ ឬខ្លាំងជាង” · both tails (two-sided)</Kh></Appear>}
  </div>;
};

const Row: React.FC<{ok: boolean; on: boolean; t: number; kh: string; en: string}> = ({ok, on, t, kh, en}) =>
  <Appear on={on} t={t} style={{display: 'flex', gap: 18, alignItems: 'center', padding: '14px 20px', borderRadius: 16, border: `2px solid ${ok ? C.teal : C.coral}`, background: ok ? '#0f3a48' : '#3a1730'}}>
    <div style={{fontSize: 40, fontWeight: 800, color: ok ? C.teal : C.coral, width: 40}}>{ok ? '✓' : '✗'}</div>
    <div><Kh size={27}>{kh}</Kh><div style={{fontSize: 22, color: C.dim}}>{en}</div></div>
  </Appear>;

const S06: React.FC<VP> = ({step, t}) => <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
  <Row ok={false} on t={step === 0 ? t : 99} kh="ឱកាសដែលលទ្ធផលកើតពីចៃដន្យសុទ្ធ" en="NOT the chance the result is pure luck"/>
  <Row ok={false} on t={step === 0 ? t - 25 : 99} kh="ឱកាសដែល H0 ពិត" en="NOT the probability that H0 is true"/>
  <Row ok on={step >= 1} t={step === 1 ? t : 99} kh="ទិន្នន័យកម្រឃើញកម្រិតណា បើ H0 ពិត" en="How surprising the data would be IF H0 were true"/>
  <Appear on={step >= 2} t={step === 2 ? t : 99} style={{textAlign: 'center'}}><Pill color={C.sky}>ភាគ ២៖ សម្រេចចិត្ត →</Pill></Appear>
</div>;

// Number line 0 → 0.10 (and beyond for 0.26).
const NumberLine: React.FC<{p: number; show: number; label: string}> = ({p, show, label}) => {
  const X = (v: number) => 60 + Math.min(v, .1) / .1 * 740;
  return <svg width="100%" height="180" viewBox="0 0 860 180">
    <rect x={X(0)} y="70" width={X(.05) - X(0)} height="30" fill={C.teal} opacity=".35"/>
    <line x1={X(0)} y1="100" x2={X(.1)} y2="100" stroke="white" strokeWidth="3"/>
    {[0, .02, .04, .06, .08, .1].map(v => <g key={v}><line x1={X(v)} y1="92" x2={X(v)} y2="108" stroke="white" strokeWidth="2"/><text x={X(v)} y="135" textAnchor="middle" fill="white" fontSize="22" fontFamily={FONT}>{v === 0 ? '0' : v.toFixed(2)}</text></g>)}
    <line x1={X(.05)} y1="45" x2={X(.05)} y2="112" stroke={C.amber} strokeWidth="4" strokeDasharray="7 5"/>
    <text x={X(.05) + 8} y="40" fill={C.amber} fontSize="22" fontWeight="800" fontFamily={FONT}>α = 0.05</text>
    <text x={X(.025)} y="60" textAnchor="middle" fill={C.teal} fontSize="20" fontFamily={FONT}>p &lt; α: reject H0</text>
    {show > 0 && <g opacity={show}><circle cx={X(p)} cy="100" r="13" fill={C.coral}/><text x={X(p)} y="168" textAnchor="middle" fill={C.coral} fontSize="24" fontWeight="800" fontFamily={FONT}>{label}</text></g>}
  </svg>;
};

const S07: React.FC<VP> = ({step, t}) => <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
  <div style={{display: 'flex', gap: 16, justifyContent: 'center'}}>
    <Pill color={C.teal} on={step >= 1} style={{fontFamily: FONT}}>15 / 20 better on drug</Pill>
    <Pill color={C.coral} on={step >= 2} style={{fontFamily: FONT}}>p ≈ 0.041</Pill>
  </div>
  <NumberLine p={pTwoSided15} show={step >= 3 ? ease(step === 3 ? t / 15 : 1) : 0} label="p ≈ 0.041"/>
  <Appear on={step >= 4} t={step === 4 ? t : 99} style={{textAlign: 'center'}}>
    <div style={{fontSize: 34, fontWeight: 800}}>0.041 <span style={{color: C.amber}}>&lt;</span> 0.05 → <span style={{color: C.teal}}>Reject H0</span></div>
    <Kh size={26} color={C.dim}>បដិសេធ H0</Kh>
  </Appear>
</div>;

const S08: React.FC<VP> = ({step, t}) => <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
  <div style={{textAlign: 'center', fontSize: 36, fontWeight: 800, color: C.amber}}>★ Statistically Significant</div>
  <Row ok on={step >= 1} t={step === 1 ? t : 99} kh="ទិន្នន័យមិនសូវស្របនឹង H0 → ភស្តុតាងគាំទ្រ H1" en="Evidence against “no effect”"/>
  <Row ok={false} on={step >= 2} t={step === 2 ? t : 99} kh="មិនមែនភស្តុតាងដាច់ខាត" en="Not absolute proof"/>
  <Row ok={false} on={step >= 3} t={step === 3 ? t : 99} kh="មិនប្រាប់ទំហំ ឬភាពសំខាន់នៃឥទ្ធិពល" en="Says nothing about how big or important the effect is"/>
</div>;

const Case: React.FC<{n: number; p: string; ok: boolean; on: boolean; t: number}> = ({n, p, ok, on, t}) =>
  <Appear on={on} t={t} style={{flex: 1, padding: '16px 18px', borderRadius: 18, border: `2px solid ${ok ? C.teal : C.sky}`, background: '#102d50', textAlign: 'center'}}>
    <div style={{fontSize: 30, fontWeight: 800}}>{n} / 20</div>
    <div style={{fontSize: 30, fontWeight: 800, color: ok ? C.teal : C.sky, margin: '6px 0'}}>p ≈ {p}</div>
    <div style={{fontSize: 23, color: C.dim}}>{ok ? '< 0.05 → reject H0' : '> 0.05 → do not reject H0'}</div>
    <Kh size={24} color={ok ? C.teal : C.sky}>{ok ? 'បដិសេធ H0' : 'មិនបដិសេធ H0'}</Kh>
  </Appear>;

const S09: React.FC<VP> = ({step, t}) => <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
  <div style={{display: 'flex', gap: 18}}>
    <Case n={15} p="0.041" ok on t={99}/>
    <Case n={13} p="0.26" ok={false} on={step >= 1} t={step === 1 ? t : step === 2 ? 99 : 99}/>
  </div>
  {step >= 2 && step < 4 && <Appear on t={step === 2 ? t : 99} style={{textAlign: 'center', fontSize: 26, color: C.dim}}>exact two-sided p = 0.263 (rounded 0.26)</Appear>}
  <Appear on={step >= 4} t={step === 4 ? t : 99} style={{textAlign: 'center'}}><div style={{fontSize: 30, fontWeight: 800}}>Do not reject H0 <span style={{color: C.coral}}>≠</span> H0 is true</div></Appear>
  <Appear on={step >= 5} t={step === 5 ? t : 99} style={{textAlign: 'center'}}><Kh size={27} color={C.amber}>ភស្តុតាងមិនទាន់គ្រប់គ្រាន់ · not enough evidence</Kh></Appear>
</div>;

// 2 × 2 decision table. focus: 'type1' | 'type2' | 'none'
const DecisionTable: React.FC<{focus: 'none' | 'type1' | 'type2'; t: number}> = ({focus, t}) => {
  const cell = (kind: 'ok' | 'type1' | 'type2', kh: string, en: string) => {
    const hot = focus === kind, color = kind === 'type1' ? C.coral : kind === 'type2' ? C.violet : C.teal;
    return <div style={{flex: 1, padding: '14px 12px', borderRadius: 14, textAlign: 'center', border: `2px solid ${hot ? color : '#ffffff25'}`, background: hot ? color + '33' : '#102d50', transform: `scale(${hot ? 1 + .04 * ease(t / 10) : 1})`, opacity: focus === 'none' || hot || kind === 'ok' ? 1 : .55}}>
      <div style={{fontSize: 25, fontWeight: 800, color: kind === 'ok' ? C.teal : color}}>{en}</div><Kh size={22} color={C.dim}>{kh}</Kh></div>;
  };
  const head = {fontSize: 21, color: C.dim, textAlign: 'center' as const, flex: 1};
  return <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
    <div style={{display: 'flex', gap: 10, paddingLeft: 170}}><div style={head}>Truth: H0 true<br/>(no effect)</div><div style={head}>Truth: H0 false<br/>(real effect)</div></div>
    <div style={{display: 'flex', gap: 10, alignItems: 'stretch'}}><div style={{width: 160, fontSize: 22, color: C.text, alignSelf: 'center'}}>Decision:<br/><b>Reject H0</b></div>{cell('type1', 'False Positive', 'Type I Error')}{cell('ok', 'ត្រឹមត្រូវ', 'Correct')}</div>
    <div style={{display: 'flex', gap: 10, alignItems: 'stretch'}}><div style={{width: 160, fontSize: 22, color: C.text, alignSelf: 'center'}}>Decision:<br/><b>Do not reject</b></div>{cell('ok', 'ត្រឹមត្រូវ', 'Correct')}{cell('type2', 'False Negative', 'Type II Error')}</div>
  </div>;
};

const S10: React.FC<VP> = ({step, t}) => <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
  <DecisionTable focus={step >= 1 ? 'type1' : 'none'} t={step === 1 ? t : 99}/>
  <Appear on={step >= 2} t={step === 2 ? t : 99} style={{textAlign: 'center'}}><Kh size={25}>“ថ្នាំមានឥទ្ធិពល” ប៉ុន្តែតាមពិតគ្មាន</Kh></Appear>
  <Appear on={step >= 3} t={step === 3 ? t : 99} style={{textAlign: 'center'}}><Pill color={C.amber} style={{fontFamily: FONT}}>P(Type I | H0 true) ≤ α = 0.05</Pill></Appear>
</div>;

const S11: React.FC<VP> = ({step, t}) => <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
  <DecisionTable focus="type2" t={step === 0 ? t : 99}/>
  <Appear on={step >= 1} t={step === 1 ? t : 99} style={{textAlign: 'center'}}><Kh size={25}>ថ្នាំមានឥទ្ធិពលពិត ប៉ុន្តែតេស្តរកមិនឃើញ</Kh><div style={{fontSize: 23, color: C.dim}}>More likely with a small sample</div></Appear>
</div>;

const S12: React.FC<VP> = ({step, t}) => {
  const quiz = step >= 2, answer = step >= 3;
  return <div style={{display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center'}}>
    <div style={{fontSize: 36, fontWeight: 800, textAlign: 'center'}}>P &lt; 0.05 → <span style={{color: C.teal}}>Statistically Significant</span></div>
    <Appear on={step >= 1} t={step === 1 ? t : 99} style={{textAlign: 'center'}}><Kh size={26} color={C.amber}>+ ទំហំឥទ្ធិពល + បរិបទ · effect size and context</Kh></Appear>
    {quiz && <Appear on t={step === 2 ? t : 99} style={{display: 'flex', gap: 24, marginTop: 8}}>
      {['0.03', '0.3'].map((v, i) => {const right = i === 0; const hot = answer && right; return <div key={v} style={{width: 230, padding: '18px 0', borderRadius: 20, textAlign: 'center', fontSize: 44, fontWeight: 800, border: `3px solid ${hot ? C.teal : answer ? '#ffffff25' : C.sky}`, background: hot ? C.teal + '33' : '#102d50', opacity: answer && !right ? .45 : 1}}>{v}{hot ? ' ✓' : ''}</div>;})}
    </Appear>}
    {quiz && !answer && <Kh size={26} color={C.sky}>មួយណា Significant? · Which is significant?</Kh>}
    {answer && <Appear on t={step === 3 ? t : 99}><div style={{fontSize: 28, fontWeight: 800}}>0.03 &lt; 0.05 ✓ · 0.3 &gt; 0.05</div></Appear>}
    {step >= 4 && <Appear on t={t}><Pill color={C.sky}>Comment ចម្លើយ ឬសំណួររបស់អ្នក</Pill></Appear>}
  </div>;
};

const MAP: Record<string, React.FC<VP>> = {s01: S01, s02: S02, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12};
export const TeachingVisual: React.FC<{id: string; step: number; t: number}> = ({id, step, t}) => {const V = MAP[id]; return <V step={step} t={t}/>;};
