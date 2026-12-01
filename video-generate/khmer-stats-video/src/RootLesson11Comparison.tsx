import React from 'react';
import {Composition} from 'remotion';
import {Lesson11WhatIsAnLLMComparison, compositionId, durationInFrames} from './videos/lesson-1-1-what-is-an-llm-comparison/Video';
// Separate entry so the shared Root.tsx and every earlier composition stay untouched.
export const RootLesson11Comparison: React.FC = () => <>
  <Composition id={compositionId} component={Lesson11WhatIsAnLLMComparison} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />
</>;
