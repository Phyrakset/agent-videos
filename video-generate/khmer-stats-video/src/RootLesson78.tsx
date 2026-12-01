import React from 'react';
import {Composition} from 'remotion';
import {Lesson78EvaluatingTheFineTunedLLM, compositionId, durationInFrames} from './videos/lesson-7-8-evaluating-the-fine-tuned-llm/Video';
export const RootLesson78: React.FC = () => <Composition id={compositionId} component={Lesson78EvaluatingTheFineTunedLLM} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
