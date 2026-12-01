import React from 'react';
import {Composition} from 'remotion';
import {LessonE2PreparingTheDataset, compositionId, durationInFrames} from './videos/lesson-14-2-appendix-e-preparing-the-dataset/Video';
export const RootLessonE2: React.FC = () => <Composition id={compositionId} component={LessonE2PreparingTheDataset} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
