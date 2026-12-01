import React from 'react';
import {Composition} from 'remotion';
import {LessonA9TrainingWithGPUs, compositionId, durationInFrames} from './videos/lesson-10-9-appendix-a-training-with-gpus/Video';
export const RootLessonA9: React.FC = () => <Composition id={compositionId} component={LessonA9TrainingWithGPUs} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
