import {AnimatedPresenterDemo, presenterDemoFrames} from './presenter/Demo';
import {Lesson24SpecialContextTokens, compositionId as lesson24Id, durationInFrames as lesson24Frames} from './videos/lesson-2-4-special-context-tokens/Video';
import {Lesson25BytePairEncoding, compositionId as lesson25Id, durationInFrames as lesson25Frames} from './videos/lesson-2-5-byte-pair-encoding/Video';
import {Lesson23HowTokensGetTheirIDs, compositionId as lesson23Id, durationInFrames as lesson23Frames} from './videos/lesson-2-3-how-tokens-get-their-ids/Video';
import {Lesson27EmbeddingLayerLookup, compositionId as lesson27Id, durationInFrames as lesson27Frames} from './videos/lesson-2-7-embedding-layer-lookup/Video';
import {Lesson26SlidingWindowTrainingExamples, compositionId as lesson26Id, durationInFrames as lesson26Frames} from './videos/lesson-2-6-sliding-window-training-examples/Video';
import {Lesson22TokenizingText, compositionId as lesson22Id, durationInFrames as lesson22Frames} from './videos/lesson-2-2-tokenizing-text/Video';
import {Lesson21WordEmbeddings, compositionId as lesson21Id, durationInFrames as lesson21Frames} from './videos/lesson-2-1-word-embeddings/Video';
import {Lesson17RoadmapForBuildingAnLLM, compositionId as lesson17Id, durationInFrames as lesson17Frames} from './videos/lesson-1-7-roadmap-for-building-an-llm/Video';
import {Lesson16GPTDecoderOnlyLoop, compositionId as lesson16Id, durationInFrames as lesson16Frames} from './videos/lesson-1-6-gpt-decoder-only-loop/Video';
import {Lesson15GPT3TrainingData, compositionId as lesson15Id, durationInFrames as lesson15Frames} from './videos/lesson-1-5-gpt-3-training-data/Video';
import {Lesson14InsideTheTransformer, compositionId as lesson14Id, durationInFrames as lesson14Frames} from './videos/lesson-1-4-inside-the-transformer/Video';
import {Lesson13PretrainingAndFineTuning, compositionId as lesson13Id, durationInFrames as lesson13Frames} from './videos/lesson-1-3-pretraining-and-fine-tuning/Video';
import {Lesson12ApplicationsOfLLMsFullSection, compositionId as lesson12FullId, durationInFrames as lesson12FullFrames} from './videos/lesson-1-2-applications-of-llms-full-section/Video';
import {Lesson11WhatIsALargeLanguageModelFullSection, compositionId as fullLesson11Id, durationInFrames as fullLesson11Frames} from './videos/lesson-1-1-what-is-a-large-language-model-full-section/Video';
import {Lesson11WhatIsALargeLanguageModelEnglishTerms, compositionId as englishLesson11Id, durationInFrames as englishLesson11Frames} from './videos/lesson-1-1-what-is-an-llm-english-terms/Video';
import {Lesson11AIGuessesTheNextWord, compositionId as lesson11Id, durationInFrames as lesson11Frames} from './videos/lesson-1-1-ai-guesses-the-next-word/Video';
import {WebsiteDevelopmentWithAIPromoV2} from './videos/website-development-with-ai-promo-v2/Video';
import {WebsiteDevelopmentWithAIPromo} from './videos/website-development-with-ai-promo/Video';
import {durationInFrames as websiteDevAIPromoFrames} from './videos/website-development-with-ai-promo/config';
import {WhatIsStatisticsShort02} from './videos/what-is-statistics-short02/Video';
import {durationInFrames as whatIsStats02Frames} from './videos/what-is-statistics-short02/config';
import {WelcomeStatsDataScienceShort01} from './videos/welcome-stats-data-science-short01/Video';
import {durationInFrames as welcomeStats01Frames} from './videos/welcome-stats-data-science-short01/config';
import {DataScienceShort03Presenter} from './short03presenter/Video';
import {DataScienceShort03Narrated} from './short03voiced/Video';
import {durationInFrames as short03VoicedFrames} from './short03voiced/timeline';
import {DataScienceShort03} from './short03/Video';
import {durationInFrames as short03Frames} from './short03/timeline';
import {StatisticsShort02} from './short02/Video';
import {durationInFrames as short02Frames} from './short02/timeline';
import React from 'react';
import {Composition, Folder} from 'remotion';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './config/timeline';
import {loadFonts} from './fonts';
import {StatsExplainer} from './Video';

