import React from 'react';
import {Composition} from 'remotion';
import {Lesson13HowMoshiLearnedToTalk, compositionId, durationInFrames} from './videos/lesson-1-3-moshi-training-stages/Video';
export const RootLesson13HowMoshiLearnedToTalk: React.FC = () => <Composition id={compositionId} component={Lesson13HowMoshiLearnedToTalk} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
