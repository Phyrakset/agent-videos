import React from 'react';
import {Composition} from 'remotion';
import {Lesson71IntroductionToInstructionFineTuning, compositionId, durationInFrames} from './videos/lesson-7-1-introduction-to-instruction-fine-tuning/Video';
export const RootLesson71: React.FC = () => <Composition id={compositionId} component={Lesson71IntroductionToInstructionFineTuning} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
