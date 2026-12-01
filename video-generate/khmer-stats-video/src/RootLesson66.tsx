import React from 'react';
import {Composition} from 'remotion';
import {Lesson66ClassificationLossAccuracy, compositionId, durationInFrames} from './videos/lesson-6-6-classification-loss-and-accuracy/Video';
export const RootLesson66: React.FC = () => <Composition id={compositionId} component={Lesson66ClassificationLossAccuracy} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
