import React from 'react';
import {random} from 'remotion';
import {Head, type ClosedEye, type Extra, type Face, type Gaze, type Mouth} from './face';
import {edge, ink} from './tokens';

export type Point = readonly [number, number];
export type Limb = readonly [Point, Point, Point];
export type Pose = {
  leftArm: Limb; rightArm: Limb; leftLeg: Limb; rightLeg: Limb; tilt: number; openRightHand?: boolean; openLeftHand?: boolean; leftArmInFront?: boolean;
  lean?: number; rightArmOverHead?: boolean; levelWrists?: boolean; pointRightHand?: boolean;
};
const legs = {
  leftLeg: [[-20,-91],[-31,-44],[-37,0]],
  rightLeg: [[22,-91],[34,-46],[42,0]],
} as const;
const rotateVector = ([x,y]: Point, degrees: number): Point => {
  const angle = degrees * Math.PI / 180;
  return [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle)];
};
const restWrist = (x: number): Point => {
  const [localX, localY] = rotateVector([x,-49], 12);
  return [localX, localY - 91];
};

export const poses = {
  proud: {...legs, leftArm: [[-35,-208],[-80,-162],[-38,-135]],
    rightArm: [[35,-208],[59,-170],[48,-120]], tilt: -12},
  ready: {...legs, leftArm: [[-35,-208],[-58,-160],[-42,-119]],
    rightArm: [[35,-208],[65,-183],[74,-216]], tilt: -5},
  spread: {...legs, leftArm: [[-35,-208],[-88,-187],[-142,-212]],
    rightArm: [[35,-208],[87,-186],[145,-213]], tilt: -8},
  windup: {...legs, leftArm: [[-35,-208],[-50,-178],[-22,-163]],
    rightArm: [[35,-208],[66,-169],[40,-201]], tilt: 8},
  point: {...legs, leftArm: [[-35,-208],[-72,-167],[-37,-143]],
    rightArm: [[35,-208],[95,-213],[161,-225]], tilt: 6},
  folded: {leftLeg: [[-20,-91],[-23,-43],[-30,0]], rightLeg: [[22,-91],[29,-45],[25,0]],
    leftArm: [[-35,-208],[-53,-153],[31,-144]],
    rightArm: [[35,-208],[54,-152],[-28,-164]], tilt: -3},
  idle: {...legs, leftArm: [[-35,-208],[-48,-164],[-53,-122]],
    rightArm: [[35,-208],[47,-160],[45,-117]], tilt: 0},
  cheer: {...legs, leftArm: [[-35,-208],[-88,-237],[-102,-286]],
    rightArm: [[35,-208],[90,-238],[107,-285]], tilt: -9},
  clapOpen: {...legs, leftArm: [[-35,-208],[-82,-177],[-68,-143]],
    rightArm: [[35,-208],[80,-178],[67,-146]], tilt: -3},
  clapClosed: {...legs, leftArm: [[-35,-208],[-56,-172],[-6,-151]],
    rightArm: [[35,-208],[55,-173],[6,-151]], tilt: -3, leftArmInFront: true},
  shrug: {...legs, leftArm: [[-35,-208],[-74,-182],[-117,-209]],
    rightArm: [[35,-208],[75,-183],[118,-210]], tilt: 10, openRightHand: true},
  stomp: {...legs, leftLeg: [[-20,-91],[-59,-57],[-32,-32]],
    leftArm: [[-35,-208],[-69,-169],[-45,-140]],
    rightArm: [[35,-208],[85,-190],[74,-230]], tilt: 12},
  present: {...legs, leftArm: [[-35,-208],[-51,-163],[-42,-132]],
    rightArm: [[35,-208],[81,-172],[133,-187]], tilt: 5, openRightHand: true},
  reach: {...legs, leftArm: [[-35,-208],[-61,-182],[-52,-143]],
    rightArm: [[35,-208],[91,-219],[154,-237]], tilt: 12, openRightHand: true},
  lookUp: {...legs, leftArm: [[-35,-208],[-48,-164],[-53,-122]],
    rightArm: [[35,-208],[47,-160],[45,-117]], tilt: -17},
  sit: {leftLeg: [[-20,-91],[-55,-80],[-68,0]], rightLeg: [[22,-91],[58,-79],[73,0]],
    leftArm: [[-35,-208],[-57,-154],[-33,-112]],
    rightArm: [[35,-208],[61,-154],[36,-110]], tilt: 4, leftArmInFront: true},
  sitBack: {leftLeg: [[-20,-91],[-54,-78],[-65,0]], rightLeg: [[22,-91],[60,-77],[-35,-35]],
    leftArm: [[-35,-208],[-65,-158],restWrist(-84)],
    rightArm: [[35,-208],[70,-158],restWrist(84)], tilt: 7, lean: -12, levelWrists: true, leftArmInFront: true},
  armsCrossed: {...legs, leftArm: [[-35,-208],[-53,-153],[31,-144]],
    rightArm: [[35,-208],[54,-152],[-28,-164]], tilt: -3, leftArmInFront: true},
  handsUp: {...legs, leftArm: [[-35,-208],[-87,-220],[-101,-285]],
    rightArm: [[35,-208],[89,-220],[103,-285]], tilt: 0, openLeftHand: true, openRightHand: true},
  whisper: {...legs, leftArm: [[-35,-208],[-49,-161],[-42,-121]],
    rightArm: [[35,-208],[95,-220],[63,-266]], tilt: 0, lean: 12, openRightHand: true, rightArmOverHead: true},
  bow: {...legs, leftArm: [[-35,-208],[-57,-160],[-38,-122]],
    rightArm: [[35,-208],[54,-162],[-20,-145]], tilt: 12, lean: 35},
  hipHands: {...legs, leftArm: [[-35,-208],[-79,-161],[-42,-128]],
    rightArm: [[35,-208],[79,-161],[42,-128]], tilt: 0, leftArmInFront: true},
  headDown: {...legs, leftArm: [[-35,-208],[-51,-164],[-44,-116]],
    rightArm: [[35,-208],[50,-163],[43,-115]], tilt: 21},
} as const satisfies Record<string, Pose>;

