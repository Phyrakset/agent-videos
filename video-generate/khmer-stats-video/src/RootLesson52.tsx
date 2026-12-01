import React from 'react';
import {Composition} from 'remotion';
import {Lesson52TrainingAnLLM, compositionId, durationInFrames} from './videos/lesson-5-2-training-an-llm/Video';

export const RootLesson52: React.FC = () => <Composition id={compositionId}
  component={Lesson52TrainingAnLLM} durationInFrames={durationInFrames}
  fps={30} width={1080} height={1920} />;
