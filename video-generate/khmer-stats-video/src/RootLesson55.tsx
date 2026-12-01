import React from 'react';
import {Composition} from 'remotion';
import {Lesson55LoadingOpenAIPretrainedWeights, compositionId, durationInFrames} from './videos/lesson-5-5-loading-openai-pretrained-weights/Video';

export const RootLesson55: React.FC = () => <Composition id={compositionId} component={Lesson55LoadingOpenAIPretrainedWeights}
  durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