export const blendPose = (a: Pose, b: Pose, t: number): Pose => {
  const mix = (x: number, y: number) => x + (y - x) * t;
  const limb = (from: Limb, to: Limb): Limb => {
    const joint = (i: 0 | 1 | 2): Point => [mix(from[i][0], to[i][0]), mix(from[i][1], to[i][1])];
    return [joint(0), joint(1), joint(2)];
  };
  const styling = t < .5 ? a : b;
  return {leftArm: limb(a.leftArm,b.leftArm), rightArm: limb(a.rightArm,b.rightArm),
    leftLeg: limb(a.leftLeg,b.leftLeg), rightLeg: limb(a.rightLeg,b.rightLeg), tilt: mix(a.tilt,b.tilt),
    lean: mix(a.lean ?? 0,b.lean ?? 0), openLeftHand: styling.openLeftHand,
    openRightHand: styling.openRightHand, leftArmInFront: styling.leftArmInFront,
    rightArmOverHead: styling.rightArmOverHead, levelWrists: styling.levelWrists, pointRightHand: styling.pointRightHand};
};

// Phase is in cycles. Stride is the signed distance one step covers.
export const walkPose = (phase: number, stride: number): {pose: Pose; bodyOffset: Point; groundSpeed: number} => {
  const leg = (hip: Point, offset: number): Limb => {
    const cycle = phase + offset - Math.floor(phase + offset);
    const swing = cycle >= .5;
    const step = swing ? (cycle - .5) * 2 : cycle * 2;
    const x = stride * (swing ? (1 - Math.cos(Math.PI * step)) / 2 - .5 : .5 - step);
    const lift = swing ? 25 * Math.sin(Math.PI * step) : 0;
    return [hip, [hip[0] + x * .55 + lift * .35, -46 - lift * .65], [hip[0] + x, -lift]];
  };
  const swing = Math.cos(phase * 2 * Math.PI) * stride * .4;
  return {
    pose: {...poses.idle, leftLeg: leg(legs.leftLeg[0], 0), rightLeg: leg(legs.rightLeg[0], .5),
      leftArm: [[-35,-208],[-48-swing*.45,-164],[-53-swing,-122]],
      rightArm: [[35,-208],[47+swing*.45,-160],[45+swing,-117]]},
    bodyOffset: [0, -5 * Math.sin(phase * 2 * Math.PI)**2],
    groundSpeed: 2 * stride,
  };
};

export const Shadow: React.FC<{x?: number; y?: number; rx: number; ry: number}> =
  ({x = 0, y = 0, rx, ry}) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={ink.shadow}/>;

