import React from 'react';
import {Puppet, blendPose, edge, ink, poses, type Outfit, type OutfitContext, type Pose, type PuppetProps} from '../puppet';

/** The people of the episode. Each is a Puppet in its own outfit. */
export type ActorProps = Omit<PuppetProps, 'costume' | 'seed' | 'extras'> & {seed?: string};
type DrawSlot = (context: OutfitContext) => React.ReactNode;

export type Actor<Extra = object> = React.FC<ActorProps & Extra>;

const shape = (fill: string, d: string) => <path {...edge} fill={fill} d={d}/>;
const shade = (fill: string, d: string) => <path fill={fill} d={d}/>;
const line = (d: string, stroke: string = ink.outline, strokeWidth = 5) =>
  <path {...edge} fill="none" stroke={stroke} strokeWidth={strokeWidth} d={d}/>;

const shirt = (colour: string, dark: string, hem = -87, trim?: string) => <>
  {shape(colour, `M-34-229Q1-245 36-225L49 ${hem}Q4 ${hem+13} -48 ${hem}Z`)}
  {shade(dark, `M-32-224L-12-231L-23 ${hem+3}L-45 ${hem-2}Z`)}
  {trim && line(`M-44 ${hem-9}Q4 ${hem+2} 45 ${hem-9}`,trim,5)}
</>;

const belt = (fromBehind: boolean, large = false) => <>
  {shape(ink.woodShade, 'M-41-141Q1-134 42-142L44-126Q4-117-43-125Z')}
  {!fromBehind && <rect {...edge} x={large ? -11 : 4} y="-142" width={large ? 24 : 13} height="17" rx="3" fill={ink.bronze}/>}
</>;

const toga = (colour: string, dark: string, stripe?: string): DrawSlot => ({fromBehind}) => {
  const fold = 'M24-238Q44-236 48-215Q41-192 31-180Q-4-143-47-125L-54-149Q-7-169 13-205Z';
  return <g transform={fromBehind ? 'scale(-1 1)' : undefined}>
    {shape(colour, fold)}
    {shade(dark,'M46-218Q42-186 10-165Q-18-141-47-128L-49-137Q12-168 30-199Z')}
    {stripe && line('M31-228Q33-207 14-185Q-16-158-45-145',stripe, stripe === ink.purple ? 12 : 6)}
  </g>;
};

const cape = (colour: string, dark: string, length: number): DrawSlot => ({cloak}) => <>
  {shape(colour,`M-31-231Q3-244 37-225Q44-163 ${67+cloak} ${length}Q14 ${length+18} ${-72+cloak} ${length+5}Q-52-148-31-231Z`)}
  {shade(dark,`M-29-225Q-25-169 ${-34+cloak} ${length+8}L${-69+cloak} ${length+4}Q-47-155-29-225Z`)}
</>;

const rearHair = (colour: string, dark: string) => <>
  {shape(colour,'M-57-18Q-50-63 0-62Q49-63 57-22Q62 6 53 25Q36 48 0 49Q-37 48-53 26Q-62 9-57-18Z')}
  {shade(dark,'M-52-19Q-49-41-30-51Q-50-4-31 35Q-48 28-52 17Z')}
  {line('M-26 36Q1 50 28 35',dark,3)}
</>;

const caesarHair = (look: 'young' | 'sick' | 'old'): DrawSlot => ({fromBehind}) => <>
  {fromBehind ? rearHair(ink.darkHair,ink.darkHairShade) : <>
    {shape(ink.darkHair, look === 'sick'
      ? 'M-57-16Q-58-62-10-62Q30-69 55-37L56-17L39-28L29-12L17-36L5-20L-4-39L-17-17L-24-34L-40-24L-50 3Z'
      : 'M-57-15Q-54-60-10-62Q35-64 55-39L57-21L45-32L34-24L26-34L15-27L6-37L-6-29L-15-37L-27-28L-37-35L-50-16L-56 1Z')}
    {shade(ink.darkHairShade,'M-54-16Q-51-43-28-53Q-40-42-42-29L-53-9Z')}
  </>}
  {look === 'old' && <>
    {shade(ink.silverShade,'M-54-23L-43-32L-46-13L-55 0ZM51-34L56-24L56-2L49-14Z')}
    {line('M-56-29Q-2-63 55-36',ink.greenShade,7)}
    {shape(ink.green,'M-44-35Q-55-43-49-51Q-35-52-30-41Q-37-54-26-58Q-15-56-16-46Q-15-60-4-61Q5-57 0-48Q9-62 19-57Q25-51 15-45Q30-54 41-49Q42-42 30-41L14-44L-5-44L-26-39Z')}
  </>}
