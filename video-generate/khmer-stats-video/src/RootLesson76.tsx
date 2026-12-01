import React from 'react';
import {Composition} from 'remotion';
import {Lesson76FineTuningOnInstructionData, compositionId, durationInFrames} from './videos/lesson-7-6-fine-tuning-on-instruction-data/Video';
export const RootLesson76: React.FC = () => <Composition id={compositionId} component={Lesson76FineTuningOnInstructionData} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