const Leg: React.FC<{joints: Limb; side: number; shift: Point}> = ({joints, side, shift}) => {
  const [hip, knee, ankle] = joints;
  const mid: Point = [knee[0] + shift[0] / 2, knee[1] + shift[1] / 2];
  return <g data-part="leg"><path {...edge} fill="none"
    d={`M${hip[0]+shift[0]} ${hip[1]+shift[1]} L${mid.join(' ')} L${ankle.join(' ')} q0 2 ${side*17} 2`}/></g>;
};

const Arm: React.FC<{joints: Limb; sleeve: string; sleeveShape?: React.ReactNode; point?: boolean; open?: boolean; hand?: React.ReactNode; handDetail?: React.ReactNode}> =
  ({joints: [shoulder,elbow,wrist], sleeve, sleeveShape, point, open, hand, handDetail}) => {
    const angle = Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0]) * 180 / Math.PI;
    const sleeveAngle = Math.atan2(elbow[1]-shoulder[1],elbow[0]-shoulder[0]) * 180 / Math.PI;
    return <g data-part="arm">
      <path {...edge} fill="none" d={`M${shoulder.join(' ')} L${elbow.join(' ')} L${wrist.join(' ')}`}/>
      <g transform={`translate(${shoulder.join(' ')}) rotate(${sleeveAngle})`}>
        {sleeveShape === undefined ? <path {...edge} fill={sleeve} d="M-4-13Q16-15 32-11L33 10Q14 12-4 13Z"/> : sleeveShape}
      </g>
      <g data-part="wrist" transform={`translate(${wrist.join(' ')}) rotate(${angle})`}>
        {hand}
        <path fill={ink.outline} d={point
          ? 'M-8-2Q-2-2 1-5Q5-7 9-4H19Q23-4 23-2Q23 1 19 1H11Q9 9 2 7L-8 2Z'
          : open ? 'M-8-2H-2L5-7Q8-8 9-5L6-3L16-4Q20-3 17 0L12 2Q9 9 1 6L-8 2Z'
          : 'M-8-2H-3Q1-6 6-5Q12-4 11 2Q10 7 5 7Q1 7-3 3L-8 2Z'}/>
        {handDetail}
      </g>
    </g>;
  };

export type Costume = 'king' | 'soldier' | 'elder' | 'officer' | 'priest';

export type OutfitContext = {frame: number; cloak: number; fromBehind: boolean};
export type OutfitSlot = React.ReactNode | ((context: OutfitContext) => React.ReactNode);

export type Outfit = {
  width?: number; eyeScale?: number; smugBrows?: readonly [string, string]; sleeve?: string; sleeveShape?: OutfitSlot;
  back?: OutfitSlot; body?: OutfitSlot; front?: OutfitSlot;
  headBack?: OutfitSlot; headTop?: OutfitSlot; headFront?: OutfitSlot;
  leftHandDetail?: OutfitSlot; rightHandDetail?: OutfitSlot;
};

