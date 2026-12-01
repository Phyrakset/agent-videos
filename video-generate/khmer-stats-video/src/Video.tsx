import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Background} from './components/Background';
import {Captions} from './components/Captions';
import {Header} from './components/Header';
import {AUDIO, SceneId, TOTAL_FRAMES, resolvedScenes} from './config/timeline';
import {Audience} from './scenes/Audience';
import {Clustering} from './scenes/Clustering';
import {Descriptive} from './scenes/Descriptive';
import {Inferential} from './scenes/Inferential';
import {IntroHost} from './scenes/IntroHost';
import {Outro} from './scenes/Outro';
import {Regression} from './scenes/Regression';
import {Series} from './scenes/Series';
import {C, FONT} from './theme';

const SCENE_COMPONENTS: Record<SceneId, React.FC<{image: string}>> = {
  intro: IntroHost,
  descriptive: Descriptive,
  inferential: Inferential,
  regression: Regression,
  clustering: Clustering,
  audience: Audience,
  series: Series,
  outro: Outro,
};

export type VideoProps = {showTimingGuides: boolean};

export const StatsExplainer: React.FC<VideoProps> = ({showTimingGuides}) => {
  const scenes = resolvedScenes();
  const musicVol = AUDIO.narration.enabled ? AUDIO.music.duckedVolume : AUDIO.music.volume;
  return (
    <AbsoluteFill style={{backgroundColor: C.bg0}}>
      <Background />
      {scenes.map((s) => {
        const Comp = SCENE_COMPONENTS[s.id];
        return (
          <Sequence key={s.id} name={s.id} from={s.startFrame} durationInFrames={s.durationInFrames}>
            <Comp image={s.image ?? ''} />
          </Sequence>
        );
      })}
      <Header />
      <Captions />

      {AUDIO.music.enabled && (
        <Audio
          src={staticFile(AUDIO.music.src)}
          volume={(f) => interpolate(f, [0, 20, TOTAL_FRAMES - 40, TOTAL_FRAMES], [0, musicVol, musicVol, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        />
      )}
      {AUDIO.narration.enabled && <Audio src={staticFile(AUDIO.narration.src)} volume={AUDIO.narration.volume} />}

      {showTimingGuides && <TimingGuide />}
    </AbsoluteFill>
  );
};

/** Studio-only overlay: shows the active scene/segment to help retime narration. */
const TimingGuide: React.FC = () => {
  const scenes = resolvedScenes();
  return (
    <>
      {scenes.map((s) => (
        <Sequence key={s.id} from={s.startFrame} durationInFrames={s.durationInFrames} layout="none">
          <div style={{position: 'absolute', left: 20, bottom: 20, padding: '8px 16px', background: 'rgba(255,0,80,0.8)', color: '#fff', fontFamily: FONT, fontSize: 26, borderRadius: 10}}>
            scene: {s.id} · {(s.startFrame / 30).toFixed(1)}s–{((s.startFrame + s.durationInFrames) / 30).toFixed(1)}s
          </div>
        </Sequence>
      ))}
    </>
  );
};
