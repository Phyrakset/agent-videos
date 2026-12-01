import React from 'react';
import {Composition} from 'remotion';
import {LessonD3GradientClipping, compositionId, durationInFrames} from './videos/lesson-13-3-appendix-d-gradient-clipping/Video';
export const RootLessonD3: React.FC = () => <Composition id={compositionId} component={LessonD3GradientClipping} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
