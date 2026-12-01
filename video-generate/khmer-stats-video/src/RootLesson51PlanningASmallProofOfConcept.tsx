import React from 'react';
import {Composition} from 'remotion';
import {Lesson51PlanningASmallProofOfConcept, compositionId, durationInFrames} from './videos/lesson-5-1-planning-poc/Video';
export const RootLesson51PlanningASmallProofOfConcept: React.FC = () => <Composition id={compositionId} component={Lesson51PlanningASmallProofOfConcept} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
