import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT, KHMER} from '../../theme';
import narration from './narration.json';

export const compositionId = 'Lesson24SpecialContextTokens';
export const title = 'Special Tokens: Unknown Words and Document Boundaries';
export const fps = 30;
const slug = 'lesson-2-4-special-context-tokens';
type Cue = {start: number; end: number; text: string};
type Segment = {id: string; durationSeconds?: number; cues?: Cue[]};
let cursor = 0;
const scenes = (narration.segments as Segment[]).map(segment => {
  const start = cursor;
  cursor += Math.ceil((segment.durationSeconds ?? 1) * fps);
  return {...segment, start, end: cursor, cues: segment.cues ?? []};
});
export const durationInFrames = cursor + Math.round(narration.tailSeconds * fps);

const unknown = '<|unk|>';
const end = '<|endoftext|>';
const initialSize = 1159;
const endId = initialSize;
const unknownId = initialSize + 1;
const expandedSize = initialSize + 2;
const cream = '#fff1e8';
const coral = '#ffb7b4';
const berry = '#642c49';
const plum = '#3d2637';
const slate = '#262530';
const rise = (frame: number, length = 23) => 1 - (1 - interpolate(frame, [0, length], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
})) ** 3;
const panel: React.CSSProperties = {background: '#432e40', border: '2px solid #bf7989', borderRadius: 24,
  padding: '22px 24px', position: 'relative', overflow: 'hidden'};
const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 13};
const tag: React.CSSProperties = {fontFamily: FONT, fontSize: 22, letterSpacing: 1, fontWeight: 800, color: coral};
const tile: React.CSSProperties = {flex: 1, border: '1px solid #e1a1ae', borderRadius: 11, background: cream, color: plum,
  padding: '9px 10px', fontFamily: FONT, fontSize: 28, fontWeight: 800, textAlign: 'center'};

const Divider: React.FC<{progress: number}> = ({progress}) => <div style={{...row, marginTop: 18}}>
  {['Document A', end, 'Document B'].map((item, i) => <div key={item} style={{...tile,
    transform: i === 1 ? `translateY(${(1 - progress) * -64}px)` : undefined, opacity: i === 1 ? progress : 1,
    color: i === 1 ? cream : plum, background: i === 1 ? berry : cream,
  }}>{item}</div>)}
</div>;

const Binder: React.FC<{scene: number; beat: number; phase: number; local: number; tail: number}> =
  ({scene, beat, phase, local, tail}) => {
    const t = rise(phase);
    if (scene === 0) return <div style={panel}>
      <div style={tag}>SPECIAL TOKENS · SIMPLETOKENIZERV2</div>
      <div style={{...row, marginTop: 18, alignItems: 'stretch'}}>
        {[unknown, end].map((label, i) => {
          const enter = rise(local - i * 11, 27);
          return <div key={label} style={{...tile, opacity: enter, transform: `translateY(${(1 - enter) * 45}px)`}}>
            <div>{label}</div><div style={{fontSize: 23, marginTop: 5, opacity: beat >= 2 ? t : .28}}>
              {i ? 'Document Boundary' : 'Unknown Token'}</div>
          </div>;
        })}
      </div>
    </div>;
    if (scene === 1) return <div style={panel}>
      <div style={tag}>UNKNOWN TOKEN · ឧទាហរណ៍បង្ហាញ</div>
      <div style={{...row, marginTop: 20}}>
        <span style={{...tile, opacity: beat >= 2 ? .45 : 1}}>Mira</span><span>→</span>
        <span style={{...tile, transform: beat === 2 ? `translateY(${(1 - t) * -22}px)` : undefined,
          background: beat >= 2 ? coral : cream, opacity: beat >= 2 ? 1 : .38}}>{beat >= 2 ? unknown : 'No entry'}</span>
      </div>
      <div style={{marginTop: 16, fontSize: 26, color: coral, fontWeight: 800, opacity: beat >= 3 ? 1 : 0}}>
        Encode → ID · Decode → {unknown}
      </div>
    </div>;
    if (scene === 2) return <div style={{...panel, clipPath: `inset(0 ${(1 - rise(local, 30)) * 40}% 0 0 round 22px)`}}>
      <div style={tag}>DOCUMENT BOUNDARY · ឧទាហរណ៍បង្ហាញ</div>
      <Divider progress={rise(local - 10, 30)}/>
      <div style={{marginTop: 15, color: coral, fontFamily: FONT, fontSize: 25, fontWeight: 800, opacity: beat > 0 ? 1 : 0}}>
        {initialSize.toLocaleString('en-US')} + 2 = {expandedSize.toLocaleString('en-US')} Vocabulary entries
      </div>
      {beat > 1 && <div style={{marginTop: 12, fontFamily: FONT, fontSize: 23, color: cream, opacity: t}}>
        Book example · {end} → {endId} · {unknown} → {unknownId}
      </div>}
    </div>;
    if (scene === 3) return <div style={panel}>
      <div style={tag}>{beat < 2 ? 'COMMON SPECIAL TOKEN ROLES' : 'GPT-2 TOKENIZER'}</div>
      <div style={{...row, marginTop: 19, alignItems: 'stretch'}}>
        {(beat < 2 ? ['BOS · Start', 'EOS · End', 'PAD · Equal length'] : [end, 'Subwords']).map((label, i) => {
          const entry = rise((beat < 2 ? local : phase) - i * 7, 24);
          return <div key={label} style={{...tile, opacity: .35 + .65 * entry,
            transform: `scale(${1 + .06 * Math.sin(entry * Math.PI)})`}}>{label}</div>;
        })}
      </div>
      <div style={{marginTop: 15, fontSize: 25, color: coral}}>
        {beat < 2 ? 'តួនាទីអាស្រ័យលើ Tokenizer និងការប្រើប្រាស់' : 'អត្ថបទមិនស្គាល់ → បំណែក Subword'}
      </div>
    </div>;
    const selected = tail >= 42;
    return <div style={panel}>
      <div style={tag}>QUICK CHECK · DOCUMENT BOUNDARY</div>
      <div style={{...row, marginTop: 18}}>
        <div style={{...tile, opacity: selected ? .47 : 1}}>{unknown}</div>
        <div style={{...tile, background: selected ? coral : cream}}>{selected ? '✓ ' : ''}{end}</div>
      </div>
      <div style={{marginTop: 12, color: coral, fontSize: 25, fontWeight: 800, opacity: rise(tail - 42)}}>✓ End of Text សម្គាល់ព្រំដែនឯកសារ</div>
    </div>;
  };

