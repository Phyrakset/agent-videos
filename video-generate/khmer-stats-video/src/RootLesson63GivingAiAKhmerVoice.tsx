import React from 'react';
import {Composition} from 'remotion';
import {Lesson63GivingAiAKhmerVoice, compositionId, durationInFrames} from './videos/lesson-6-3-khmer-text-to-speech/Video';
export const RootLesson63GivingAiAKhmerVoice: React.FC = () => <Composition id={compositionId} component={Lesson63GivingAiAKhmerVoice} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
