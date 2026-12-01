import React from 'react';
import {Composition} from 'remotion';
import {Lesson79Conclusions, compositionId, durationInFrames} from './videos/lesson-7-9-conclusions/Video';
export const RootLesson79: React.FC = () => <Composition id={compositionId} component={Lesson79Conclusions} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
