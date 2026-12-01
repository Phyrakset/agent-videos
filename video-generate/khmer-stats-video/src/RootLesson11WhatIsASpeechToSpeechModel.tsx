import React from 'react';
import {Composition} from 'remotion';
import {Lesson11WhatIsASpeechToSpeechModel, compositionId, durationInFrames} from './videos/lesson-1-1-speech-to-speech-basics/Video';
export const RootLesson11WhatIsASpeechToSpeechModel: React.FC = () => <Composition id={compositionId} component={Lesson11WhatIsASpeechToSpeechModel} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
