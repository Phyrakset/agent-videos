import React from 'react';
import {Composition} from 'remotion';
import {LessonA5MultilayerNeuralNetworks, compositionId, durationInFrames} from './videos/lesson-10-5-appendix-a-multilayer-neural-networks/Video';
export const RootLessonA5: React.FC = () => <Composition id={compositionId} component={LessonA5MultilayerNeuralNetworks} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
