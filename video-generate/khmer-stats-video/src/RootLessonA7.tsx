import React from 'react';
import {Composition} from 'remotion';
import {LessonA7TypicalTrainingLoop, compositionId, durationInFrames} from './videos/lesson-10-7-appendix-a-typical-training-loop/Video';
export const RootLessonA7: React.FC = () => <Composition id={compositionId} component={LessonA7TypicalTrainingLoop} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
