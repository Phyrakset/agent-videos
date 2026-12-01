import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TOPIC_ICONS} from '../components/Icons';
import {SceneShell} from '../components/Shell';
import {ease, pop} from '../components/anim';
import {C, FONT, KHMER} from '../theme';

/**
 * Host intro. The supplied portrait is shown unmodified (no filters, no
 * regeneration); motion is a gentle Ken-Burns zoom/pan plus parallax between
 * the frame, the glow and the photo.
 */
export const IntroHost: React.FC<{image: string}> = ({image}) => {
  const f = useCurrentFrame();
  const {durationInFrames: d} = useVideoConfig();
  const zoom = 1 + 0.07 * (f / d);
  const panX = -10 * (f / d);
  const frameY = Math.sin(f / 30) * 6;
  const enter = pop(f, 0, 14);
  const size = 640;
  const x = (1080 - size) / 2;
  const y = 300;

  return (
    <SceneShell>
      {/* parallax glow layer (moves opposite to the frame) */}
      <div
        style={{
          position: 'absolute',
          left: x - 70,
          top: y - 70 - frameY * 2,
          width: size + 140,
          height: size + 140,
          borderRadius: 80,
          background: `conic-gradient(from ${f * 2}deg, ${C.teal}, ${C.violet}, ${C.amber}, ${C.teal})`,
          filter: 'blur(50px)',
          opacity: 0.45 * enter,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y + frameY,
          width: size,
          height: size,
          borderRadius: 48,
          overflow: 'hidden',
          border: '6px solid rgba(255,255,255,0.9)',
          boxShadow: '0 40px 90px rgba(0,0,0,0.45)',
          transform: `scale(${0.85 + 0.15 * enter})`,
        }}
      >
        <Img
          src={staticFile(image)}
          style={{width: '100%', height: '100%', objectFit: 'contain', transform: `scale(${zoom}) translateX(${panX}px)`, transformOrigin: '50% 35%'}}
        />
      </div>

      <div style={{position: 'absolute', top: 1010, left: 0, right: 0, textAlign: 'center', opacity: ease(f, 14, 30), transform: `translateY(${(1 - ease(f, 14, 30)) * 30}px)`}}>
        <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 54, color: C.text}}>វគ្គសិក្សាពេញ</div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 64, color: C.text, letterSpacing: -1}}>
          Statistics <span style={{color: C.teal}}>&</span> Data Science
        </div>
      </div>

      {/* "every topic" chips appear on the second caption line */}
      <div style={{position: 'absolute', top: 1200, left: 50, right: 50, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16}}>
        {TOPIC_ICONS.map(({Icon, color, label}, i) => {
          const s = pop(f, 58 + i * 8);
          return (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 20px 8px 10px',
                borderRadius: 40,
                background: 'rgba(255,255,255,0.08)',
                border: `2px solid ${color}`,
                transform: `scale(${s})`,
                opacity: Math.min(1, s * 1.5),
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 26,
                color,
              }}
            >
              <Icon size={40} color={color} />
              {label}
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};
