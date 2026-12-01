import React from 'react';
import {Composition} from 'remotion';
import {Lesson72PreparingTheInstructionDataset, compositionId, durationInFrames} from './videos/lesson-7-2-preparing-the-instruction-dataset/Video';
export const RootLesson72: React.FC = () => <Composition id={compositionId} component={Lesson72PreparingTheInstructionDataset} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
