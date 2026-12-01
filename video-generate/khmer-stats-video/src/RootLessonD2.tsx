import React from 'react';
import {Composition} from 'remotion';
import {LessonD2CosineDecay, compositionId, durationInFrames} from './videos/lesson-13-2-appendix-d-cosine-decay/Video';
export const RootLessonD2: React.FC = () => <Composition id={compositionId} component={LessonD2CosineDecay} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
