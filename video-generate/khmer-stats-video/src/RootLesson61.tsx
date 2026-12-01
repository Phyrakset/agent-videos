import React from 'react';
import {Composition} from 'remotion';
import {Lesson61CategoriesOfFineTuning, compositionId, durationInFrames} from './videos/lesson-6-1-categories-of-fine-tuning/Video';

export const RootLesson61: React.FC = () => <Composition id={compositionId} component={Lesson61CategoriesOfFineTuning}
  durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
