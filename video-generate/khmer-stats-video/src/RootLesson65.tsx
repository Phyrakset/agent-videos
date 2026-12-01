import React from 'react';
import {Composition} from 'remotion';
import {Lesson65AddingAClassificationHead, compositionId, durationInFrames} from './videos/lesson-6-5-adding-a-classification-head/Video';
export const RootLesson65: React.FC = () => <Composition id={compositionId} component={Lesson65AddingAClassificationHead} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
