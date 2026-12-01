import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Expression, PresenterEvent} from './types';

export const SpeechGestureTimeline = (events: PresenterEvent[], frame: number) =>
  events.find(e => frame >= e.startFrame && frame < e.endFrame);

export const FacialExpressionTimeline = (events: PresenterEvent[], frame: number): Expression =>
  SpeechGestureTimeline(events, frame)?.expression ?? 'neutral';

/** Semantic state controls graphics; expressions require a reviewed generated clip.
 * No facial deformation is applied to an original photograph. */
export const PresenterGestureController: React.FC<{
  events: PresenterEvent[]; children: (event: PresenterEvent | undefined, localFrame: number) => React.ReactNode;
}> = ({events, children}) => {
  const frame = useCurrentFrame();
  const event = SpeechGestureTimeline(events, frame);
  return <>{children(event, frame - (event?.startFrame ?? 0))}</>;
};