</>;

const hoodBack = (colour: string, dark: string) => <>
  {shape(dark,'M-67 43Q-77 14-68-32Q-61-62-9-80Q42-72 64-38Q75-8 66 48Q0 70-67 43Z')}
  {shade(colour,'M-61-34Q-43-64-9-77Q40-67 61-36L52 25Q39-27-9-59Q-49-44-61-3Z')}
</>;
const hoodEdge = (colour: string, dark: string, rear: boolean) =>
  rear ? hoodBack(colour,dark) : <>
    {shape(colour,'M-62 40Q-73 2-62-31Q-52-58-9-75Q32-65 59-36Q68-6 62 42L47 48Q53 13 49-22Q26-49-10-56Q-49-40-54-10L-50 48Z')}
    {shade(dark,'M-62-30Q-68 12-57 42L-64 38Q-72 2-62-30Z')}
  </>;

const caesarBrows = ['M-9-13L10-14','M-9-17L10-19'] as const;
const caesarOutfits: Record<'young' | 'sick' | 'old', Outfit> = {
  young: {width: .89, smugBrows: caesarBrows, sleeve: ink.white, body: shirt(ink.white,ink.whiteShade), front: toga(ink.white,ink.whiteShade,ink.purple), headTop: caesarHair('young')},
  sick: {width: .91, eyeScale: .82, sleeve: ink.blueGrey,
    body: shirt(ink.blueGrey,ink.blueGreyShade,-79), back: cape(ink.blueGrey,ink.blueGreyShade,-32),
    front: toga(ink.blueGrey,ink.blueGreyShade), headBack: hoodBack(ink.blueGrey,ink.blueGreyShade),
    headTop: context => <>{sickHair(context)}{hoodEdge(ink.blueGrey,ink.blueGreyShade,context.fromBehind)}</>},
  old: {width: .96, smugBrows: caesarBrows, sleeve: ink.crimson, body: shirt(ink.crimson,ink.crimsonShade),
    front: toga(ink.marble,ink.marbleShade,ink.bronze), headTop: caesarHair('old')},
};
const sickHair = caesarHair('sick');

const bandana = (colour: string, dark: string, big = false, hair: string = ink.darkHair, hairDark: string = ink.darkHairShade): DrawSlot => ({fromBehind}) => <>
  {fromBehind && rearHair(hair,hairDark)}
  {shape(colour, big
    ? 'M-64-12Q-64-64-12-67Q40-73 63-39L65-8Q15-21-24-9L-54-6L-63 21L-78 25L-75 4Z'
    : 'M-61-14Q-57-65-9-65Q38-67 58-35L61-21Q-5-35-54-16L-59 9L-75 19L-76 5Z')}
  {shade(dark,big ? 'M-63-13Q-4-30 63-19L65-8Q7-20-54-6Z' : 'M-60-19Q-13-40 58-30L61-21Q-4-35-54-16Z')}
  {shape(colour,'M-61-24Q-78-31-81-16Q-83-4-68-6Q-54-7-54-18Z')}
</>;

