import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson61CategoriesOfFineTuning';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#103b3c', bg1: '#1d5a54', ink: '#fff7e4', dim: '#d8ede5',
  a1: '#ffbfaa', a2: '#b7f2cf', a3: '#ffe39a', gold: '#ffe39a',
  coral: '#ffbfaa', panel: '#143d3c', line: '#7dad9e', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-6-1-categories-of-fine-tuning');
const {at, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;

const messageScene = (cue: string, title: string, hint: string, prompt?: string, reply?: string) =>
  function MessageScene({f}: {f: number}) {
    const start = at(cue);
    const message = ramp(f, start + 5, start + 26);
    const request = ramp(f, start + 25, start + 48);
    const answer = ramp(f, start + 48, start + 76);
    return <>
      <Heading f={f} start={start} en={title} kh={hint} color={theme.a1} />
      <div style={{position: 'absolute', top: 430, left: 64, right: 64}}>
        <Panel glow={theme.a2}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: theme.a3}}>Illustrative message</div>
          <div style={{margin: '18px 0', padding: '18px 22px', borderRadius: 18, background: '#286763',
            fontFamily: FONT, fontSize: 36, fontWeight: 800, opacity: message,
            transform: 'translateY(' + (1 - message) * 25 + 'px)'}}>“You won a prize. Click to claim it.”</div>
          {prompt && <div style={{padding: '12px 20px', fontFamily: FONT, fontSize: 30, opacity: request,
            color: theme.a2}}>{prompt}</div>}
          {reply && <div style={{padding: '16px 20px', borderRadius: 16, background: '#295550',
            fontFamily: FONT, fontWeight: 800, fontSize: 34, color: theme.a1, opacity: answer,
            transform: 'translateX(' + (1 - answer) * 26 + 'px)'}}>{reply}</div>}
        </Panel>
      </div>
    </>;
  };

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 6.1" title="Different Categories of Fine-Tuning"
    sub="What should the model return for the same message?" edition="One Message, Two Tasks" />,
  base: messageScene('l02', 'Start with a Pretrained Model', 'បន្តបង្វឹកលើឧទាហរណ៍តាមគោលដៅ'),
  classify: messageScene('l03', 'Classification Chooses a Fixed Label', 'Class ដែលបានកំណត់ជាមុន',
    'Allowed labels · Spam / Not Spam', 'Output label · Spam'),
  instruct: messageScene('l04', 'Instruction Fine-Tuning Produces a Response', 'ឆ្លើយតាម Instruction',
    'Instruction · Explain the suspicious wording', 'Example reply · “It promises a prize and asks you to click.”'),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l05')} en="Which Fine-Tuning Fits a Spam Filter?" kh="សាកទាយមុនមើលចម្លើយ" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt="The app needs one label." options={['Classification Fine-Tuning', 'Instruction Fine-Tuning']}
      correct={0} showAt={at('l05')} thinkId="h01" selectId="h02" revealAt={at('l06')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  answer: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="Use Classification for a Fixed Label" kh="ជ្រើសតែ Spam ឬ Not Spam" color={theme.a1} />
    <Checklist f={f} start={at('l06')} gap={30} rows={[
      {en: 'Train on labeled messages', kh: 'Message → Label', c: theme.a1},
      {en: 'Choose from two allowed classes', kh: 'Spam / Not Spam', c: theme.a2},
      {en: 'A focused goal is easier to train for', kh: 'គោលដៅឯកទេស', c: theme.a3},
    ]} />
  </>,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l07')} en="Match the Training to the Output" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l07')} rows={[
      {en: 'Classification → fixed label', kh: 'Message → Spam / Not Spam', c: theme.a1},
      {en: 'Instruction → generated response', kh: 'Instruction → ចម្លើយ', c: theme.a2},
      {en: 'Next · Prepare the spam dataset', kh: 'មេរៀន 6.2', c: theme.a3},
    ]} />
  </>,
};
export const Lesson61CategoriesOfFineTuning: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 6.1 · CATEGORIES OF FINE-TUNING" scenes={scenes} hues={{}} />;
