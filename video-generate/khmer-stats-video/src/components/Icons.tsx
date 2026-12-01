import React from 'react';
import {C} from '../theme';

type P = {size?: number; color?: string};

export const IconBars: React.FC<P> = ({size = 64, color = C.teal}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    {[18, 34, 26, 46].map((h, i) => (
      <rect key={i} x={8 + i * 13} y={56 - h} width={10} height={h} rx={3} fill={color} />
    ))}
  </svg>
);

export const IconBell: React.FC<P> = ({size = 64, color = C.sky}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path d="M4 54 C18 54 20 12 32 12 C44 12 46 54 60 54" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" />
    <line x1={32} y1={14} x2={32} y2={54} stroke={color} strokeWidth={3} strokeDasharray="4 4" />
  </svg>
);

export const IconLine: React.FC<P> = ({size = 64, color = C.amber}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    {[
      [12, 48],
      [22, 40],
      [30, 42],
      [40, 26],
      [50, 20],
      [24, 30],
      [46, 32],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={4} fill="#fff" />
    ))}
    <line x1={6} y1={54} x2={58} y2={14} stroke={color} strokeWidth={5} strokeLinecap="round" />
  </svg>
);

export const IconCluster: React.FC<P> = ({size = 64}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    {[
      [16, 18, C.coral],
      [22, 14, C.coral],
      [12, 24, C.coral],
      [44, 18, C.teal],
      [50, 24, C.teal],
      [46, 12, C.teal],
      [30, 46, C.violet],
      [36, 52, C.violet],
      [26, 52, C.violet],
    ].map(([x, y, c], i) => (
      <circle key={i} cx={x as number} cy={y as number} r={5} fill={c as string} />
    ))}
  </svg>
);

export const TOPIC_ICONS = [
  {Icon: IconBars, color: C.teal, label: 'Descriptive Statistics'},
  {Icon: IconBell, color: C.sky, label: 'Inferential Statistics'},
  {Icon: IconLine, color: C.amber, label: 'Regression'},
  {Icon: IconCluster, color: C.violet, label: 'Clustering'},
];
