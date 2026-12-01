import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {GALLERY_SECTION, SECTIONS, VisualKitGallery} from './videos/visual-kit/Gallery';

const RootVisualKitGallery: React.FC = () => React.createElement(Composition, {id: 'VisualKitGallery', component: VisualKitGallery,
  durationInFrames: GALLERY_SECTION * SECTIONS.length, fps: 30, width: 1080, height: 1920});
registerRoot(RootVisualKitGallery);
