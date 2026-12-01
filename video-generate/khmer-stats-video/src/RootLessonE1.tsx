import React from 'react';
import {Composition} from 'remotion';
import {LessonE1IntroductionToLoRA, compositionId, durationInFrames} from './videos/lesson-14-1-appendix-e-introduction-to-lora/Video';
export const RootLessonE1: React.FC = () => <Composition id={compositionId} component={LessonE1IntroductionToLoRA} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