const beard = (colour: string, dark: string, long = false): DrawSlot => ({fromBehind}) =>
  fromBehind ? null : <>
    {shape(colour,long
      ? 'M-54 4Q-50 33-19 40Q1 48 20 38Q44 29 49 8Q58 57 24 83L6 104L-10 86Q-51 74-54 4Z'
      : 'M-55 3Q-48 32-20 42Q0 50 21 42Q46 32 54 4Q64 48 38 67Q26 79-2 77Q-32 81-49 59Q-63 44-55 3Z')}
    {shade(dark,long ? 'M-52 23Q-38 69-4 90L6 101Q-50 77-52 23Z' : 'M-53 23Q-41 69 8 74Q-50 84-55 35Z')}
  </>;

const bossBandana = bandana(ink.red,ink.redShade,false,ink.blackHair,ink.blackHairShade);
const bossBeard = beard(ink.blackHair,ink.blackHairShade);
const boss: Outfit = {
  width: 1.45, sleeveShape: null,
  body: ({fromBehind}) => <>
    {shirt(ink.marble,ink.marbleShade)}
    {shade(ink.blueGrey,'M-35-211Q-1-199 37-212L39-190Q0-177-38-189ZM-40-168Q2-157 41-169L43-146Q3-136-42-148ZM-43-121Q0-109 44-123L46-102Q2-90-45-102Z')}
    {belt(fromBehind,true)}
  </>,
  headTop: context => <>
    {bossBandana(context)}{bossBeard(context)}
    <ellipse {...edge} cx="-56" cy="24" rx="7" ry="11" fill="none" stroke={ink.bronze}/>
  </>,
};

const kidBandana = bandana(ink.blue,ink.blueShade,true);
const kid: Outfit = {
  width: .92, sleeve: ink.river, eyeScale: 1.35,
  sleeveShape: shape(ink.river,'M-5-17Q21-19 35-12L37 12Q17 17-5 15Z'),
  body: ({fromBehind}) => <>{shirt(ink.river,ink.riverShade,-81)}
    {line('M-43-132Q3-126 44-134',ink.tentShade,7)}
    {!fromBehind && line('M-7-128l-8 20m10-21 8 19',ink.tentShade,7)}
  </>,
  headTop: context => context.fromBehind ? kidBandana(context) : null,
  headFront: kidBandana,
};

const sideHair = (colour: string, dark: string): DrawSlot => ({fromBehind}) => <>
  {fromBehind && shape(colour,'M-58-10Q-34 8-25 21Q2 33 27 18Q44-3 57-15Q62 35 43 49Q5 70-42 48Q-62 31-58-10Z')}
  {shape(colour,'M-46-37Q-52-20-45 11Q-55 23-61 13Q-67-16-46-37ZM46-38Q66-19 61 11Q54 22 46 11Q52-11 46-38Z')}
  {shade(dark,'M-59-6L-49 12L-57 16Z')}
</>;
const doctorHair = sideHair(ink.silver,ink.silverShade);
const doctor: Outfit = {
  width: .88, sleeve: ink.tent, body: shirt(ink.tent,ink.tentShade,-26),
  front: ({fromBehind}) => <g transform={fromBehind ? 'scale(-1 1)' : undefined}>
    {line('M24-231Q2-179-35-126',ink.woodShade,9)}
    {shape(ink.wood,'M-51-130Q-34-137-15-126L-16-94Q-31-83-53-96Z')}
    {shape(ink.woodShade,'M-51-130Q-30-135-15-126L-18-113Q-36-108-52-116Z')}
    <circle cx="-34" cy="-115" r="4" fill={ink.bronze}/>
  </g>,
  headTop: context => <>{doctorHair(context)}{!context.fromBehind && shape(ink.silver,'M-42 25Q-27 45-14 39Q-1 50 19 38Q33 40 43 25Q34 58 0 63Q-33 58-42 25Z')}</>,
};

const sulla: Outfit = {
  width: .83, sleeve: ink.purple, body: shirt(ink.purple,ink.purpleShade,-69),
  front: toga(ink.purple,ink.purpleShade,ink.bronze),
  headTop: sideHair(ink.stone,ink.stoneShade),
  headFront: line('M-30 13Q-37 25-31 34M24 13Q32 24 27 35M-19-30Q0-34 19-30',ink.stoneShade,3),
};

