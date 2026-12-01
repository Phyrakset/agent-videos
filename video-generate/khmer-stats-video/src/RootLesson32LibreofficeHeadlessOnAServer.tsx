import React from 'react';
import {Composition} from 'remotion';
import {Lesson32LibreofficeHeadlessOnAServer, compositionId, durationInFrames} from './videos/lesson-3-2-libreoffice-headless/Video';
export const RootLesson32LibreofficeHeadlessOnAServer: React.FC = () => <Composition id={compositionId} component={Lesson32LibreofficeHeadlessOnAServer} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
