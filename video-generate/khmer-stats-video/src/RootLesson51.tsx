import React from 'react';
import {Composition} from 'remotion';
import {Lesson51EvaluatingGenerativeTextModels, compositionId, durationInFrames} from './videos/lesson-5-1-evaluating-generative-text-models/Video';

export const RootLesson51: React.FC = () => <Composition id={compositionId}
  component={Lesson51EvaluatingGenerativeTextModels} durationInFrames={durationInFrames}
  fps={30} width={1080} height={1920} />;