const helmet = (colour: string, dark: string, crest = false): DrawSlot => ({fromBehind}) => <>
  {crest && <>
    {shape(ink.red,'M-36-52Q-48-81-37-99Q-9-108 16-96L24-54Z')}
    {shade(ink.redShade,'M-36-97Q-30-102-19-101L-15-55L-33-55Z')}
  </>}
  {shape(colour,fromBehind
    ? 'M-61-18Q-60-65-1-66Q50-68 61-26L58 28Q2 53-59 28Z'
    : 'M-61-21Q-59-65-1-66Q48-68 61-25L59 16L43 18L39-26Q2-38-42-21L-47 20L-61 18Z')}
  {shade(dark,'M-58-19Q-56-47-29-55Q-44-40-46-23L-49 15L-59 16Z')}
  {line(fromBehind ? 'M-58 23Q-2 43 57 23' : 'M-47-26Q-2-46 49-30',dark,4)}
</>;

const officer: Outfit = {
  width: 1.11, sleeve: ink.crimson, body: ({fromBehind}) => <>
    {shirt(ink.crimson,ink.crimsonShade)}
    {shape(ink.bronze,'M-34-229Q7-241 35-224L43-151Q6-134-42-151Z')}
    {shade(ink.bronzeShade,'M-34-227L-13-232L-21-147L-39-153Z')}
    {!fromBehind && line('M-25-199Q1-186 29-199M-25-173Q1-161 30-174',ink.bronzeShade,4)}
    {belt(fromBehind)}
  </>,
  back: cape(ink.redShade,ink.crimsonShade,-49), headTop: helmet(ink.bronze,ink.bronzeShade,true),
};

const combover: DrawSlot = ({fromBehind}) => fromBehind ? <>
  {shape(ink.darkHair,'M-59-13Q-27-2-19 14Q16 25 53-17Q63 9 54 28Q9 62-52 33Z')}
  {line('M-51-18Q-29-70 40-49M-47-15Q-13-59 36-43',ink.darkHair,4)}
</> : <>
  {shape(ink.darkHair,'M-59-11Q-61-47-33-51L-31-43Q-46-26-49 5Z')}
  {line('M-43-38Q-11-69 42-48M-45-29Q-16-57 34-43',ink.darkHair,4)}
</>;
const rings = (xs: number[]) => <>{xs.map(x => <path key={x} d={`M${x} -2v4`} stroke={ink.bronze} strokeWidth="2" strokeLinecap="round"/>)}</>;
const governor: Outfit = {
  width: 1.5, sleeve: ink.white, body: shirt(ink.white,ink.whiteShade,-85),
  front: toga(ink.white,ink.marbleShade), headTop: combover,
  headFront: line('M-20 40Q-1 53 22 40M-11 50Q2 56 16 49',ink.stoneShade,3),
  leftHandDetail: rings([4]), rightHandDetail: rings([3,7]),
};

const seerBeard = beard(ink.white,ink.whiteShade,true);
const seer: Outfit = {
  width: .87, sleeve: ink.stone,
  back: cape(ink.stone,ink.stoneShade,-60),
  body: <>
    {shape(ink.stone,'M-31-232Q5-246 35-225L53-30L37-39L27-22L11-34L-5-24L-20-34L-45-27Z')}
    {shade(ink.stoneShade,'M-31-226L-14-231L-27-34L-43-29Z')}
    {line('M-40-137Q2-127 43-139',ink.stoneShade,8)}
  </>,
  headBack: hoodBack(ink.stone,ink.stoneShade),
  headTop: context => <>{hoodEdge(ink.stone,ink.stoneShade,context.fromBehind)}{seerBeard(context)}</>,
};

export const Caesar: Actor<{look?: 'young' | 'sick' | 'old'}> = ({look = 'young', ...p}) =>
  <Puppet seed={`caesar:${look}`} face={look === 'sick' ? 'tired' : 'smug'} outfit={caesarOutfits[look]} {...p}/>;
