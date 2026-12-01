import React from 'react';
import {Composition} from 'remotion';
import {LessonA2UnderstandingTensors, compositionId, durationInFrames} from './videos/lesson-10-2-appendix-a-understanding-tensors/Video';
export const RootLessonA2: React.FC = () => <Composition id={compositionId} component={LessonA2UnderstandingTensors} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