export type PuppetProps = {
  x: number; y: number; frame: number; seed: string; scale?: number; facing?: 1 | -1;
  costume?: Costume; extras?: readonly Extra[]; pose?: keyof typeof poses | Pose;
  face?: Face; mouth?: Mouth; brow?: number; point?: boolean; gaze?: Gaze; tears?: number; tilt?: number;
  bodyOffset?: Point; motion?: number; cloak?: number; detail?: 'full' | 'bust'; hideShadow?: boolean;
  leftHand?: React.ReactNode; rightHand?: React.ReactNode;
  outfit?: Outfit; overlay?: OutfitSlot; closedEye?: ClosedEye; fromBehind?: boolean;
  silhouette?: string; lean?: number;
};
export const Puppet: React.FC<PuppetProps> = ({
  x,y,frame,seed,scale=1,facing=1,costume='soldier',extras=[],pose='idle',
  face='tired',mouth='closed',brow=0,point,bodyOffset=[0,0],motion=0,
  cloak=0,detail='full',hideShadow=false,leftHand,rightHand,gaze,tears,tilt=0,
  outfit,overlay,closedEye,fromBehind=false,silhouette,lean,
}) => {
  const filterId = React.useId();
  const king = !outfit && costume === 'king';
  const elder = !outfit && costume === 'elder';
  const priest = !outfit && costume === 'priest';
  const officer = !outfit && costume === 'officer';
  const p: Pose = typeof pose === 'string' ? poses[pose] : pose;
  const phase = frame / 16 + random(seed + ':sway') * Math.PI * 2;
  const shift: Point = [bodyOffset[0]+motion*Math.sin(phase/2), bodyOffset[1]+motion*Math.sin(phase)];
  const sleeve = outfit?.sleeve ?? (king || priest ? ink.tent : ink.green);
  const width = Math.max(.8, Math.min(1.5, outfit?.width ?? 1));
  const torsoLean = lean ?? p.lean ?? 0;
  const slot = (value: OutfitSlot) => typeof value === 'function' ? value({frame, cloak, fromBehind}) : value;
  const hipJoints = ([hip,knee,ankle]: Limb): Limb => [[hip[0]*width,hip[1]],knee,ankle];
  const armJoints = ([shoulder,elbow,wrist]: Limb): Limb => {
    const shiftX = shoulder[0] * (width - 1);
    const wristShift = shiftX * Math.min(1, Math.abs(wrist[0])/35);
    const [dx,dy] = rotateVector([wristShift,0], p.levelWrists ? -torsoLean : 0);
    return [[shoulder[0]+shiftX,shoulder[1]], [elbow[0]+shiftX,elbow[1]], [wrist[0]+dx,wrist[1]+dy]];
  };
  const left = <Arm joints={armJoints(p.leftArm)} sleeve={sleeve} sleeveShape={slot(outfit?.sleeveShape)}
    hand={leftHand} handDetail={slot(outfit?.leftHandDetail)} open={p.openLeftHand}/>;
  const right = <Arm joints={armJoints(p.rightArm)} sleeve={sleeve} sleeveShape={slot(outfit?.sleeveShape)}
    hand={rightHand} handDetail={slot(outfit?.rightHandDetail)} point={point ?? p.pointRightHand} open={p.openRightHand}/>;
  const torsoTransform = `translate(${shift.join(' ')}) rotate(${torsoLean} 0 -91)`;
  return <g transform={`translate(${x} ${y}) scale(${scale*facing} ${scale})`}>
    {detail === 'full' && !hideShadow && !silhouette && <Shadow rx={68} ry={11}/>}
    {silhouette && <defs><filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
      <feFlood floodColor={silhouette}/><feComposite in2="SourceAlpha" operator="in"/>
    </filter></defs>}
    <g filter={silhouette ? `url(#${filterId})` : undefined}>
    {(king || elder) && <g data-part="cloak" transform={torsoTransform}>
      <path {...edge} fill={elder ? ink.blueGrey : ink.red}
        d={`M-27-226Q-65-194 -72-141 Q${-81+cloak/2} -109 ${-103+cloak} -74Q${-69+cloak} -49 ${-38+cloak} -66Q18-51 61-69Q42-128 35-219Z`}/>
      <path fill={elder ? ink.blueGreyShade : ink.redShade} d={`M-25-219Q-51-153 ${-54+cloak} -75Q-15-65 3-74L17-218Z`}/>
    </g>}
    {outfit?.back != null && <g transform={torsoTransform}><g transform={`scale(${width} 1)`}>
      {slot(outfit.back)}
    </g></g>}
    {detail === 'full' && <>
      <Leg joints={hipJoints(p.leftLeg)} side={-1} shift={shift}/><Leg joints={hipJoints(p.rightLeg)} side={1} shift={shift}/>
    </>}
    <g transform={torsoTransform}>
      {detail === 'full' && !p.leftArmInFront && left}
      <g data-part="tunic" transform={`scale(${width} 1)`}>
        {outfit?.body !== undefined ? slot(outfit.body) : priest ? <>
          <path {...edge} fill={ink.tent} d="M-31-229Q3-246 35-225L50-13Q0-2-49-13Z"/>
          <path fill={ink.tentShade} d="M-30-224L-11-233L-22-12L-45-15Z"/>
        </> : <>
        <path {...edge} fill={sleeve} d="M-31-229Q3-246 35-225L48-91Q7-80-46-89Z"/>
        <path fill={king ? ink.tentShade : ink.greenShade} d="M-30-224L-10-233L-19-91Q-31-91-42-92Z"/>
        {king || elder || officer ? <>
          <path {...edge} fill={ink.bronze} d="M-30-220Q5-231 34-219L36-158Q3-143-34-157Z"/>
          <path fill={ink.bronzeShade} d="M-27-218L-11-221L-15-155L-31-159Z"/>
          <path d="M-39-100Q5-93 41-101" fill="none" stroke={ink.bronze} strokeWidth="6"/>
          {king && <><path {...edge} fill={ink.red} d="M-40-215Q-37-229-22-236Q0-227 37-224L30-209Q-1-206-40-215Z"/>
          <circle {...edge} cx="-18" cy="-218" r="11" fill={ink.yellow}/></>}
        </> : <path {...edge} fill={ink.wood} d={fromBehind ? "M-23-230L-35-224L32-109L44-112Z" : "M23-230L35-224L-32-109L-44-112Z"}/>}
        <path {...edge} fill={ink.woodShade} d="M-39-139Q3-132 42-140L44-127Q0-118-41-126Z"/>
        {!fromBehind && <rect {...edge} x="5" y="-138" width="15" height="14" rx="3" fill={ink.bronze}/>}
        </>}
      </g>
      {outfit?.front != null && <g transform={`scale(${width} 1)`}>{slot(outfit.front)}</g>}
      {detail === 'full' && p.leftArmInFront && left}
      {detail === 'full' && !p.rightArmOverHead && right}
      <g transform={`scale(${width} 1)`}>{slot(overlay)}</g>
      <g data-part="head" transform={`translate(3 -286) rotate(${p.tilt + tilt})`}>
        <Head headBack={slot(outfit?.headBack)} headTop={slot(outfit?.headTop)} headFront={slot(outfit?.headFront)}
          eyeScale={outfit?.eyeScale} smugBrows={outfit?.smugBrows} closedEye={closedEye} fromBehind={fromBehind} hideFace={!!silhouette} king={king} greyBeard={elder} helmet={officer} laurel={priest} gaze={gaze} tears={tears} extras={extras} face={face} mouth={mouth} brow={brow} frame={frame} seed={seed}/>
      </g>
      {detail === 'full' && p.rightArmOverHead && right}
    </g>
    </g>
  </g>;
};

