import React from 'react';
import {Composition} from 'remotion';
import {LessonA6EfficientDataLoaders, compositionId, durationInFrames} from './videos/lesson-10-6-appendix-a-efficient-data-loaders/Video';
export const RootLessonA6: React.FC = () => <Composition id={compositionId} component={LessonA6EfficientDataLoaders} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
