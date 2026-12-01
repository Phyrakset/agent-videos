import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {TOTAL_FRAMES, resolvedScenes} from '../config/timeline';
import {C, FONT, SAFE} from '../theme';
import {clamp, ease} from './anim';

const STEPS = [
  {id: 'descriptive', label: 'Descriptive', color: C.teal},
  {id: 'inferential', label: 'Inferential', color: C.sky},
  {id: 'regression', label: 'Regression', color: C.amber},
  {id: 'clustering', label: 'Clustering', color: C.violet},
];

/** Persistent top bar: overall progress + 4-topic roadmap. */
export const Header: React.FC = () => {
  const f = useCurrentFrame();
  const scenes = resolvedScenes();
  const p = f / TOTAL_FRAMES;
  const o = ease(f, 6, 20);
  return (
    <div style={{position: 'absolute', top: SAFE.top - 90, left: SAFE.side, right: SAFE.side, opacity: o}}>
      <div style={{height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.12)', overflow: 'hidden'}}>
        <div style={{width: `${p * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.teal}, ${C.violet})`}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 22}}>
        {STEPS.map((s) => {
          const sc = scenes.find((x) => x.id === s.id)!;
          const active = f >= sc.startFrame && f < sc.startFrame + sc.durationInFrames;
          const done = f >= sc.startFrame + sc.durationInFrames;
          const a = active ? interpolate(f - sc.startFrame, [0, 8], [0, 1], clamp) : 0;
          return (
            <div
              key={s.id}
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 23,
                padding: '8px 16px',
                borderRadius: 30,
                color: active ? '#071a33' : done ? s.color : C.dim,
                background: active ? s.color : 'rgba(255,255,255,0.06)',
                border: `2px solid ${active || done ? s.color : 'rgba(255,255,255,0.12)'}`,
                transform: `scale(${1 + 0.08 * a})`,
              }}
            >
              {done ? '✓ ' : ''}
              {s.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};
