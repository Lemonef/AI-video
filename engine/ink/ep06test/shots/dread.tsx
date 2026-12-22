import React from 'react';
import {Crate, Crowd, Puppet, blendPose, edge, ink, poses, type Pose} from '../../puppet';
import {Camp} from '../camp';
import {atFrame, cue, ease, lineById, snap, speechMouth} from '../timing';
import {NameTag, Spear, SpearRack} from './mutiny-props';
import type {Shot, Shots} from './types';

const RoyalTent: React.FC = () => <>
  <rect width="1920" height="1080" fill={ink.nightSky}/>
  <path fill={ink.nightShade} d="M0 0H450L165 770H0ZM1475 0H1920V770H1770Z"/>
  <path fill={ink.woodShade} d="M0 776L1920 737V1080H0Z"/>
  <path fill={ink.bronzeShade} d="M963 138L1280 752H614Z"/>
  <path {...edge} fill="none" d="M963 0V115"/>
  <path {...edge} fill={ink.yellow} d="M937 142L947 111H979L989 142L976 170H948Z"/>
  <path fill={ink.yellowShade} d="M963 115H976L985 142L974 167H963Z"/>
</>;

const Cup: React.FC = () => <>
  <path {...edge} fill={ink.bronze} d="M-24-41H24L17-5Q0 4-17-5Z"/>
  <path fill={ink.bronzeShade} d="M7-38H20L14-8L4-5Z"/>
  <ellipse {...edge} cy="-41" rx="24" ry="6" fill={ink.woodShade}/>
</>;

