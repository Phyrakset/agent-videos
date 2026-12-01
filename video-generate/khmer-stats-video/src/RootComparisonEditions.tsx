import React from 'react';
import {Composition} from 'remotion';
import * as L11 from './videos/lesson-1-1-what-is-an-llm-comparison/Video';
import * as L12 from './videos/lesson-1-2-applications-of-llms-comparison/Video';
import * as L13 from './videos/lesson-1-3-pretraining-and-fine-tuning-comparison/Video';
import * as L14 from './videos/lesson-1-4-inside-the-transformer-comparison/Video';
import * as L15 from './videos/lesson-1-5-gpt-3-training-data-comparison/Video';
import * as L16 from './videos/lesson-1-6-gpt-decoder-only-loop-comparison/Video';
import * as L17 from './videos/lesson-1-7-roadmap-for-building-an-llm-comparison/Video';
import * as L21 from './videos/lesson-2-1-word-embeddings-comparison/Video';
import * as L22 from './videos/lesson-2-2-tokenizing-text-comparison/Video';
import * as L23 from './videos/lesson-2-3-how-tokens-get-their-ids-comparison/Video';
import * as L24 from './videos/lesson-2-4-special-context-tokens-comparison/Video';
import * as L25 from './videos/lesson-2-5-byte-pair-encoding-comparison/Video';
import * as L26 from './videos/lesson-2-6-sliding-window-comparison/Video';
import * as L27 from './videos/lesson-2-7-embedding-layer-lookup-comparison/Video';
import * as L28 from './videos/lesson-2-8-encoding-word-positions/Video';
import * as L28V from './videos/lesson-2-8-encoding-word-positions-voiced/Video';
import * as L31 from './videos/lesson-3-1-modeling-long-sequences/Video';
import * as L32 from './videos/lesson-3-2-attention-mechanisms/Video';
import * as L33 from './videos/lesson-3-3-simple-self-attention/Video';
import * as L34 from './videos/lesson-3-4-trainable-self-attention/Video';
import * as L35 from './videos/lesson-3-5-causal-attention/Video';
import * as L36 from './videos/lesson-3-6-multi-head-attention/Video';
import * as L41 from './videos/lesson-4-1-coding-llm-architecture/Video';
import * as L42 from './videos/lesson-4-2-layer-normalization/Video';
import * as V31 from './videos/lesson-3-1-modeling-long-sequences-voiced/Video';
import * as V32 from './videos/lesson-3-2-attention-mechanisms-voiced/Video';
import * as V33 from './videos/lesson-3-3-simple-self-attention-voiced/Video';
import * as V34 from './videos/lesson-3-4-trainable-self-attention-voiced/Video';
import * as V35 from './videos/lesson-3-5-causal-attention-voiced/Video';
import * as V36 from './videos/lesson-3-6-multi-head-attention-voiced/Video';
import * as V41 from './videos/lesson-4-1-coding-llm-architecture-voiced/Video';
import * as V42 from './videos/lesson-4-2-layer-normalization-voiced/Video';
import * as L43 from './videos/lesson-4-3-feed-forward-gelu/Video';
import * as L44 from './videos/lesson-4-4-shortcut-connections/Video';
import * as L45 from './videos/lesson-4-5-transformer-block/Video';
import * as V43 from './videos/lesson-4-3-feed-forward-gelu-voiced/Video';
import * as V44 from './videos/lesson-4-4-shortcut-connections-voiced/Video';
import * as L46 from './videos/lesson-4-6-coding-gpt-model/Video';
import * as V45 from './videos/lesson-4-5-transformer-block-voiced/Video';
import * as L47 from './videos/lesson-4-7-generating-text/Video';
import * as V46 from './videos/lesson-4-6-coding-gpt-model-voiced/Video';
import * as V47 from './videos/lesson-4-7-generating-text-voiced/Video';
// Comparison editions (L1.1–L2.7) and new full-section lessons (L2.8+; NEEDS NARRATION drafts render with reading captions) (VIDEO-METHOD.md). Separate entry: the shared Root.tsx and all earlier compositions stay untouched.
const C = (id: string, component: React.FC, d: number) => <Composition key={id} id={id} component={component} durationInFrames={d} fps={30} width={1080} height={1920} />;
export const RootComparisonEditions: React.FC = () => <>
  {C(L11.compositionId, L11.Lesson11WhatIsAnLLMComparison, L11.durationInFrames)}
  {C(L12.compositionId, L12.Lesson12ApplicationsOfLLMsComparison, L12.durationInFrames)}
  {C(L13.compositionId, L13.Lesson13PretrainingAndFineTuningComparison, L13.durationInFrames)}
  {C(L14.compositionId, L14.Lesson14InsideTheTransformerComparison, L14.durationInFrames)}
  {C(L15.compositionId, L15.Lesson15GPT3TrainingDataComparison, L15.durationInFrames)}
  {C(L16.compositionId, L16.Lesson16GPTDecoderOnlyLoopComparison, L16.durationInFrames)}
  {C(L17.compositionId, L17.Lesson17RoadmapForBuildingAnLLMComparison, L17.durationInFrames)}
  {C(L21.compositionId, L21.Lesson21WordEmbeddingsComparison, L21.durationInFrames)}
  {C(L22.compositionId, L22.Lesson22TokenizingTextComparison, L22.durationInFrames)}
  {C(L23.compositionId, L23.Lesson23HowTokensGetTheirIDsComparison, L23.durationInFrames)}
  {C(L24.compositionId, L24.Lesson24SpecialContextTokensComparison, L24.durationInFrames)}
  {C(L25.compositionId, L25.Lesson25BytePairEncodingComparison, L25.durationInFrames)}
  {C(L26.compositionId, L26.Lesson26SlidingWindowComparison, L26.durationInFrames)}
  {C(L27.compositionId, L27.Lesson27EmbeddingLayerLookupComparison, L27.durationInFrames)}
  {C(L28.compositionId, L28.Lesson28EncodingWordPositions, L28.durationInFrames)}
  {C(L28V.compositionId, L28V.Lesson28EncodingWordPositionsVoiced, L28V.durationInFrames)}
  {C(L31.compositionId, L31.Lesson31ModelingLongSequences, L31.durationInFrames)}
  {C(L32.compositionId, L32.Lesson32AttentionMechanisms, L32.durationInFrames)}
  {C(L33.compositionId, L33.Lesson33SimpleSelfAttention, L33.durationInFrames)}
  {C(L34.compositionId, L34.Lesson34TrainableSelfAttention, L34.durationInFrames)}
  {C(L35.compositionId, L35.Lesson35CausalAttention, L35.durationInFrames)}
  {C(L36.compositionId, L36.Lesson36MultiHeadAttention, L36.durationInFrames)}
  {C(L41.compositionId, L41.Lesson41CodingLLMArchitecture, L41.durationInFrames)}
  {C(L42.compositionId, L42.Lesson42LayerNormalization, L42.durationInFrames)}
  {C(V31.compositionId, V31.Lesson31ModelingLongSequencesVoiced, V31.durationInFrames)}
  {C(V32.compositionId, V32.Lesson32AttentionMechanismsVoiced, V32.durationInFrames)}
  {C(V33.compositionId, V33.Lesson33SimpleSelfAttentionVoiced, V33.durationInFrames)}
  {C(V34.compositionId, V34.Lesson34TrainableSelfAttentionVoiced, V34.durationInFrames)}
  {C(V35.compositionId, V35.Lesson35CausalAttentionVoiced, V35.durationInFrames)}
  {C(V36.compositionId, V36.Lesson36MultiHeadAttentionVoiced, V36.durationInFrames)}
  {C(V41.compositionId, V41.Lesson41CodingLLMArchitectureVoiced, V41.durationInFrames)}
  {C(V42.compositionId, V42.Lesson42LayerNormalizationVoiced, V42.durationInFrames)}
  {C(L43.compositionId, L43.Lesson43FeedForwardGELU, L43.durationInFrames)}
  {C(L44.compositionId, L44.Lesson44ShortcutConnections, L44.durationInFrames)}
  {C(L45.compositionId, L45.Lesson45TransformerBlock, L45.durationInFrames)}
  {C(V43.compositionId, V43.Lesson43FeedForwardGELUVoiced, V43.durationInFrames)}
  {C(V44.compositionId, V44.Lesson44ShortcutConnectionsVoiced, V44.durationInFrames)}
  {C(L46.compositionId, L46.Lesson46CodingGPTModel, L46.durationInFrames)}
  {C(V45.compositionId, V45.Lesson45TransformerBlockVoiced, V45.durationInFrames)}
  {C(L47.compositionId, L47.Lesson47GeneratingText, L47.durationInFrames)}
  {C(V46.compositionId, V46.Lesson46CodingGPTModelVoiced, V46.durationInFrames)}
  {C(V47.compositionId, V47.Lesson47GeneratingTextVoiced, V47.durationInFrames)}
</>;
