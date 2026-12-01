import React from 'react';
import {Composition} from 'remotion';
import {LessonE4FineTuningWithLoRA, compositionId, durationInFrames} from './videos/lesson-14-4-appendix-e-fine-tuning-with-lora/Video';
export const RootLessonE4: React.FC = () => <Composition id={compositionId} component={LessonE4FineTuningWithLoRA} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
