import React from 'react';
import {Composition} from 'remotion';
import {LessonD4ModifiedTrainingFunction, compositionId, durationInFrames} from './videos/lesson-13-4-appendix-d-modified-training-function/Video';
export const RootLessonD4: React.FC = () => <Composition id={compositionId} component={LessonD4ModifiedTrainingFunction} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
