import React from 'react';
import {Composition} from 'remotion';
import {Lesson68UsingTheSpamClassifier, compositionId, durationInFrames} from './videos/lesson-6-8-using-the-spam-classifier/Video';
export const RootLesson68: React.FC = () => <Composition id={compositionId} component={Lesson68UsingTheSpamClassifier} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
