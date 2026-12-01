import React from 'react';
import {Composition} from 'remotion';
import {Lesson42SsrfInAnAiSlideChatbot, compositionId, durationInFrames} from './videos/lesson-4-2-ssrf-ai-chatbot/Video';
export const RootLesson42SsrfInAnAiSlideChatbot: React.FC = () => <Composition id={compositionId} component={Lesson42SsrfInAnAiSlideChatbot} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
