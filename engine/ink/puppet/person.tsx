import React from 'react';
import {random} from 'remotion';
import {Head, type Extra, type Face, type Mouth} from './face';
import {edge, ink} from './tokens';

export type Point = readonly [number, number];
export type Limb = readonly [Point, Point, Point];
export type Pose = {
  leftArm: Limb; rightArm: Limb; leftLeg: Limb; rightLeg: Limb; tilt: number;
};
const legs = {
  leftLeg: [[-20,-91],[-31,-44],[-37,0]],
  rightLeg: [[22,-91],[34,-46],[42,0]],
} as const;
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
} as const satisfies Record<string, Pose>;

export const blendPose = (a: Pose, b: Pose, t: number): Pose => {
  const mix = (x: number, y: number) => x + (y - x) * t;
  const limb = (from: Limb, to: Limb): Limb => {
    const joint = (i: 0 | 1 | 2): Point => [mix(from[i][0], to[i][0]), mix(from[i][1], to[i][1])];
    return [joint(0), joint(1), joint(2)];
  };
  return {leftArm: limb(a.leftArm,b.leftArm), rightArm: limb(a.rightArm,b.rightArm),
    leftLeg: limb(a.leftLeg,b.leftLeg), rightLeg: limb(a.rightLeg,b.rightLeg), tilt: mix(a.tilt,b.tilt)};
};

export const Shadow: React.FC<{x?: number; y?: number; rx: number; ry: number}> =
  ({x = 0, y = 0, rx, ry}) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={ink.shadow}/>;

const Leg: React.FC<{joints: Limb; side: number; shift: Point}> = ({joints, side, shift}) => {
  const [hip, knee, ankle] = joints;
  const mid: Point = [knee[0] + shift[0] / 2, knee[1] + shift[1] / 2];
  return <g data-part="leg"><path {...edge} fill="none"
    d={`M${hip[0]+shift[0]} ${hip[1]+shift[1]} L${mid.join(' ')} L${ankle.join(' ')} q0 2 ${side*17} 2`}/></g>;
};

const Arm: React.FC<{joints: Limb; sleeve: string; point?: boolean; hand?: React.ReactNode}> =
  ({joints: [shoulder,elbow,wrist], sleeve, point, hand}) => {
    const angle = Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0]) * 180 / Math.PI;
    const sleeveAngle = Math.atan2(elbow[1]-shoulder[1],elbow[0]-shoulder[0]) * 180 / Math.PI;
    return <g data-part="arm">
      <path {...edge} fill="none" d={`M${shoulder.join(' ')} L${elbow.join(' ')} L${wrist.join(' ')}`}/>
      <path {...edge} fill={sleeve} transform={`translate(${shoulder.join(' ')}) rotate(${sleeveAngle})`}
        d="M-4-13Q16-15 32-11L33 10Q14 12-4 13Z"/>
      <g data-part="wrist" transform={`translate(${wrist.join(' ')}) rotate(${angle})`}>
        {hand}
        <path {...edge} fill={ink.outline} d={point
          ? 'M-4-4 Q4-7 10-4L21-4Q26-2 22 1H12Q11 10 1 7L-5 3Z'
          : 'M-4-4 Q4-8 9-3Q13 5 7 7Q2 9-4 4Z'}/>
      </g>
    </g>;
  };

