import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import timeline from './timeline.json';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';

export const compositionId = 'LessonA9TrainingWithGPUs';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#06120a', bg1: '#123020', ink: '#effff4', dim: '#c8ebd4', a1: '#76ff8f', a2: '#7fd6ff', a3: '#ff7f7f', gold: '#ffe27a', coral: '#ff7f7f', panel: '#0e2416', line: '#3f8a58', motif: 'grid'};
const K = makeKit(timeline as never, theme, 'lesson-10-9-appendix-a-training-with-gpus');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const Q = ({f, id, next, en, kh, prompt, options, correct, mono}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number; mono?: boolean}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} mono={mono} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
void KH; void ease; void pop; void ramp; void MONO; void box; void FONT;
const Device = ({f, s, d}: {f: number; s: number; d: number}) => {
  const mv = ease(ramp(f, s + d * 0.25, s + d * 0.5));
  return <div style={{...box, height: 470}}>
    {[['CPU', 0, theme.a2], ['GPU · cuda:0', 1, theme.a1]].map(([n, i, c]) => <div key={n as string} style={{position: 'absolute', left: (i as number) * 480, top: 0, width: 445, height: 300, borderRadius: 22, border: `4px solid ${c}`, background: `${c}10`}}>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c as string, padding: '14px 20px'}}>{n}</div></div>)}
    {['[1., 2., 3.]', '[4., 5., 6.]'].map((t, i) => <div key={t} style={{position: 'absolute', left: 30 + mv * 480, top: 90 + i * 80, fontFamily: MONO, fontSize: 32, fontWeight: 700, padding: '8px 18px', borderRadius: 12, background: theme.panel, border: `3px solid ${theme.a2}`}}>{t}</div>)}
    <div style={{position: 'absolute', left: 0, top: 350, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 25, color: theme.a1, opacity: ramp(f, s + d * 0.6, s + d * 0.6 + 12)}}>tensor([5., 7., 9.], device='cuda:0')</div>
    <div style={{position: 'absolute', left: 40, top: 310, fontFamily: MONO, fontSize: 28, color: theme.dim, opacity: ramp(f, s + d * 0.2, s + d * 0.2 + 10)}}>.to("cuda")</div>
  </div>;
};