const extrasBySoldier: readonly (readonly Extra[])[] = [
  ['sleepy'],['crest'],['bandage'],['beard'],['scarf'],[],['crest','beard'],['bandage','sleepy'],
];

type Seeded<T> = T | ((seed: string) => T);
const forSoldier = <T,>(value: Seeded<T>, seed: string): T =>
  typeof value === 'function' ? (value as (seed: string) => T)(seed) : value;

export const Crowd: React.FC<{x: number; y: number; frame: number; seed?: string;
  columns?: number; rows?: number; scale?: number; pose?: Seeded<PuppetProps['pose']>;
  face?: Seeded<Face>; gaze?: Seeded<Gaze>; tilt?: Seeded<number>; bounce?: Seeded<number>}> =
  ({x,y,frame,seed='army',columns=17,rows=5,scale=.61,pose='idle',face,gaze,tilt=0,bounce=0}) =>
    <g>{Array.from({length: rows}, (_, row) => {
      const size = scale * (1 - (rows-1-row) * .072);
      return <g key={row}>{Array.from({length: columns}, (_, col) => {
        const id = `${seed}:${row}:${col}`;
        const variant = Math.floor(random(id)*extrasBySoldier.length);
        const phase = (frame / 32 + random(id + ':jump')) % 1;
        const arc = Math.max(0, 1 - ((phase - .35) / .23)**2);
        const jump = 35 * size * arc * Math.max(0, Math.min(1, forSoldier(bounce,id)));
        const soldierX = x + (col-(columns-1)/2)*scale*124 + (row%2)*scale*51;
        const ground = y - (rows-1-row)*scale*56;
        const foreground = row === rows-1;
        return <g key={id}>
          {foreground && jump > 0 && <Shadow x={soldierX} y={ground} rx={68*size} ry={11*size}/>}
          <Puppet seed={id} x={soldierX} y={ground-jump} frame={frame} scale={size}
            pose={forSoldier(pose,id)} face={forSoldier(face,id)} gaze={forSoldier(gaze,id)}
            tilt={forSoldier(tilt,id)} extras={extrasBySoldier[variant]}
            detail={foreground ? 'full' : 'bust'} hideShadow={jump > 0}/>
        </g>;
      })}</g>;
    })}</g>;