export const Boss: Actor = p => <Puppet seed="boss" face="calm" outfit={boss} {...p}/>;
export const Kid: Actor = ({scale = 1,...p}) => <Puppet seed="kid" face="hopeful" outfit={kid} {...p} scale={scale * .78}/>;
export const Doctor: Actor = ({pose = 'idle', ...p}) => {
  const posture: Pose = typeof pose === 'string' ? poses[pose] : pose;
  return <Puppet seed="doctor" face="scared" outfit={doctor} pose={pose} lean={posture.lean ?? 6} {...p}/>;
};
export const Sulla: Actor = p => <Puppet seed="sulla" face="cold" outfit={sulla} {...p}/>;
export const Officer: Actor = p => <Puppet seed="officer" face="smug" outfit={officer} {...p}/>;
export const Governor: Actor = p => <Puppet seed="governor" face="eager" outfit={governor} {...p}/>;
export const Seer: Actor = p => <Puppet seed="seer" face="sad" closedEye="left" outfit={seer} {...p}/>;

const cap = (colour: string, dark: string): DrawSlot => ({fromBehind}) => <>
  {fromBehind && rearHair(ink.darkHair,ink.darkHairShade)}
  {shape(colour,'M-57-21Q-59-59-21-66Q17-72 43-48L57-30L69-21Q14-19-56-11Z')}
  {shade(dark,'M-54-26Q-26-36 46-35L67-22Q10-24-55-13Z')}
</>;
const straw: DrawSlot = ({fromBehind}) => <>
  {fromBehind && rearHair(ink.darkHair,ink.darkHairShade)}
  {shape(ink.hair,'M-45-44L-34-73Q0-86 32-70L44-45Q75-45 83-29Q74-16 21-21Q-60-15-82-28Q-85-39-45-44Z')}
  {shade(ink.hairShade,'M-44-47Q1-53 43-47L47-38Q1-44-48-37Z')}
</>;
const topknot: DrawSlot = ({fromBehind}) => <>
  {shape(ink.blackHair,'M-15-58Q-28-77-16-86Q-9-96 5-90Q19-85 12-73L3-58Z')}
  {fromBehind ? rearHair(ink.blackHair,ink.blackHairShade) : shape(ink.blackHair,'M-56-24Q-38-63-6-63Q33-64 53-38L56-24Q13-50-32-32L-49-17Z')}
</>;
const shaved: DrawSlot = ({fromBehind}) => fromBehind ? null : line('M24-44L39-28M27-32l9-9',ink.stoneShade,3);
const sailorBeard = beard(ink.darkHair,ink.darkHairShade);
const pirateHood: DrawSlot = ({fromBehind}) => hoodEdge(ink.blueGrey,ink.blueGreyShade,fromBehind);

const pirateOutfits: Outfit[] = [
  {width: 1.18, sleeve: ink.green, body: shirt(ink.green,ink.greenShade), headTop: context => <>{cap(ink.wood,ink.woodShade)(context)}{sailorBeard(context)}</>},
  {width: 1.34, sleeveShape: null, body: shirt(ink.wood,ink.woodShade,-83), headTop: shaved},
  {width: .95, sleeve: ink.blueGrey, body: shirt(ink.blueGrey,ink.blueGreyShade), headTop: bandana(ink.green,ink.greenShade)},
  {width: .84, sleeve: ink.yellowShade, body: shirt(ink.yellowShade,ink.woodShade,-98), headTop: straw},
  {width: 1.07, sleeveShape: null, body: shirt(ink.redShade,ink.crimsonShade), headTop: topknot},
  {width: 1.25, sleeve: ink.marble, body: boss.body, headBack: hoodBack(ink.blueGrey,ink.blueGreyShade), headTop: pirateHood},
];

const select = <T,>(choices: readonly T[], variant: number) =>
  choices[((Math.trunc(variant) % choices.length) + choices.length) % choices.length] ?? choices[0];
