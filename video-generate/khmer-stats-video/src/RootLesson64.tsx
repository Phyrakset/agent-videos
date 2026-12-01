import React from 'react';
import {Composition} from 'remotion';
import {Lesson64InitializingAPretrainedModel, compositionId, durationInFrames} from './videos/lesson-6-4-initializing-a-pretrained-model/Video';
export const RootLesson64: React.FC = () => <Composition id={compositionId} component={Lesson64InitializingAPretrainedModel}
  durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
