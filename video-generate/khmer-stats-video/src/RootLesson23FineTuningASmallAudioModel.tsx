import React from 'react';
import {Composition} from 'remotion';
import {Lesson23FineTuningASmallAudioModel, compositionId, durationInFrames} from './videos/lesson-2-3-audio-model-fine-tuning/Video';
export const RootLesson23FineTuningASmallAudioModel: React.FC = () => <Composition id={compositionId} component={Lesson23FineTuningASmallAudioModel} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