export type PuppetProps = {
  x: number; y: number; frame: number; seed: string; scale?: number; facing?: 1 | -1;
  costume?: 'king' | 'soldier'; extras?: readonly Extra[]; pose?: keyof typeof poses | Pose;
  face?: Face; mouth?: Mouth; brow?: number; point?: boolean;
  bodyOffset?: Point; motion?: number; cloak?: number; detail?: 'full' | 'bust';
  leftHand?: React.ReactNode; rightHand?: React.ReactNode;
};
export const Puppet: React.FC<PuppetProps> = ({
  x,y,frame,seed,scale=1,facing=1,costume='soldier',extras=[],pose='idle',
  face='tired',mouth='closed',brow=0,point=false,bodyOffset=[0,0],motion=0,
  cloak=0,detail='full',leftHand,rightHand,
}) => {
  const king = costume === 'king';
  const p = typeof pose === 'string' ? poses[pose] : pose;
  const phase = frame / 16 + random(seed + ':sway') * Math.PI * 2;
  const shift: Point = [bodyOffset[0]+motion*Math.sin(phase/2), bodyOffset[1]+motion*Math.sin(phase)];
  const sleeve = king ? ink.tent : ink.green;
  return <g transform={`translate(${x} ${y}) scale(${scale*facing} ${scale})`}>
    {detail === 'full' && <Shadow rx={68} ry={11}/>}
    {king && <g data-part="cloak" transform={`translate(${shift.join(' ')})`}>
      <path {...edge} fill={ink.red}
        d={`M-27-226Q-65-194 -72-141 Q${-81+cloak/2} -109 ${-103+cloak} -74Q${-69+cloak} -49 ${-38+cloak} -66Q18-51 61-69Q42-128 35-219Z`}/>
      <path fill={ink.redShade} d={`M-25-219Q-51-153 ${-54+cloak} -75Q-15-65 3-74L17-218Z`}/>
    </g>}
    {detail === 'full' && <>
      <Leg joints={p.leftLeg} side={-1} shift={shift}/><Leg joints={p.rightLeg} side={1} shift={shift}/>
    </>}
    <g transform={`translate(${shift.join(' ')})`}>
      {detail === 'full' && <Arm joints={p.leftArm} sleeve={sleeve} hand={leftHand}/>}
      <g data-part="tunic">
        <path {...edge} fill={sleeve} d="M-31-229Q3-246 35-225L48-91Q7-80-46-89Z"/>
        <path fill={king ? ink.tentShade : ink.greenShade} d="M-30-224L-10-233L-19-91Q-31-91-42-92Z"/>
        {king ? <>
          <path {...edge} fill={ink.bronze} d="M-30-220Q5-231 34-219L36-158Q3-143-34-157Z"/>
          <path fill={ink.bronzeShade} d="M-27-218L-11-221L-15-155L-31-159Z"/>
          <path d="M-39-100Q5-93 41-101" fill="none" stroke={ink.bronze} strokeWidth="6"/>
          <path {...edge} fill={ink.red} d="M-40-215Q-37-229-22-236Q0-227 37-224L30-209Q-1-206-40-215Z"/>
          <circle {...edge} cx="-18" cy="-218" r="11" fill={ink.yellow}/>
        </> : <path {...edge} fill={ink.wood} d="M23-230L35-224L-32-109L-44-112Z"/>}
        <path {...edge} fill={ink.woodShade} d="M-39-139Q3-132 42-140L44-127Q0-118-41-126Z"/>
        <rect {...edge} x="5" y="-138" width="15" height="14" rx="3" fill={ink.bronze}/>
      </g>
      {detail === 'full' && <Arm joints={p.rightArm} sleeve={sleeve} point={point} hand={rightHand}/>}
      <g data-part="head" transform={`translate(3 -286) rotate(${p.tilt})`}>
        <Head king={king} extras={extras} face={face} mouth={mouth} brow={brow} frame={frame} seed={seed}/>
      </g>
    </g>
  </g>;
};

const extrasBySoldier: readonly (readonly Extra[])[] = [
  ['sleepy'],['crest'],['bandage'],['beard'],['scarf'],[],['crest','beard'],['bandage','sleepy'],
];

export const Crowd: React.FC<{x: number; y: number; frame: number; seed?: string;
  columns?: number; rows?: number; scale?: number}> =
  ({x,y,frame,seed='army',columns=17,rows=5,scale=.61}) =>
    <g>{Array.from({length: rows}, (_, row) => {
      const size = scale * (1 - (rows-1-row) * .072);
      return <g key={row}>{Array.from({length: columns}, (_, col) => {
        const id = `${seed}:${row}:${col}`;
        const variant = Math.floor(random(id)*extrasBySoldier.length);
        return <Puppet key={id} seed={id} x={x+(col-(columns-1)/2)*scale*124+(row%2)*scale*51}
          y={y-(rows-1-row)*scale*56} frame={frame} scale={size}
          pose="idle" extras={extrasBySoldier[variant]} detail={row === rows-1 ? 'full' : 'bust'}/>;
      })}</g>;
    })}</g>;
