export type Behavior = 'asking_question' | 'explaining' | 'pointing_left' | 'pointing_right' | 'comparing' | 'thinking' | 'emphasizing' | 'celebrating' | 'call_to_action';
export type Expression = 'curious' | 'neutral' | 'confident' | 'happy' | 'thoughtful';
export type Layout = 'full' | 'lower_third' | 'split_left' | 'split_right';
export type PresenterEvent = {
  id: string; startFrame: number; endFrame: number; behavior: Behavior;
  expression: Expression; headMotion: 'subtle' | 'slight_tilt'; layout: Layout;
  overlay?: string | null;
};
export type AvatarClip = {
  id: string; src: string; startFrame: number; durationInFrames: number;
  reviewed: boolean; audioHash: string; identityHash: string;
  /** Source is normalized to 30 FPS, with its first frame aligned to its audio. */
};
