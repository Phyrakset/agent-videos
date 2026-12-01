import React from 'react';
import {Composition} from 'remotion';
import {LessonA8SavingAndLoadingModels, compositionId, durationInFrames} from './videos/lesson-10-8-appendix-a-saving-and-loading-models/Video';
export const RootLessonA8: React.FC = () => <Composition id={compositionId} component={LessonA8SavingAndLoadingModels} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
