import React from 'react';
import {Composition} from 'remotion';
import {Lesson62TeachingAiToHearKhmer, compositionId, durationInFrames} from './videos/lesson-6-2-khmer-speech-recognition/Video';
export const RootLesson62TeachingAiToHearKhmer: React.FC = () => <Composition id={compositionId} component={Lesson62TeachingAiToHearKhmer} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
