import React from 'react';
import {Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AUDIO} from '../config/timeline';
import {clamp} from './anim';

export type CursorKey = {f: number; x: number; y: number};

type Props = {
  /** Path keyframes in scene-relative frames and absolute canvas px. */
  path: CursorKey[];
  /** Frames where a tap occurs. */
  taps?: number[];
  /** [start, end] frame ranges where the finger is held down (drag). */
  drags?: [number, number][];
  show?: [number, number];
};

/**
 * Simulated touch indicator (like iOS/Android "show touches"):
 * finger dot + ripple on tap + pressed state while dragging, with click SFX.
 */
export const TapCursor: React.FC<Props> = ({path, taps = [], drags = [], show}) => {
  const f = useCurrentFrame();
  const fs = path.map((p) => p.f);
  const x = interpolate(f, fs, path.map((p) => p.x), clamp);
  const y = interpolate(f, fs, path.map((p) => p.y), clamp);
  const [s0, s1] = show ?? [path[0].f - 6, path[path.length - 1].f + 12];
  const vis = Math.min(interpolate(f, [s0, s0 + 6], [0, 1], clamp), interpolate(f, [s1 - 6, s1], [1, 0], clamp));
  if (vis <= 0) return null;

  const dragging = drags.some(([a, b]) => f >= a && f <= b);
  const tapPress = taps.some((t) => f >= t - 2 && f <= t + 3);
  const pressed = dragging || tapPress;

  return (
    <>
      {AUDIO.tapSfx.enabled &&
        taps.map((t) => (
          <Sequence key={t} from={t} durationInFrames={8} layout="none">
            <Audio src={staticFile(AUDIO.tapSfx.src)} volume={AUDIO.tapSfx.volume} />
          </Sequence>
        ))}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: vis}}>
        {taps.map((t) => {
          const k = f - t;
          if (k < 0 || k > 18) return null;
          const tx = interpolate(t, fs, path.map((p) => p.x), clamp);
          const ty = interpolate(t, fs, path.map((p) => p.y), clamp);
          return (
            <circle key={t} cx={tx} cy={ty} r={20 + k * 4.5} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - k / 18} />
          );
        })}
        <circle cx={x + 4} cy={y + 8} r={pressed ? 26 : 30} fill="rgba(0,0,0,0.35)" />
        <circle cx={x} cy={y} r={pressed ? 24 : 30} fill="rgba(255,255,255,0.88)" stroke="rgba(255,255,255,1)" strokeWidth={3} />
        <circle cx={x} cy={y} r={pressed ? 38 : 44} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={3} />
      </svg>
    </>
  );
};