const crewFaces = ['tired','angry','question','eager','proud','cold'] as const;
export const Pirate: Actor<{variant?: number}> = ({variant = 0, ...p}) =>
  <Puppet seed={`pirate:${variant}`} face={select(crewFaces,variant)} outfit={select(pirateOutfits,variant)} {...p}/>;

const romanOutfits: Outfit[] = [
  {width: .96, headTop: caesarHair('young')},
  {width: 1.17, headTop: sideHair(ink.stone,ink.stoneShade), eyeScale: .89},
  {width: 1.28, headTop: combover},
  {width: .88, headTop: ({fromBehind}) => fromBehind ? rearHair(ink.blackHair,ink.blackHairShade)
    : shape(ink.blackHair,'M-55-21Q-57-45-36-48Q-32-63-11-59Q7-72 23-57Q49-59 58-31L49-25Q32-38 20-33Q4-45-13-33Q-30-40-48-19Z')},
  {width: 1.09, headTop: ({fromBehind}) => fromBehind ? rearHair(ink.wood,ink.woodShade)
    : shape(ink.wood,'M-56-19Q-51-59-12-63Q37-65 53-38L56-21Q18-47-23-32L-54-10Z')},
];
const romanTrim = [ink.crimson,ink.blue,ink.bronze,ink.green,ink.stoneShade];
export const Roman: Actor<{variant?: number; senator?: boolean}> = ({variant = 0, senator, ...p}) =>
  <Puppet seed={`roman:${variant}:${senator}`} face="calm" outfit={{...select(romanOutfits,variant),
    sleeve: ink.marble, body: shirt(ink.marble,ink.marbleShade,-84,select(romanTrim,variant)),
    front: toga(ink.marble,ink.marbleShade,senator ? ink.purple : undefined)}} {...p}/>;

const townOutfits: Outfit[] = [
  {width: 1.05, sleeve: ink.blueGrey, body: shirt(ink.blueGrey,ink.blueGreyShade), headTop: caesarHair('young')},
  {width: 1.21, sleeve: ink.red, body: shirt(ink.red,ink.redShade), headTop: cap(ink.marble,ink.marbleShade),
    front: ({fromBehind}) => fromBehind ? line('M-42-147Q1-138 42-147',ink.tent,6) :
      shape(ink.tent,'M-22-188L23-187L39-86Q1-74-37-86Z')},
  {width: .94, sleeve: ink.green, body: shirt(ink.green,ink.greenShade), headTop: cap(ink.blue,ink.blueShade)},
  {width: 1.03, sleeve: ink.wood, body: shirt(ink.wood,ink.woodShade),
    front: ({fromBehind}) => <g transform={fromBehind ? 'scale(-1 1)' : undefined}>
      {line('M-28-227Q-2-176 42-129',ink.tentShade,8)}
      {shape(ink.hill,'M24-132L57-142L60-113L37-103Z')}
      {line('M31-122L56-131M35-113L57-123',ink.hillShade,3)}
    </g>},
  {width: .88, sleeve: ink.purple, body: shirt(ink.purple,ink.purpleShade,-19,ink.crimson),
    headBack: shape(ink.darkHair,'M38-35Q60-57 71-36Q82-16 63-2L45-6Z'),
    headTop: ({fromBehind}) => fromBehind ? rearHair(ink.darkHair,ink.darkHairShade)
      : shape(ink.darkHair,'M-59-19Q-62-62-6-62Q44-66 59-26L55 5Q43-28 17-42Q-13-14-59-12Z')},
];
export const Townsman: Actor<{variant?: number}> = ({variant = 0, ...p}) =>
  <Puppet seed={`town:${variant}`} face="calm" outfit={select(townOutfits,variant)} {...p}/>;

