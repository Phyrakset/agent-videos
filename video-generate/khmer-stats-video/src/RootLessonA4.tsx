import React from 'react';
import {Composition} from 'remotion';
import {LessonA4AutomaticDifferentiation, compositionId, durationInFrames} from './videos/lesson-10-4-appendix-a-automatic-differentiation/Video';
export const RootLessonA4: React.FC = () => <Composition id={compositionId} component={LessonA4AutomaticDifferentiation} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
