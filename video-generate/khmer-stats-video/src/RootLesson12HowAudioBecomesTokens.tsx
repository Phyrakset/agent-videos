import React from 'react';
import {Composition} from 'remotion';
import {Lesson12HowAudioBecomesTokens, compositionId, durationInFrames} from './videos/lesson-1-2-audio-tokens-codec/Video';
export const RootLesson12HowAudioBecomesTokens: React.FC = () => <Composition id={compositionId} component={Lesson12HowAudioBecomesTokens} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
