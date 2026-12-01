import React from 'react';
import {Composition} from 'remotion';
import {Lesson21InsideLfm2Audio, compositionId, durationInFrames} from './videos/lesson-2-1-lfm2-audio-parts/Video';
export const RootLesson21InsideLfm2Audio: React.FC = () => <Composition id={compositionId} component={Lesson21InsideLfm2Audio} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
