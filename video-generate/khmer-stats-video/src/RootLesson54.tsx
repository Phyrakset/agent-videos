import React from 'react';
import {Composition} from 'remotion';
import {Lesson54SavingAndLoadingModelWeights, compositionId, durationInFrames} from './videos/lesson-5-4-saving-and-loading-model-weights/Video';

export const RootLesson54: React.FC = () => <Composition id={compositionId} component={Lesson54SavingAndLoadingModelWeights}
  durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
