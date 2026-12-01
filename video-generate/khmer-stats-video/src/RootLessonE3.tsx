import React from 'react';
import {Composition} from 'remotion';
import {LessonE3InitializingTheModel, compositionId, durationInFrames} from './videos/lesson-14-3-appendix-e-initializing-the-model/Video';
export const RootLessonE3: React.FC = () => <Composition id={compositionId} component={LessonE3InitializingTheModel} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
