import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {LRChart} from '../appendix-kit/LRChart';
import timeline from './timeline.json';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';

export const compositionId = 'LessonD4ModifiedTrainingFunction';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#0e1430', bg1: '#22306a', ink: '#f4f6ff', dim: '#d2d8f5', a1: '#ffb35c', a2: '#5fe0d0', a3: '#ff6f61', gold: '#ffd166', coral: '#ff6f61', panel: '#18214a', line: '#5f6fb0', motif: 'hex'};
const K = makeKit(timeline as never, theme, 'lesson-13-4-appendix-d-modified-training-function');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const Q = ({f, id, next, en, kh, prompt, options, correct}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
const Chart = (p: React.ComponentProps<typeof LRChart>) => <div style={box}><Panel glow={theme.a1}><LRChart {...p} /></Panel></div>;
void KH; void ease; void pop; void MONO; void FONT; void Chart;
const V = makeVisuals(theme);
const Read: React.FC<{f:number;id:string;title:string;sub:string;rows:[string,string][]}> = ({f,id,title,sub,rows}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><B.Steps f={f} s={at(id)} d={75} items={rows}/></>;
const Source: React.FC<{f:number;id:string;title:string;sub:string;image:string;credit:string}> = ({f,id,title,sub,image,credit}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><V.RealImage f={f} start={at(id)} src={'images/lesson-13-4-appendix-d-modified-training-function/'+image} fit="contain" zoom={0} bg="#fff" h={460} caption={credit}/></>;
const scenes = {
 setup: ({f}:{f:number}) => <Read f={f} id="r01" title="Initialize the Training Bookkeeping" sub="9 Batch × 15 Epoch = 135 Update" rows={[["peak_lr = optimizer.param_groups[0]['lr']","អាន Peak ពី Optimizer"],["total_steps = len(train_loader) × n_epochs","warmup_steps=27 · global_step starts at −1"],["Reset gradients; increment global_step","Batch ដំបូងមាន Index 0 · model.train() រាល់ Epoch"],["lr_increment = (peak_lr − initial_lr) ÷ 27","≈ 0.0000366667 ក្នុងមួយ Warmup Step"]]} />,
 lrApply: ({f}:{f:number}) => <Read f={f} id="r02" title="Use the LR You Just Computed" sub="មុន Backward និង Optimizer Update" rows={[["For every optimizer.param_group: set lr","ប្រើ LR ដូចគ្នាលើ Parameter Groups ទាំងអស់"],["track_lrs.append(lr)","រក្សាទុកដើម្បីពិនិត្យ Schedule"],["Step 0: 0.00001 → step 27: 0.001","ដល់ Peak នៅពេលចូល Cosine Branch"]]} />,
 clipDocs: ({f}:{f:number}) => <Source f={f} id="r03" title="Clipping Changes Parameter Gradients" sub="loss.backward() → clip_grad_norm_ → step()" image="clip-api.png" credit="PyTorch · clip_grad_norm_" />,
 correction: ({f}:{f:number}) => <Read f={f} id="r04" title="Use the Current Notebook Corrections" sub="ចំណុចខុសគ្នាពីសៀវភៅ 2024" rows={[["Clipping: >= warmup_steps, not >","Index 27 ត្រូវ Clip ភ្លាម · Print ចាប់ពី 28"],["AdamW(..., lr=peak_lr, weight_decay=0.1)","ត្រូវ Pass LR · កំណត់ Variable តែឯងមិនគ្រប់គ្រាន់"],["Notebook peak_lr = 0.001","Print បង្ហាញ 5e−4 ប៉ុន្តែមិនបាន Pass ទៅ Optimizer"]]} />,
 adamw: ({f}:{f:number}) => <Source f={f} id="r05" title="AdamW Has Its Own LR Argument" sub="ប្រើ lr=peak_lr ឱ្យច្បាស់លាស់" image="adamw-lr.png" credit="PyTorch · AdamW · lr parameter" />,
 zeroGrad: ({f}:{f:number}) => <Source f={f} id="r06" title="Clear Old Gradients Each Batch" sub="optimizer.zero_grad() មុន Loss និង Backward" image="zero-grad.png" credit="PyTorch · Optimizer.zero_grad" />,
 monitoring: ({f}:{f:number}) => <Read f={f} id="r07" title="Evaluate, Count Tokens, Generate Samples" sub="ផ្នែកដែលបន្តពី train_model_simple" rows={[["tokens_seen += input_batch.numel()","eval_freq=5 · eval_iter=1 ក្នុង Demo"],["Store train_loss, val_loss, tokens_seen","ជាមួយ track_lrs · Return 4 Lists"],["Generate a sample after every epoch","GPT-2 tokenizer · start: Every effort moves you"]]} />,
 generalization: ({f}:{f:number}) => <Read f={f} id="r08" title="Lower Training Loss Is Not Generalization" sub="Source Run · មិនមែនលទ្ធផល Train ថ្មីនៅទីនេះ" rows={[["Notebook iter130: train1.312 / val6.158","Validation Gap ≈ 4.846 · Dataset តូច"],["Print iter130: train0.041 / val6.915","Run ផ្សេង · មិនត្រូវបញ្ចូល Log ទាំងពីរជាមួយគ្នា"],["Try more data; compare to train_model_simple","Book លើកទឹកចិត្តឱ្យពិសោធន៍ · គ្មានធានាថាឈ្នះជានិច្ច"]]} />,

  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson D.4" title="The Modified Training Function" sub="Warmup + cosine decay + gradient clipping" edition="Appendix D · Bells and Whistles for Training" chips={['D.1', 'D.2', 'D.3']} />,
  schedule: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="Each Iteration: Set the Learning Rate" kh="Warmup · Cosine · track_lrs" />
    <B.Code f={f} s={at('l02')} d={dur('l02')} hi={[0,2,7]} hiAt={0.3} size={23} lines={['if global_step < warmup_steps:', '    lr = initial_lr + global_step * lr_increment', 'else:', '    progress = (', '        (global_step - warmup_steps) /', '        (total_training_steps - warmup_steps))', '    lr = min_lr + (peak_lr - min_lr) * (', '        0.5 * (1 + math.cos(math.pi * progress)))']} /></>,
  clip: ({f}: {f: number}) => <><Heading f={f} start={at('l03')} en="Then: backward → clip (after warmup) → step" kh="max_norm = 1.0 · Current notebook: >= warmup_steps" />
    <B.Code f={f} s={at('l03')} d={dur('l03')} hi={[2, 3, 4, 5]} hiAt={0.3} size={23} lines={['loss = calc_loss_batch(', '    input_batch, target_batch, model, device)', 'loss.backward()', 'if global_step >= warmup_steps:', '    torch.nn.utils.clip_grad_norm_(', '        model.parameters(), max_norm=1.0)', 'optimizer.step()']} /></>,
  run: ({f}: {f: number}) => <><Heading f={f} start={at('l04')} en="Training Run: peak 0.001 · 15 Epochs" kh="Loss ចាប់ផ្ដើម ≈ 11" />
    <B.Bars f={f} s={at('l04') + dur('l04') * 0.3} d={dur('l04') * 0.6} compact digits={3} max={11} rows={[['iter 0', 10.969], ['iter 5', 9.337], ['iter 10', 7.823], ['iter 15', 6.343], ['iter 20', 6.083], ['iter 25', 5.677]]} note="train loss · initial_lr = min_lr = 0.00001 · Notebook" /></>,
  quiz: ({f}: {f: number}) => <Q f={f} id="l05" next="l06" en="After 15 Epochs on One Short Story…" kh="អត្ថបទថ្មី ឬចម្លង?" prompt="generated text at the end →" options={['អត្ថបទថ្មីទាំងស្រុង', 'ចម្លងពី Training Set']} correct={1} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="It Memorizes: Tiny Data, Many Epochs" kh="Overfitting · គោលបំណងអប់រំ" color={theme.a3} />
    <B.Pair f={f} s={at('l06')} d={dur('l06')} left={['Why', ['the-verdict.txt is tiny', '15 passes over it', 'Dataset តូច · Train ច្រើនដង']]} right={['Takeaway', ['educational run', 'shows coherent text can be learned', 'real runs: much more data']]} /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="Appendix D Complete" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l07')} rows={[{en: 'Warmup + cosine decay schedule', kh: 'set every step', c: theme.a1}, {en: 'Clip gradients after warmup', kh: 'max_norm 1.0', c: theme.a2}, {en: 'Next · Appendix E: LoRA', kh: 'មេរៀន E.1', c: theme.a3}]} /></>,
};
export const LessonD4ModifiedTrainingFunction: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live captionBudget={46} music={false} topLabel="LESSON D.4 · THE MODIFIED TRAINING FUNCTION" scenes={scenes} hues={{}} /></>;