loadFonts();

export const RemotionRoot: React.FC = () => (
  <Folder name="Khmer-Stats">
    <Composition id={lesson24Id} component={Lesson24SpecialContextTokens} durationInFrames={lesson24Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson25Id} component={Lesson25BytePairEncoding} durationInFrames={lesson25Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson23Id} component={Lesson23HowTokensGetTheirIDs} durationInFrames={lesson23Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson27Id} component={Lesson27EmbeddingLayerLookup} durationInFrames={lesson27Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson26Id} component={Lesson26SlidingWindowTrainingExamples} durationInFrames={lesson26Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson22Id} component={Lesson22TokenizingText} durationInFrames={lesson22Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson21Id} component={Lesson21WordEmbeddings} durationInFrames={lesson21Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson17Id} component={Lesson17RoadmapForBuildingAnLLM} durationInFrames={lesson17Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson16Id} component={Lesson16GPTDecoderOnlyLoop} durationInFrames={lesson16Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson15Id} component={Lesson15GPT3TrainingData} durationInFrames={lesson15Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson14Id} component={Lesson14InsideTheTransformer} durationInFrames={lesson14Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson13Id} component={Lesson13PretrainingAndFineTuning} durationInFrames={lesson13Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson12FullId} component={Lesson12ApplicationsOfLLMsFullSection} durationInFrames={lesson12FullFrames} fps={30} width={1080} height={1920} />
    <Composition id={fullLesson11Id} component={Lesson11WhatIsALargeLanguageModelFullSection} durationInFrames={fullLesson11Frames} fps={30} width={1080} height={1920} />
    <Composition id={englishLesson11Id} component={Lesson11WhatIsALargeLanguageModelEnglishTerms} durationInFrames={englishLesson11Frames} fps={30} width={1080} height={1920} />
    <Composition id={lesson11Id} component={Lesson11AIGuessesTheNextWord} durationInFrames={lesson11Frames} fps={30} width={1080} height={1920} />
    <Composition id="WebsiteDevelopmentWithAIPromoV2" component={WebsiteDevelopmentWithAIPromoV2} durationInFrames={websiteDevAIPromoFrames} fps={30} width={1080} height={1920} />
    <Composition id="WebsiteDevelopmentWithAIPromo" component={WebsiteDevelopmentWithAIPromo} durationInFrames={websiteDevAIPromoFrames} fps={30} width={1080} height={1920} />
    <Composition id="WhatIsStatisticsShort02" component={WhatIsStatisticsShort02} durationInFrames={whatIsStats02Frames} fps={30} width={1080} height={1920} />
    <Composition id="WelcomeStatsDataScienceShort01" component={WelcomeStatsDataScienceShort01} durationInFrames={welcomeStats01Frames} fps={30} width={1080} height={1920} />
    <Composition id="DataScienceShort03Presenter" component={DataScienceShort03Presenter} durationInFrames={short03VoicedFrames} fps={30} width={1080} height={1920} />
    <Composition id="AnimatedPresenterDemo" component={AnimatedPresenterDemo} durationInFrames={presenterDemoFrames} fps={30} width={1080} height={1920} />
    <Composition id="DataScienceShort03Narrated" component={DataScienceShort03Narrated} durationInFrames={short03VoicedFrames} fps={30} width={1080} height={1920} />
    <Composition id="DataScienceShort03" component={DataScienceShort03} durationInFrames={short03Frames} fps={30} width={1080} height={1920} />
    <Composition id="StatisticsShort02" component={StatisticsShort02} durationInFrames={short02Frames} fps={30} width={1080} height={1920} />
    <Composition
      id="StatsExplainerKH"
      component={StatsExplainer}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{showTimingGuides: false}}
    />
    <Composition
      id="StatsExplainerKH-TimingGuides"
      component={StatsExplainer}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{showTimingGuides: true}}
    />
  </Folder>
);
