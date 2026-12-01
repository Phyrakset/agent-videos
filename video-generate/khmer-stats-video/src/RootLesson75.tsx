import React from 'react';
import {Composition} from 'remotion';
import {Lesson75LoadingAPretrainedLLM, compositionId, durationInFrames} from './videos/lesson-7-5-loading-a-pretrained-llm/Video';
export const RootLesson75: React.FC = () => <Composition id={compositionId} component={Lesson75LoadingAPretrainedLLM} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
