import React from 'react';
import {Composition} from 'remotion';
import {LessonA1WhatIsPyTorch, compositionId, durationInFrames} from './videos/lesson-10-1-appendix-a-what-is-pytorch/Video';
export const RootLessonA1: React.FC = () => <Composition id={compositionId} component={LessonA1WhatIsPyTorch} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
