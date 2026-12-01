import React from 'react';
import {Composition} from 'remotion';
import {Lesson65KhmerSlidesThatRenderCorrectly, compositionId, durationInFrames} from './videos/lesson-6-5-khmer-slides-render/Video';
export const RootLesson65KhmerSlidesThatRenderCorrectly: React.FC = () => <Composition id={compositionId} component={Lesson65KhmerSlidesThatRenderCorrectly} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
