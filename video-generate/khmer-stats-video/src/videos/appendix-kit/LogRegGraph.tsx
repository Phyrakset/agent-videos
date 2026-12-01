import React from 'react';
import {FONT, Theme, pop, ramp} from '../comparison-kit/Kit';
import {MONO} from './Boards';

/** Logistic-regression computation graph from Appendix A (x1=1.1, w1=2.2, b=0, y=1). */
export type GraphState = {nodes: number; values: boolean; hot?: number; backward?: number; grads?: boolean};
const NODES: [string, string, string][] = [['×', 'x1·w1', '2.42'], ['+ b', 'z', '2.42'], ['σ', 'a', '0.918'], ['BCE', 'loss', '0.0852']];
export const LogRegGraph: React.FC<{f: number; T: Theme; at: number; state: GraphState}> = ({f, T, at, state}) => {
  const xs = [40, 270, 500, 730];
  return <div style={{position: 'absolute', top: 470, left: 64, width: 952, height: 470}}>
    {[['x1 = 1.1', 0], ['w1 = 2.2', 1]].map(([t, i]) => <div key={t as string} style={{position: 'absolute', left: 0, top: (i as number) * 70, fontFamily: MONO, fontSize: 26, color: T.a2}}>{t}</div>)}
    <div style={{position: 'absolute', left: 250, top: 0, fontFamily: MONO, fontSize: 26, color: T.a2}}>b = 0</div>
    <div style={{position: 'absolute', left: 720, top: 0, fontFamily: MONO, fontSize: 26, color: T.a3}}>y = 1</div>
    {NODES.map(([op, name, v], i) => {
      const on = i < state.nodes; const p = on ? Math.min(1, pop(f, at + i * 12)) : 0; const hot = state.hot === i;
      const c = i === 3 ? T.a3 : T.a1;
      return <div key={op} style={{position: 'absolute', left: xs[i], top: 150, width: 180, height: 180, borderRadius: '50%', border: `5px solid ${c}`,
        background: hot ? `${c}55` : `${c}14`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.4 + 0.6 * p})`, opacity: on ? 1 : 0.15}}>
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: c}}>{op}</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: T.dim}}>{name}</div>
        {state.values && on && <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: T.ink}}>{v}</div>}
      </div>;
    })}
    {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: xs[i] + 182, top: 236, width: 46, height: 6, background: i < state.nodes - 1 ? T.line : 'transparent'}} />)}
    {state.backward !== undefined && <div style={{position: 'absolute', left: 40, top: 360, width: 870, height: 40}}>
      <div style={{position: 'absolute', right: 0, top: 16, height: 6, width: `${state.backward * 100}%`, background: `repeating-linear-gradient(270deg, ${T.a3} 0 22px, transparent 22px 34px)`}} />
      <div style={{position: 'absolute', right: `${state.backward * 100}%`, top: -8, fontSize: 40, color: T.a3, opacity: state.backward > 0.05 ? 1 : 0}}>◀</div>
    </div>}
    {state.grads && <div style={{position: 'absolute', left: 0, top: 410, display: 'flex', gap: 20}}>
      {[['w1.grad', '−0.0898'], ['b.grad', '−0.0817']].map(([k, v], i) => <div key={k} style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, padding: '8px 18px', borderRadius: 12,
        border: `3px solid ${T.a3}`, color: T.a3, opacity: ramp(f, at + i * 10, at + 10 + i * 10)}}>{k} = {v}</div>)}
    </div>}
  </div>;
};
