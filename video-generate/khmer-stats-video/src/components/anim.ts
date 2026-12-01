import {Easing, interpolate, spring} from 'remotion';
import {FPS} from '../config/timeline';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const ease = (f: number, a: number, b: number, from = 0, to = 1, e = Easing.bezier(0.33, 1, 0.68, 1)) =>
  interpolate(f, [a, b], [from, to], {...clamp, easing: e});

export const pop = (f: number, delay = 0, damping = 12) =>
  spring({frame: f - delay, fps: FPS, config: {damping, stiffness: 140, mass: 0.7}});

/** Scene enter/exit envelope (0→1→0). */
export const envelope = (f: number, dur: number, inLen = 12, outLen = 8) =>
  Math.min(ease(f, 0, inLen), ease(f, dur - outLen, dur, 1, 0));

/** Deterministic PRNG (mulberry32). */
export const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const gaussian = (r: () => number) => {
  const u = Math.max(r(), 1e-9);
  const v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
