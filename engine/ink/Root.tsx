import {Ep05Samples, EP05_SAMPLES_FRAMES} from './ep05/v3/samples';
import {InkShortFile, calcInkShortFile, INK_SHORT_FILE_DEFAULT, InkShortEp04S01, INK_SHORT_EP04_S01_FRAMES, InkShortEp04S02, INK_SHORT_EP04_S02_FRAMES, InkShortEp04S03, INK_SHORT_EP04_S03_FRAMES, InkShortEp01S01, INK_SHORT_EP01_S01_FRAMES, InkShortEp01S02, INK_SHORT_EP01_S02_FRAMES, InkShortEp02S01, INK_SHORT_EP02_S01_FRAMES, InkShortEp02S02, INK_SHORT_EP02_S02_FRAMES, InkShortEp02S03, INK_SHORT_EP02_S03_FRAMES, InkShortEp03S01, INK_SHORT_EP03_S01_FRAMES, InkShortEp03S02, INK_SHORT_EP03_S02_FRAMES, InkShortEp03S03, INK_SHORT_EP03_S03_FRAMES} from './compositions/InkShort';
import {Composition} from 'remotion';
import {CardLibrary, CARD_LIBRARY_FRAMES} from './compositions/CardLibrary';
import {CardLibrary2, CARD_LIBRARY2_FRAMES} from './compositions/CardLibrary2';
import {InkFirstMin, INK_FIRSTMIN_FRAMES, InkFirstMinV2, INK_FIRSTMIN_V2_FRAMES, InkFirstMinV3, INK_FIRSTMIN_V3_FRAMES, InkFirstMinV5, INK_FIRSTMIN_V5_FRAMES, InkFirstMinV6, INK_FIRSTMIN_V6_FRAMES, InkBuilt, INK_BUILT_FRAMES, InkEp01Full, INK_EP01_FULL_FRAMES, InkEp01V11B, INK_EP01_V11B_FRAMES, InkEp02Min1Hybrid, INK_EP02_MIN1_HYBRID_FRAMES, InkEp02Min1Straight, INK_EP02_MIN1_STRAIGHT_FRAMES, InkEp02Full, INK_EP02_FULL_FRAMES, InkEp03Full, INK_EP03_FULL_FRAMES, InkCardTest, INK_CARDTEST_FRAMES} from './compositions/InkParts';
import {Test10} from './compositions/Test10';
import {BuildCardProof, BUILD_CARD_PROOF_FRAMES} from './compositions/BuildCardProof';
import {ExplainCardProof, EXPLAIN_CARD_PROOF_FRAMES} from './compositions/ExplainCardProof';
import {HotStone, HOT_STONE_PROOF_FRAMES} from './compositions/HotStoneProof';
import {Ep04, EP04_PARTS, partFrames} from './ep04/episode';
import {Ep05Min6, frames6, Ep05Min7, frames7, Ep05Min8, frames8, Ep05Min9, frames9, Ep05Full, framesFull} from './ep05/episode';
import {Ep05, minuteFrames, Ep05Min2, Ep05Min3, frames2, frames3, Ep05Min4, Ep05Min5, frames4, frames5} from './ep05/episode';
import {SlideProof, SLIDE_PROOF_FRAMES} from './compositions/SlideProof';
import {InkProof, INK_PROOF_FRAMES, Ink10, INK10_FRAMES} from './compositions/InkProof';
import {InkFull, INKFULL_FRAMES} from './ink/ep_full';
import {InkDirected, INKDIRECTED_FRAMES, calcInkDirected, DIRECTED_DEFAULT} from './ink/ep_directed';
import {Ink60, INK60_FRAMES, INK15_FRAMES} from './ink/ep1';
export const Root = () => (
  <>
    <Composition id="InkShortFile" component={InkShortFile} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={INK_SHORT_FILE_DEFAULT} calculateMetadata={calcInkShortFile}/>
    <Composition id="InkShortEp01S01" component={InkShortEp01S01} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP01_S01_FRAMES}/>
    <Composition id="InkShortEp01S02" component={InkShortEp01S02} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP01_S02_FRAMES}/>
    <Composition id="InkShortEp02S01" component={InkShortEp02S01} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP02_S01_FRAMES}/>
    <Composition id="InkShortEp02S02" component={InkShortEp02S02} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP02_S02_FRAMES}/>
    <Composition id="InkShortEp02S03" component={InkShortEp02S03} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP02_S03_FRAMES}/>
    <Composition id="InkShortEp03S01" component={InkShortEp03S01} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP03_S01_FRAMES}/>
    <Composition id="InkShortEp03S02" component={InkShortEp03S02} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP03_S02_FRAMES}/>
    <Composition id="InkShortEp03S03" component={InkShortEp03S03} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP03_S03_FRAMES}/>
    <Composition id="InkShortEp04S01" component={InkShortEp04S01} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP04_S01_FRAMES}/>
    <Composition id="InkShortEp04S02" component={InkShortEp04S02} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP04_S02_FRAMES}/>
    <Composition id="InkShortEp04S03" component={InkShortEp04S03} width={1080} height={1920} fps={30} durationInFrames={INK_SHORT_EP04_S03_FRAMES}/>
    <Composition id="Ep05Samples" component={Ep05Samples} width={1920} height={1080} fps={30} durationInFrames={EP05_SAMPLES_FRAMES}/>
    <Composition id="CardLibrary" component={CardLibrary} width={1920} height={1080} fps={30} durationInFrames={CARD_LIBRARY_FRAMES}/>
    <Composition id="CardLibrary2" component={CardLibrary2} width={1920} height={1080} fps={30} durationInFrames={CARD_LIBRARY2_FRAMES}/>
    <Composition id="InkFirstMin" component={InkFirstMin} width={1920} height={1080} fps={30} durationInFrames={INK_FIRSTMIN_FRAMES}/>
    <Composition id="InkFirstMinV2" component={InkFirstMinV2} width={1920} height={1080} fps={30} durationInFrames={INK_FIRSTMIN_V2_FRAMES}/>
    <Composition id="InkFirstMinV3" component={InkFirstMinV3} width={1920} height={1080} fps={30} durationInFrames={INK_FIRSTMIN_V3_FRAMES}/>
    <Composition id="InkFirstMinV5" component={InkFirstMinV5} width={1920} height={1080} fps={30} durationInFrames={INK_FIRSTMIN_V5_FRAMES}/>
    <Composition id="InkFirstMinV6" component={InkFirstMinV6} width={1920} height={1080} fps={30} durationInFrames={INK_FIRSTMIN_V6_FRAMES}/>
    <Composition id="InkBuilt"component={InkBuilt} width={1920} height={1080} fps={30} durationInFrames={INK_BUILT_FRAMES}/>
    <Composition id="InkEp01Full" component={InkEp01Full} width={1920} height={1080} fps={30} durationInFrames={INK_EP01_FULL_FRAMES}/>
    <Composition id="InkEp01V11B" component={InkEp01V11B} width={1920} height={1080} fps={30} durationInFrames={INK_EP01_V11B_FRAMES}/>
    <Composition id="InkEp02Min1Hybrid" component={InkEp02Min1Hybrid} width={1920} height={1080} fps={30} durationInFrames={INK_EP02_MIN1_HYBRID_FRAMES}/>
    <Composition id="InkEp02Min1Straight" component={InkEp02Min1Straight} width={1920} height={1080} fps={30} durationInFrames={INK_EP02_MIN1_STRAIGHT_FRAMES}/>
    <Composition id="InkEp02Full" component={InkEp02Full} width={1920} height={1080} fps={30} durationInFrames={INK_EP02_FULL_FRAMES}/>
    <Composition id="InkEp03Full" component={InkEp03Full} width={1920} height={1080} fps={30} durationInFrames={INK_EP03_FULL_FRAMES}/>
    <Composition id="InkCardTest" component={InkCardTest} width={1920} height={1080} fps={30} durationInFrames={INK_CARDTEST_FRAMES}/>
    <Composition id="BuildCardProof" component={BuildCardProof} width={1920} height={1080} fps={30} durationInFrames={BUILD_CARD_PROOF_FRAMES}/>
    <Composition id="Ep05Min1" component={Ep05} width={1920} height={1080} fps={30} durationInFrames={minuteFrames}/>
    <Composition id="Ep05Min2" component={Ep05Min2} width={1920} height={1080} fps={30} durationInFrames={frames2}/>
    <Composition id="Ep05Min3" component={Ep05Min3} width={1920} height={1080} fps={30} durationInFrames={frames3}/>
    <Composition id="Ep05Min4" component={Ep05Min4} width={1920} height={1080} fps={30} durationInFrames={frames4}/>
    <Composition id="Ep05Min5" component={Ep05Min5} width={1920} height={1080} fps={30} durationInFrames={frames5}/>
    <Composition id="Ep05Min6" component={Ep05Min6} width={1920} height={1080} fps={30} durationInFrames={frames6}/>
    <Composition id="Ep05Min7" component={Ep05Min7} width={1920} height={1080} fps={30} durationInFrames={frames7}/>
    <Composition id="Ep05Min8" component={Ep05Min8} width={1920} height={1080} fps={30} durationInFrames={frames8}/>
    <Composition id="Ep05Min9" component={Ep05Min9} width={1920} height={1080} fps={30} durationInFrames={frames9}/>
    <Composition id="Ep05Full" component={Ep05Full} width={1920} height={1080} fps={30} durationInFrames={framesFull}/>
    <Composition id="Ep04" component={Ep04} defaultProps={{look: 'mix' as const, part: null as number | null}} width={1920} height={1080} fps={30} durationInFrames={partFrames(null)}/>
    {EP04_PARTS.map((_, i) => <Composition key={i} id={`Ep04Min${i + 1}`} component={Ep04} defaultProps={{look: 'mix' as const, part: i as number | null}} width={1920} height={1080} fps={30} durationInFrames={partFrames(i)}/>)}
    <Composition id="HotStoneProof" component={HotStone} width={1920} height={1080} fps={30} durationInFrames={HOT_STONE_PROOF_FRAMES}/>
    <Composition id="ExplainCardProof" component={ExplainCardProof} width={1920} height={1080} fps={30} durationInFrames={EXPLAIN_CARD_PROOF_FRAMES}/>
    <Composition id="Test10" component={Test10} width={1920} height={1080} fps={30} durationInFrames={330}/>
    <Composition id="SlideProof" component={SlideProof} width={1920} height={1080} fps={30} durationInFrames={SLIDE_PROOF_FRAMES}/>
    <Composition id="InkProof" component={InkProof} width={1920} height={1080} fps={30} durationInFrames={INK_PROOF_FRAMES}/>
    <Composition id="Ink60" component={Ink60} width={1920} height={1080} fps={30} durationInFrames={INK60_FRAMES}/>
    <Composition id="Ink15" component={Ink60} width={1920} height={1080} fps={30} durationInFrames={INK15_FRAMES}/>
    <Composition id="Ink10"component={Ink10} width={1920} height={1080} fps={30} durationInFrames={INK10_FRAMES}/>
    <Composition id="InkFull" component={InkFull} width={1920} height={1080} fps={30} durationInFrames={INKFULL_FRAMES}/>
    <Composition id="InkDirected" component={InkDirected} width={1920} height={1080} fps={30} durationInFrames={INKDIRECTED_FRAMES} defaultProps={{directed: DIRECTED_DEFAULT, resolved: null}} calculateMetadata={calcInkDirected}/>
  </>
);
