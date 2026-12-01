import React from 'react';
import {Composition} from 'remotion';
import {__COMP__, compositionId, durationInFrames} from './videos/__SLUG__/Video';
export const Root__COMP__: React.FC = () => <Composition id={compositionId} component={__COMP__} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />;
