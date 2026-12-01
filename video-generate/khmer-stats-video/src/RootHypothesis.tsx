// Separate Remotion entry for "Hypothesis Testing & P-Values" so the shared Root.tsx is not edited
// (another task was changing Root.tsx at the same time). Render with entry point src/index-hypothesis.ts.
import React from 'react';
import {Composition, Folder, Sequence} from 'remotion';
import {loadFonts} from './fonts';
import {HypothesisTestingPValues} from './videos/hypothesis-testing-p-values/Video';
import {parts, postingParts, durationInFrames} from './videos/hypothesis-testing-p-values/config';

loadFonts();

export const HypothesisRoot: React.FC = () => (
  <Folder name="Hypothesis-Testing">
    <Composition id="HypothesisTestingPValues" component={HypothesisTestingPValues} durationInFrames={durationInFrames} fps={30} width={1080} height={1920} />
    {parts.map(p => <Composition key={p.number} id={`HypothesisTestingPValuesPart${p.number}`} component={() => <Sequence from={-p.start}><HypothesisTestingPValues/></Sequence>} durationInFrames={p.frames} fps={30} width={1080} height={1920} />)}
    {postingParts.map(p=><Composition key={p.label} id={`HypothesisTestingPValuesClip${p.label}`} component={()=> <Sequence from={-p.start}><HypothesisTestingPValues/></Sequence>} durationInFrames={p.frames} fps={30} width={1080} height={1920}/>)}
  </Folder>
);
