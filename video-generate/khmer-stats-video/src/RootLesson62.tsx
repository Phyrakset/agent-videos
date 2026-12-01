import React from 'react';
import {Composition} from 'remotion';
import {Lesson62PreparingTheSpamDataset, compositionId, durationInFrames} from './videos/lesson-6-2-preparing-the-spam-dataset/Video';
export const RootLesson62: React.FC = () => <Composition id={compositionId} component={Lesson62PreparingTheSpamDataset}
  durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
