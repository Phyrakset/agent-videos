import React from 'react';
import {Composition} from 'remotion';
import {LessonD1LearningRateWarmup, compositionId, durationInFrames} from './videos/lesson-13-1-appendix-d-learning-rate-warmup/Video';
export const RootLessonD1: React.FC = () => <Composition id={compositionId} component={LessonD1LearningRateWarmup} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