const marineWidths = [.94,1.07,1.16,1.26];
const marineMetal = [ink.bronze,ink.silver,ink.bronze,ink.stone];
export const Marine: Actor<{variant?: number}> = ({variant = 0, ...p}) =>
  <Puppet seed={`marine:${variant}`} face="calm" outfit={{
    width: select(marineWidths,variant), sleeve: ink.crimson,
    body: ({fromBehind}) => <>{shirt(ink.crimson,ink.crimsonShade)}{belt(fromBehind)}</>,
    headTop: helmet(select(marineMetal,variant),variant === 1 ? ink.silverShade : variant === 3 ? ink.stoneShade : ink.bronzeShade),
  }} {...p}/>;

const threatStart: Pose = poses.idle;
const threatNear: Pose = {...poses.idle, rightArm: [[35,-208],[72,-189],[30,-218]], pointRightHand: true};
const threatAcross: Pose = {...poses.idle, rightArm: [[35,-208],[72,-188],[-10,-213]], pointRightHand: true};
const ease = (t: number) => t*t*(3-2*t);
export const threatPose = (t: number): Pose => {
  const time = Math.max(0,Math.min(1,t));
  if (time < .3) return {...blendPose(threatStart,threatNear,ease(time/.3)), pointRightHand: time > .1};
  if (time < .8) return blendPose(threatNear,threatAcross,ease((time-.3)/.5));
  return {...blendPose(threatAcross,threatStart,ease((time-.8)/.2)), pointRightHand: time < .93};
};

export const boundPose: Pose = {...poses.idle,
  leftArm: [[-35,-208],[-38,-166],[-29,-129]],
  rightArm: [[35,-208],[39,-165],[29,-129]], leftArmInFront: true};

export const RopeWrap: React.FC<{frame: number; slip?: number}> = ({frame,slip = 0}) => {
  const slide = Math.max(0,Math.min(1,slip));
  return <g transform={`translate(0 ${slide*131}) scale(${1-slide*.08} 1)`}>
    {Array.from({length: 6},(_,i) => {
      const y = -215+i*15;
      const half = 45 + i;
      const wobble = slide * Math.sin(frame/8+i) * 2;
      return <g key={i} transform={`translate(${wobble} ${y})`}>
        {shape(ink.hill,`M${-half} 1Q0 8 ${half} 0L${half+1} 10Q0 19 ${-half-1} 11Z`)}
        {shade(ink.hillShade,`M${-half} 7Q0 15 ${half} 6V9Q0 18 ${-half} 10Z`)}
      </g>;
    })}
  </g>;
};

const lettering = 'Ink Free, Segoe Print, Comic Sans MS, cursive';
export const PriceTag: React.FC<{x: number; y: number; scale?: number; crossed?: number; second?: number}> =
  ({x,y,scale=1,crossed=0,second=0}) => <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {line('M-35-22Q-76-53-58-74Q-47-84-39-42L-35-22',ink.woodShade,5)}
    {shape(ink.woodShade,'M-32-28L83-27L87 34L-32 36L-53 5Z')}
    {shape(ink.hill,'M-34-33L79-31L82 29L-34 31L-55 0Z')}
    <circle {...edge} cx="-36" r="5" fill={ink.woodShade}/>
    <g fontFamily={lettering} fontWeight="900" fontSize="35" fill={ink.outline}>
      <text x="-23" y="11">20</text>
      <text x="31" y="11" opacity={Math.max(0,Math.min(1,second))}>50</text>
    </g>
    {crossed > 0 && line(`M-25 11l${52*Math.min(1,crossed)} ${-23*Math.min(1,crossed)}`)}
  </g>;

export const Tag: React.FC<{x: number; y: number; text: string; pop?: number}> =
  ({x,y,text,pop=1}) => <g transform={`translate(${x} ${y}) scale(${pop})`}>
    <path {...edge} fill={ink.redShade} d="M-38-55H505L490 49H-53Z" transform="translate(8 9)"/>
    <path {...edge} fill={ink.tent} d="M-38-55H505L490 49H-53Z"/>
    <text x="226" y="16" textAnchor="middle" fontFamily={lettering}
      fontWeight="900" fontSize="42" fill={ink.outline}>{text}</text>
  </g>;