const V = makeVisuals(theme);
const readings: Record<string, {title:string; sub:string; rows:[string,string][]}> = {
 availability:{title:'Choose an Available Device',sub:'ពិនិត្យថា CUDA អាចប្រើបានជាមុន',rows:[['torch.cuda.is_available()', 'True requires a CUDA-compatible setup'],['cuda:0 · cuda:1', 'លេខ GPU ចាប់ផ្តើមពីសូន្យ']]},
 mac:{title:'Apple Silicon Uses MPS',sub:'Mac M1 / M2 / M3 and newer',rows:[['torch.backends.mps.is_available()', 'ពិនិត្យមុនជ្រើសរើស mps'],['mps if available, otherwise cpu', 'Model និង Batch ត្រូវនៅលើ Device ដូចគ្នា']]},
 benchmark:{title:'A GPU Is Not Always Faster',sub:'ទិន្នន័យតូច៖ ការផ្ទេរអាចចំណាយពេលច្រើន',rows:[['Tiny toy model', 'CPU ↔ GPU transfer overhead can dominate'],['Exercise A.4: %timeit a @ b', 'សាកទំហំ Matrix ផ្សេងៗ ហើយវាស់ពេល']]},
 results:{title:'Single-GPU Book Results',sub:'Printed example · not a new local GPU benchmark',rows:[['3 epochs · 2 batches each', 'Loss: 0.75 → 0.65 → 0.44'],['Then 0.13 → 0.03 → 0.00', 'Loss បង្គត់ · ប្រៀបធៀបនឹង CPU']]},
 scaling:{title:'DDP Scaling Has Communication Costs',sub:'Idealized speedup is not a measured guarantee',rows:[['2 GPUs → ideally about half the time', 'ការផ្ញើ Gradient រវាង GPU ចំណាយពេល'],['8 GPUs → ideally about one eighth', 'សៀវភៅនេះមិនតម្រូវឱ្យមាន GPU ច្រើនទេ']]},
 setupDetails:{title:'DDP Setup: Rank and World Size',sub:'ដំណើរការជា Script មិនមែន Notebook',rows:[['MASTER_ADDR + MASTER_PORT', 'អាសយដ្ឋាន និង Port សម្រាប់ភ្ជាប់ Process'],['rank = GPU/process ID', 'world_size = total processes; set_device(rank)'],['NCCL · Gloo for the Windows example', 'mp.spawn បញ្ជូន rank ដោយស្វ័យប្រវត្តិ']]},
 loaderDetails:{title:'Let the Sampler Partition the Data',sub:'One process and one model replica per GPU',rows:[['DistributedSampler(train_ds)', 'DataLoader shuffle=False; sampler handles ordering'],['pin_memory=True · drop_last=True', 'Pinned host memory supports GPU transfer'],['sampler.set_epoch(epoch)', 'Current repository: change ordering each epoch']]},
 selection:{title:'Choose GPUs Without Editing the Script',sub:'CUDA_VISIBLE_DEVICES · terminal examples',rows:[['CUDA_VISIBLE_DEVICES=0', 'ជ្រើស GPU លេខ 0'],['CUDA_VISIBLE_DEVICES=0,2', 'ជ្រើស GPU លេខ 0 និង 2'],['python DDP-script.py', 'Use the repository script; not a notebook cell']]},
 logs:{title:'Each DDP Process Prints Its Own Logs',sub:'Book examples: one GPU and two GPUs',rows:[['Training accuracy 1.0 · test accuracy 1.0', 'Toy-data result, not general model quality'],['Process នីមួយៗបោះពុម្ពលទ្ធផលដាច់ដោយឡែក', 'if rank == 0: print(...) prints once'],['Current script defaults to a tiny dataset', 'For more than 2 GPUs, expand the data as documented']]},
 fabric:{title:'Optional: A Higher-Level Training API',sub:'The book also points to Fabric',rows:[['Fabric', 'ជម្រើសបន្ថែមសម្រាប់ Distributed Training'],['First master CPU / single GPU', 'Then scale when the workload warrants it']]}
};
const Reading: React.FC<{f:number;id:string;name:string}> = ({f,id,name}) => {const r=readings[name];return <><Heading f={f} start={at(id)} en={r.title} kh={r.sub}/><B.Steps f={f} s={at(id)} d={Math.min(dur(id),75)} items={r.rows}/></>};
const Doc: React.FC<{f:number;id:string;src:string;caption:string}> = ({f,id,src,caption}) => <><Heading f={f} start={at(id)} en={id==='r02'?'Move Tensors With Tensor.to':id==='r06'?'DDP: Model Copies and Different Minibatches':'DDP: Synchronize Gradients, Then Update'} kh='PyTorch · GPU training'/><V.RealImage f={f} start={at(id)} src={'images/lesson-10-9-appendix-a-training-with-gpus/'+src} fit='contain' zoom={0} bg='#fff' h={460} caption={caption}/></>;