const heads = ['តើ Special Tokens មានតួនាទីអ្វី?', 'ពេលជួប Unknown Token', 'សម្គាល់ព្រំដែនឯកសារ',
  'BOS, EOS និង PAD', 'តើសញ្ញាណាបំបែកឯកសារ?'];
const notes = ['ព័ត៌មានបន្ថែមសម្រាប់ Tokenizer', 'សញ្ញាជំនួសពាក្យដែលមិនស្គាល់', 'ឯកសារដាច់ដោយឡែក',
  'Tokenizer ផ្សេងគ្នាមានជម្រើសផ្សេងគ្នា', 'សាកជ្រើសមុនពេលបង្ហាញចម្លើយ'];
export const Lesson24SpecialContextTokens: React.FC = () => {
  const frame = useCurrentFrame();
  const index = scenes.findIndex((s, i) => frame < s.end || i === scenes.length - 1);
  const s = scenes[index], local = frame - s.start, seconds = local / fps;
  const beat = Math.max(0, s.cues.findIndex((_, i) => seconds < (s.cues[i + 1]?.start ?? Infinity)));
  const cue = s.cues[beat], phase = local - (cue?.start ?? 0) * fps;
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const right = index === 1 || index === 3;
  const poses: Behavior[] = ['asking_question', 'pointing_left', 'pointing_right', 'thinking', 'call_to_action'];
  return <AbsoluteFill style={{background: 'linear-gradient(118deg,#642c49,#322634 57%,#25242e)', color: cream, fontFamily: KHMER}}>
    <div style={{position: 'absolute', left: 36, top: 0, bottom: 0, width: 4, background: '#ffb7b445'}}/>
    {[321,695,1069,1443].map(y => <div key={y} style={{position: 'absolute', left: 14, top: y, width: 44, height: 12,
      border: '2px solid #ffb7b45d', borderRadius: 16}}/>)}
    <div style={{position: 'absolute', top: 164, left: 76, right: 110, display: 'flex', justifyContent: 'space-between', ...tag}}>
      <span style={{background: coral, color: plum, padding: '5px 12px', borderRadius: 8}}>Lesson 2.4</span><span>DOCUMENT BINDER</span>
    </div>
    <div style={{position: 'absolute', top: 230, left: 76, right: 110, opacity: .35 + .65 * rise(local)}}>
      <div style={{fontSize: index === 0 ? 55 : 50, fontWeight: 800, lineHeight: 1.5}}>{heads[index]}</div>
      <div style={{...tag, marginTop: 9, letterSpacing: 0, fontSize: index === 0 ? 29 : 22}}>{index === 0 ? title : `DIVIDER / ${String(index).padStart(2, '0')}`}</div>
    </div>
    <div style={{position: 'absolute', top: 433, left: 76, right: 110}}>
      <Binder scene={index} beat={beat} phase={phase} local={local} tail={frame - s.end}/>
    </div>
    <div style={{position: 'absolute', left: index === 0 ? 273 : right ? 556 : 86, top: index === 0 ? 747 : 866,
      width: index === 0 ? 482 : 408, height: index === 0 ? 482 : 408}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id: s.id, behavior: poses[index], expression: index === 0 ? 'curious' : index === 3 ? 'thoughtful' : index === 4 ? 'happy' : 'confident',
        headMotion: 'subtle', layout: right ? 'split_right' : 'split_left', startFrame: s.start, endFrame: s.end,
      }}/>
    </div>
    {index > 0 && <div style={{position: 'absolute', top: 999, left: right ? 78 : 519, width: 418,
      paddingLeft: 13, borderLeft: `5px solid ${coral}`, color: coral, fontSize: 33, fontWeight: 800, lineHeight: 1.55}}>{notes[index]}</div>}
    {caption && <div style={{position: 'absolute', top: 1327, left: 76, right: 110, padding: '17px 24px', fontSize: 35,
      lineHeight: 1.6, textAlign: 'center', background: slate, border: '1px solid #bd7e8b', borderRadius: 15}}>{caption}</div>}
    <div style={{position: 'absolute', top: 1592, left: 76, right: 110, height: 4, background: '#ffb7b447'}}>
      <div style={{height: 4, width: `${(frame + 1) / durationInFrames * 100}%`, background: coral}}/>
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)}/>
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07 * Math.min(rise(frame, 30), rise(durationInFrames - frame, 45))}/>
  </AbsoluteFill>;
};
