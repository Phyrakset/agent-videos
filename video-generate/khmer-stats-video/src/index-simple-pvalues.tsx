import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {loadFonts} from './fonts';
import {SimplePValues,durationInFrames} from './videos/p-values-simple-coins/Video';
loadFonts();
registerRoot(()=> <Composition id="PValuesSimpleCoins" component={SimplePValues} durationInFrames={durationInFrames} fps={30} width={1080} height={1920}/>);
