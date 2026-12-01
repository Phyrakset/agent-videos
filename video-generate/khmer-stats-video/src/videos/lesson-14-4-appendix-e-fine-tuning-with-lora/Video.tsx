import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import timeline from './timeline.json';

export const compositionId = 'LessonE4FineTuningWithLoRA';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#0c0f24', bg1: '#24204e', ink: '#fbf8ef', dim: '#ddd8ee', a1: '#ffd36b', a2: '#8fe0ff', a3: '#ff8fc8', gold: '#ffd36b', coral: '#ff8fc8', panel: '#18183c', line: '#6a64a8', motif: 'rings'};
const K = makeKit(timeline as never, theme, 'lesson-14-4-appendix-e-fine-tuning-with-lora');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const Q = ({f, id, next, en, kh, prompt, options, correct}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
void KH; void ease; void pop; void MONO; void FONT; void ramp; void box;
const Paths = ({f, s, d}: {f: number; s: number; d: number}) => <div style={{...box, height: 470}}>
  {[['Linear (frozen W)', 0, theme.a2], ['LoRA: x → A → B × α/r', 1, theme.a3]].map(([t, i, c]) => { const st = s + 10 + (i as number) * d * 0.2;
    return <div key={t as string} style={{position: 'absolute', left: 120, top: 40 + (i as number) * 170, width: 560, opacity: ramp(f, st, st + 12)}}>
      <Panel glow={c as string} style={{padding: '22px', textAlign: 'center'}}><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c as string}}>{t}</div></Panel></div>; })}
  <div style={{position: 'absolute', left: 0, top: 150, fontFamily: MONO, fontSize: 44, fontWeight: 800, color: theme.ink}}>x</div>
  <div style={{position: 'absolute', left: 740, top: 120, width: 120, height: 120, borderRadius: '50%', border: `5px solid ${theme.a1}`, display: 'grid', placeItems: 'center', fontFamily: FONT, fontSize: 64, color: theme.a1,
    transform: `scale(${f < s + d * 0.45 ? 0 : pop(f, s + d * 0.45)})`}}>+</div>
  <div style={{position: 'absolute', left: 120, top: 400, fontFamily: MONO, fontSize: 24, color: theme.dim, opacity: ramp(f, s + d * 0.7, s + d * 0.8)}}>replace_linear_with_lora(model, rank, alpha)</div>
</div>;
const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson E.4" title="Parameter-Efficient Fine-Tuning with LoRA" sub="Code LoRA and fine-tune the spam classifier" edition="Appendix E · The Final Lesson" chips={['rank 16', 'alpha 16', '2.67 M']} />,
  layer: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="LoRALayer: A Random, B Zeros" kh="(α / r) · x @ A @ B" />
    <B.Code f={f} s={at('l02')} d={dur('l02')} hi={[2, 3, 4, 7]} hiAt={0.35} size={22} lines={['class LoRALayer(torch.nn.Module):', '    def __init__(self, in_dim, out_dim, rank, alpha):', '        self.A = Parameter(torch.empty(in_dim, rank))', '        kaiming_uniform_(self.A, a=math.sqrt(5))', '        self.B = Parameter(torch.zeros(rank, out_dim))', '        self.alpha, self.rank = alpha, rank', '    def forward(self, x):', '        return (self.alpha / self.rank) * (x @ self.A @ self.B)']} /></>,
  hyper: ({f}: {f: number}) => <><Heading f={f} start={at('l03')} en="Two Knobs: rank and alpha" kh="ចំនួន Parameter · ឥទ្ធិពល" />
    <B.Pair f={f} s={at('l03')} d={dur('l03')} left={['rank (r)', ['inner size of A and B', 'more rank → more parameters', 'adaptability vs efficiency']]} right={['alpha (α)', ['scales the LoRA output', 'how strongly it changes the layer', 'ឥទ្ធិពលលើ Output ដើម']]} /></>,
  wrap: ({f}: {f: number}) => <><Heading f={f} start={at('l04')} en="LinearWithLoRA = linear(x) + lora(x)" kh="B = 0 → ដូចមុនបេះបិទ" /><Paths f={f} s={at('l04')} d={dur('l04')} /></>,
  freeze: ({f}: {f: number}) => { const s = at('l05'), d = dur('l05'); const v = Math.round(124441346 * (1 - ease(ramp(f, s + d * 0.2, s + d * 0.5))));
    return <><Heading f={f} start={s} en="Freeze Every Original Weight" kh="requires_grad = False" />
      <B.Big f={f} s={s - 99} value={v} label="trainable parameters" sub={v === 0 ? 'then add LoRA · rank = 16 · alpha = 16' : 'before freezing: 124,441,346'} color={v === 0 ? theme.a3 : theme.a2} /></>; },
  quiz: ({f}: {f: number}) => <Q f={f} id="l06" next="l07" en="Trainable Parameters With LoRA?" kh="rank 16 · alpha 16" prompt="sum(p.numel() … requires_grad) →" options={['≈ 2.7 million', '≈ 60 million']} correct={0} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="2,666,528 Trainable · Almost 50× Fewer" kh="Accuracy មុន Train មិនប្រែ" color={theme.a1} />
    <B.Bars f={f} s={at('l07')} d={dur('l07')} digits={0} rows={[['full model', 124441346], ['LoRA only', 2666528]]} note="124,441,346 ÷ 2,666,528 ≈ 46.7 · accuracy still 46.25 / 45.00 / 48.75 %" /></>,
  train: ({f}: {f: number}) => <><Heading f={f} start={at('l08')} en="5 Epochs: Loss Drops Fast" kh="AdamW · lr = 8e-4 · weight_decay 0.1" />
    <B.Bars f={f} s={at('l08')} d={dur('l08')} compact digits={3} max={4} rows={[['ep1 · step 0', 3.82], ['ep1 · step 50', 0.346], ['ep1 · step 100', 0.063], ['ep2 · step 150', 0.054], ['ep3 · step 300', 0.02]]} note="train loss · Notebook log" /></>,
  result: ({f}: {f: number}) => <><Heading f={f} start={at('l09')} en="Final Accuracy on the Full Datasets" kh="LoRA ជោគជ័យ" color={theme.a3} />
    <B.Bars f={f} s={at('l09')} d={dur('l09')} digits={2} unit=" %" max={100} rows={[['train', 99.81], ['validation', 97.99], ['test', 96.67]]} note="only 2,666,528 parameters were trained" /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l10')} en="The End of the Book" kh="អរគុណដែលបានរៀនជាមួយគ្នា!" />
    <Checklist f={f} start={at('l10')} rows={[{en: 'Freeze W · train only A and B', kh: 'LoRA', c: theme.a1}, {en: '≈ 47× fewer trainable parameters', kh: 'test accuracy 96.67 %', c: theme.a2}, {en: 'Build a Large Language Model (From Scratch)', kh: 'ចប់សៀវភៅ', c: theme.a3}]} /></>,
};
export const LessonE4FineTuningWithLoRA: React.FC = () => <K.Shell topLabel="LESSON E.4 · FINE-TUNING WITH LORA" scenes={scenes} hues={{}} />;
