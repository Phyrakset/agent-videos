import React from 'react';
import {Composition} from 'remotion';
import {LessonA3ComputationGraphs, compositionId, durationInFrames} from './videos/lesson-10-3-appendix-a-computation-graphs/Video';
export const RootLessonA3: React.FC = () => <Composition id={compositionId} component={LessonA3ComputationGraphs} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
