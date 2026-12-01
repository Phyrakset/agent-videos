import React from 'react';
import {Composition} from 'remotion';
import {Lesson33FromDocumentToImage, compositionId, durationInFrames} from './videos/lesson-3-3-document-to-image/Video';
export const RootLesson33FromDocumentToImage: React.FC = () => <Composition id={compositionId} component={Lesson33FromDocumentToImage} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
