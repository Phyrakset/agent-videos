import React from 'react';
import {Composition} from 'remotion';
import {Lesson53DecodingStrategies, compositionId, durationInFrames} from './videos/lesson-5-3-decoding-strategies/Video';

export const RootLesson53: React.FC = () => <Composition id={compositionId} component={Lesson53DecodingStrategies}
  durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