const scenes = {
  availability: ({f}:{f:number}) => <Reading f={f} id='r01' name='availability' />,
  toDocs: ({f}:{f:number}) => <Doc f={f} id='r02' src='docs-tensor-to-summary.png' caption='docs.pytorch.org · Tensor.to' />,
  mac: ({f}:{f:number}) => <Reading f={f} id='r03' name='mac' />,
  benchmark: ({f}:{f:number}) => <Reading f={f} id='r04' name='benchmark' />,
  results: ({f}:{f:number}) => <Reading f={f} id='r05' name='results' />,
  bookSplit: ({f}:{f:number}) => <Doc f={f} id='r06' src='fig-a-12.png' caption='Raschka · Build a Large Language Model (From Scratch) · Fig. A.12 · p. 283' />,
  bookSync: ({f}:{f:number}) => <Doc f={f} id='r07' src='fig-a-13.png' caption='Raschka · Build a Large Language Model (From Scratch) · Fig. A.13 · p. 283' />,
  scaling: ({f}:{f:number}) => <Reading f={f} id='r08' name='scaling' />,
  setupDetails: ({f}:{f:number}) => <Reading f={f} id='r09' name='setupDetails' />,
  loaderDetails: ({f}:{f:number}) => <Reading f={f} id='r10' name='loaderDetails' />,
  selection: ({f}:{f:number}) => <Reading f={f} id='r11' name='selection' />,
  logs: ({f}:{f:number}) => <Reading f={f} id='r12' name='logs' />,
  fabric: ({f}:{f:number}) => <Reading f={f} id='r13' name='fabric' />,
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.9" title="Optimizing Training Performance with GPUs" sub="One device, one GPU, many GPUs" edition="Appendix A · Introduction to PyTorch" chips={['cuda', 'device', 'DDP']} />,
  device: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="Move Tensors With .to(&quot;cuda&quot;)" kh="[5., 7., 9.] on cuda:0" /><Device f={f} s={at('l02')} d={dur('l02')} /></>,
  quiz: ({f}: {f: number}) => <Q f={f} id="l03" next="l04" en="CPU Tensor + GPU Tensor?" kh="សាកទាយ" prompt="tensor_1 (cpu) + tensor_2 (cuda) →" options={['បូកបាន · works', 'RuntimeError']} correct={1} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l04')} en="This Addition Needs the Same Device" kh="RuntimeError" color={theme.a3} />
    <div style={box}><div style={{transform: `scale(${f < at('l04') + 10 ? 0 : pop(f, at('l04') + 10)})`}}><Panel glow={theme.a3} style={{background: '#2a0e0e'}}>
      <div style={{fontFamily: MONO, fontSize: 30, color: theme.a3, fontWeight: 700}}>RuntimeError</div>
      <div style={{fontFamily: MONO, fontSize: 25, marginTop: 10}}>Expected all tensors to be on the same device …</div>
      <div style={{fontFamily: KH, fontSize: 26, color: theme.dim, marginTop: 14}}>Tensor ទាំងអស់ ត្រូវនៅលើ Device តែមួយ</div></Panel></div></div></>,
  single: ({f}: {f: number}) => <><Heading f={f} start={at('l05')} en="Single GPU: Three Changes" kh="device · model.to · batch.to" />
    <B.Code f={f} s={at('l05')} d={dur('l05')} hi={[0, 1, 2, 4, 5]} hiAt={0.3} size={26} lines={['device = torch.device(', '  "cuda" if torch.cuda.is_available()', '  else "cpu")', 'model.to(device)', 'for features, labels in train_loader:', '  features = features.to(device)', '  labels = labels.to(device)', '  logits = model(features)']} /></>,
  multi: ({f}: {f: number}) => { const s = at('l06'), d = dur('l06'); return <><Heading f={f} start={s} en="Many GPUs: DistributedDataParallel" kh="Model មួយច្បាប់ក្នុង GPU នីមួយៗ" />
    <div style={{...box, display: 'flex', gap: 16}}>{[0, 1, 2, 3].map(i => { const st = s + 10 + i * 10; return <div key={i} style={{flex: 1, transform: `scale(${f < st ? 0 : pop(f, st)})`}}>
      <Panel glow={theme.a1} style={{textAlign: 'center', padding: '16px 8px', minHeight: 340}}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: theme.a1}}>GPU {i}</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: theme.dim, marginTop: 14}}>model copy</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: theme.a2, marginTop: 14, opacity: ramp(f, s + d * 0.35, s + d * 0.45)}}>data shard {i + 1}</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: theme.gold, marginTop: 14, opacity: ramp(f, s + d * 0.7, s + d * 0.8)}}>grads → avg</div></Panel></div>; })}</div>
    <div style={{position: 'absolute', top: 800, left: 64, right: 64, textAlign: 'center', fontFamily: FONT, fontSize: 24, color: theme.dim}}>4 GPUs shown as an example</div></>; },
  script: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="DDP-script.py in Four Calls" kh="mp.spawn: one process per GPU" />
    <B.Steps f={f} s={at('l07')} d={dur('l07')} items={[['init_process_group(...)', 'nccl · gloo on Windows'], ['DDP(model, device_ids=[rank])', 'wrap the model'], ['DistributedSampler(train_ds)', 'different data per GPU'], ['destroy_process_group()', 'clean exit']]} /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l08')} en="Appendix A Complete" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l08')} rows={[{en: 'Same device for tensors and model', kh: '.to(device)', c: theme.a1}, {en: 'Single GPU: device, model, batch', kh: 'device · model · batch', c: theme.a2}, {en: 'DDP splits data across GPUs', kh: 'gradients averaged', c: theme.gold}, {en: 'Next · Appendix D: training extras', kh: 'មេរៀន D.1', c: theme.a3}]} /></>,
};
export const LessonA9TrainingWithGPUs: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.9 · TRAINING WITH GPUS" scenes={scenes} hues={{answer: '#2a0e0e'}} /></>;