const Stool: React.FC<{x: number; y: number; scale?: number}> = ({x,y,scale=1}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse rx="76" ry="12" fill={ink.shadow}/>
    <path {...edge} fill={ink.woodShade} d="M-50-125H-32L-47 0H-63ZM32-125H50L63 0H47Z"/>
    <path {...edge} fill={ink.wood} d="M-73-131H73V-111H-73Z"/>
    <ellipse {...edge} cy="-131" rx="73" ry="14" fill={ink.wood}/>
  </g>;

const KingStare: React.FC<{x: number; y: number; scale: number; narrow: number;
  reach: Pose; blink?: boolean}> = ({x,y,scale,narrow,reach,blink}) => <>
  <Puppet costume="king" x={x} y={y} scale={scale} seed="king" frame={0}
    pose={{...reach,tilt:0}} face="angry" gaze={[.78,0]} hideShadow/>
  <g transform={`translate(${x+23*scale} ${y-286*scale}) scale(${scale})`}>
    {[-17,17].map((eye) => <g key={eye} transform={`translate(${eye} 0)`}>
      <rect x="-8" y="-8" width="16" height="16" fill={ink.white}/>
      {blink ? <path {...edge} d="M-6 0H6"/> :
        <ellipse cy="-1" rx={5+.7*narrow} ry={6-4*narrow} fill={ink.outline}/>}
    </g>)}
  </g>
</>;

const Dinner: Shot = ({timing, frame, end}) => {
  const killed = cue(timing,'t1','killed');
  const spear = cue(timing,'t1','spear');
  if (frame >= spear) {
    const settle = ease(frame,spear,end-5);
    const wobble = 12*(1-settle)**2*Math.cos(5*Math.PI*settle);
    return <>
      <RoyalTent/>
      <Stool x={917} y={1004} scale={1.8}/>
      <g transform={`translate(917 767) rotate(${180+wobble}) scale(1.48) translate(0 402)`}>
        <Spear/>
      </g>
      <g transform={`translate(${1310+271*settle} 965) rotate(${88+330*settle}) translate(0 17)`}>
        <Cup/>
      </g>
    </>;
  }
  if (frame >= killed) {
    const extend = snap(frame,killed+4,spear-killed-9);
    const grab: Pose = {...poses.idle,
      rightArm:[[35,-208],[117,-182],[239,-203]],openRightHand:true};
    return <>
      <RoyalTent/>
      <KingStare x={758} y={1890} scale={5} narrow={ease(frame,killed,killed+14)}
        reach={blendPose(poses.windup,grab,extend)}/>
    </>;
  }
  const back = cue(timing,'t1','back');
  const dinner = cue(timing,'t1','dinner');
  const anger = ease(frame,dinner,killed);
  const sway = Math.sin((frame-back)/9);
  const wag = snap(frame,back,18);
  const finger: Pose = {...poses.idle, rightArm:[[35,-208],[87,-195],[137,-224+12*sway]]};
  return <>
    <RoyalTent/>
    <Stool x={426} y={970} scale={.9}/>
    <Stool x={1482} y={974} scale={1.08}/>
    <Puppet costume="king" x={1482} y={970} scale={1.58} frame={frame} seed="king"
      facing={-1} pose="sit" face={anger > .72 ? 'angry' : 'smug'} gaze={[.89,0]}
      tilt={-7+10*anger} hideShadow/>
    {anger <= .72 && <g transform={`translate(${1482-3*1.58} ${970-286*1.58}) scale(-1.58 1.58) rotate(${-3+10*anger})`}>
      <path fill={ink.white} d="M-1 17H40V36H-1Z"/>
      <path {...edge} fill="none" d={`M8 22Q18 ${39-32*anger} 34 20`}/>
    </g>}
    {[795,1110].map((x,i) => <Puppet key={x} costume="officer" x={x} y={850-i*16} scale={1.39}
      frame={frame} seed={`guest:${i}`} face="shock" pose="sit" gaze={[-.9,.06]} hideShadow/>)}
    <ellipse cx="1000" cy="965" rx="620" ry="24" fill={ink.shadow}/>
    <path {...edge} fill={ink.woodShade} d="M540 739H580L555 963H518ZM1427 739H1469L1491 963H1450Z"/>
    <path {...edge} fill={ink.wood} d="M457 736L565 636H1448L1568 736V780H457Z"/>
    <path {...edge} fill={ink.woodShade} d="M457 736H1568V780H457Z"/>
    {[563,767,1088,1450].map((x,i) => <g key={x} transform={`translate(${x} ${711-i%2*34})`}><Cup/></g>)}
    <Puppet costume="officer" x={381} y={986} scale={1.77} frame={frame} seed="friend"
      pose={blendPose(poses.ready,finger,wag)} point face="smug" gaze={[.88,0]}
      tilt={8+10*sway} bodyOffset={[9*sway,-3*Math.cos((frame-back)/9)]}/>
  </>;
};

const Quiet: Shot = ({timing,frame}) => {
  const nobody = cue(timing,'q1','nobody');
  const says = cue(timing,'q1','says');
  const word = cue(timing,'q1','word');
  const fly = ease(frame,says,word+16);
  const targets = [[-.15,-1],[.13,1],[.9,-.64],[-.9,.13],[.8,-.3]];
  const gulp = Math.sin(Math.PI*ease(frame,word-3,word+11));
  return <>
    <Camp/>
    <Crowd x={970} y={801} columns={23} rows={4} scale={.56} frame={frame}
      pose="headDown" gaze={[0,.8]}/>
    {targets.map(([x,y],i) => {
      const change = snap(frame,nobody+i*3-2,15);
      return <Puppet key={i} x={200+380*i} y={1105+i%2*17} scale={2.04} frame={frame}
        seed={i===2 ? 'front' : `quiet:${i}`} face={i===2 ? 'question' : 'tired'}
        pose={i%2 ? 'folded' : 'idle'} hideShadow
        gaze={[-.9+(x+.9)*change-(i===2 ? fly*.47 : 0),y*change]}
        tilt={[ -14,18,8,-7,14 ][i]*change}
        bodyOffset={i===2 ? [0,8*gulp] : undefined}
        mouth={i===2 && gulp>.7 ? 'small' : 'closed'}/>;
    })}
    <g transform={`translate(${1145-79*fly} ${464-34*Math.sin(fly*Math.PI*2)})`}>
      <path fill="none" stroke={ink.outline} strokeWidth="3" d="M-3 0Q-13-12-3-7L0-2Q8-14 9-6L3 0"/>
      <ellipse rx="4" ry="3" fill={ink.outline}/>
    </g>
  </>;
};

const Palm: React.FC = () => <path {...edge} fill={ink.white}
  d="M-32 79Q-42 46-61 20Q-72 3-58-3Q-47-6-32 11L-29-52Q-28-69-16-65Q-8-65-9-52L-8-22L-5-73Q-4-87 7-85Q18-83 16-69L14-23L23-65Q27-77 37-72Q44-69 40-55L34-17L45-42Q53-53 62-46Q67-42 61-28L50 14Q52 51 28 73L26 83Z"/>;

const Raised: Shot = ({timing,frame,end}) => {
  const puts = cue(timing,'h1','puts');
  const up = cue(timing,'h1','up');
  const lift = ease(frame,puts,up+7);
  const overshoot = 7*Math.sin(Math.PI*ease(frame,up+5,end-1));
  const wrist = 949-614*lift-overshoot;
  return <>
    <Camp/>
    <Crate x={955} y={685}/>
    <Puppet costume="king" x={955} y={608} scale={.43} frame={frame} seed="king"
      pose="proud" face="angry" hideShadow/>
    {Array.from({length:3},(_,row) => <g key={row}>
      {Array.from({length:19},(_,i) => {
        const x = 20+i*105+row%2*40;
        const y = 737+row*82;
        return <g key={i} transform={`translate(${x} ${y}) scale(${.69+row*.13})`}>
          <path {...edge} fill={ink.greenShade} d="M-41 15Q0-12 41 15L54 120H-54Z"/>
          <ellipse {...edge} rx="59" ry="61" fill={ink.white}/>
          <path fill={ink.whiteShade} d="M-55-3Q-42 53 35 46Q-22 81-51 24Z"/>
        </g>;
      })}
    </g>)}
    {frame >= puts && <g>
      <path {...edge} fill="none" d={`M1142 1003L1100 665L1096 ${wrist+78}`}/>
      <g transform={`translate(1096 ${wrist})`}><Palm/></g>
    </g>}
    {[76,271,466,661,856,1040,1251,1447,1643,1838].map((x,i) => {
      const direction = x < 1096 ? 1 : -1;
      const turn = snap(frame,puts+9+Math.round(Math.abs(x-1096)/61)+i%2,16);
      return <g key={x} transform={`translate(${x} ${1001+i%2*26})`}>
        <path {...edge} fill={ink.green} d="M-67 77Q0 34 67 77L85 138H-85Z"/>
        <g transform={`translate(${direction*17*turn} 0) rotate(${direction*12*turn})`}>
          <ellipse {...edge} rx="76" ry="82" fill={ink.white}/>
          <path fill={ink.whiteShade} d="M-71-6Q-53 60 46 60Q-25 110-67 31Z"/>
          <path {...edge} fill={ink.white} d={`M${direction*71} -14q${direction*29*turn} 10 0 22`}/>
          {turn>.26 && <ellipse cx={direction*67} cy={-21-14*turn} rx="3" ry="5" fill={ink.outline}/>}
        </g>
      </g>;
    })}
  </>;
};

const Whisper: Shot = ({timing,frame,start,end}) => {
  const put = cue(timing,'w1','put');
  const down = cue(timing,'w1','down');
  const tug = snap(frame,put,down-put);
  const rebound = snap(frame,down,end-down-3);
  const pull = tug*(1-rebound);
  const raised: Pose = {...poses.idle, rightArm:[[35,-208],[93,-276],[93,-411]],openRightHand:true};
  const lowered: Pose = {...raised, rightArm:[[35,-208],[93,-230],[126,-261]]};
  const elderPose = blendPose(raised,lowered,pull);
  const [, , wrist] = elderPose.rightArm;
  const reach = ease(frame,put-5,put+3)*(1-ease(frame,down,down+3));
  const grasp: Pose = {...poses.windup, leftArm:[[-35,-208],[-103,-191],
    [wrist[0]-222,wrist[1]+39]],leftArmInFront:true};
  return <>
    <Camp portrait/>
    <Puppet costume="elder" x={654} y={1339} scale={2.65} frame={frame} seed="coenus"
      pose={elderPose} face="hopeful" gaze={[-.55,.03]} hideShadow
      rightHand={<g transform={`rotate(${91-62*pull}) translate(1 -4) scale(.17)`}><Palm/></g>}/>
    <Puppet x={1242} y={1339} scale={2.65} frame={frame} seed="front" face="shock"
      pose={blendPose(poses.windup,grasp,reach)} gaze={[-1,-.23-.3*rebound]}
      tilt={-8*ease(frame,start,put)+15*rebound}
      mouth={speechMouth(lineById(timing,'w1'),frame,end)} hideShadow/>
    <NameTag x={390} y={478} scale={.74}/>
  </>;
};

const Breath: Shot = ({timing,frame,end}) => {
  const breathes = cue(timing,'b1','breathes');
  const spoken = atFrame(lineById(timing,'b1').end);
  const slide = ease(frame,breathes,spoken+10);
  const reach: Pose = {...poses.idle,
    rightArm:[[35,-208],[72,-185],[94+33*slide,-173-12*slide]],openRightHand:true};
  const blink = frame >= end-13 && frame < end-10;
  return <>
    <Camp portrait/>
    <KingStare x={624} y={1982} scale={5.6} reach={reach} blink={blink}
      narrow={ease(frame,breathes-6,spoken)}/>
    <SpearRack x={1459} y={1062} scale={2.18}/>
  </>;
};

export const shots: Shots = {t1:Dinner,q1:Quiet,h1:Raised,w1:Whisper,b1:Breath};
