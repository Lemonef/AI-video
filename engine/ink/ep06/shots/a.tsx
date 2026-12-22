import React from 'react';
import {blendPose, edge, ink, poses, Shadow, type Limb, type Pose} from '../../puppet';
import {Boss, boundPose, Caesar, Kid, Pirate, RopeWrap, threatPose} from '../cast';
import {Beach, BeachClose, Campfire, Deck, Hold, Seat} from '../island';
import {cue, cueAfter, ease, fps, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const progress = (frame: number, from: number, to: number) =>
  Math.max(0, Math.min(1, (frame - from) / Math.max(1, to - from)));
const pulse = (frame: number, start: number, peak: number, end: number) =>
  ease(frame, start, peak) * (1 - ease(frame, peak, end));

const cup = <Hold item="cup"/>;
const bread = <Hold item="bread"/>;
const fish = <Hold item="fish"/>;
const level = (prop: React.ReactNode, limb: Limb, rotation = 0) => {
  const [, [elbowX,elbowY], [wristX,wristY]] = limb;
  const angle = Math.atan2(wristY-elbowY,wristX-elbowX)*180/Math.PI;
  return <g transform={`rotate(${rotation-angle})`}>{prop}</g>;
};

const grabFromLeft: Pose = {...poses.idle, rightArm: [[35,-208],[102,-173],[179,-184]]};
const grabFromRight: Pose = {...poses.idle, leftArm: [[-35,-208],[-98,-160],[-162,-178]]};
const sling: Limb = [[35,-208],[89,-229],[111,-314]];

const Opening: Shot = ({timing, frame, start}) => {
  const you = cue(timing,'a01',"You're");
  const land = cue(timing,'a01','pirate');
  const grab = cue(timing,'a01','grabbed');
  const cheer = cue(timing,'a01','Congratulations');
  const freeze = cue(timing,'a01','In');
  const kill = cue(timing,'a01','kill');
  if (frame >= kill) {
    return <>
      <Deck ship="pirate" frame={freeze}/>
      <Caesar x={955} y={1730} scale={4.55} detail="bust" frame={kill} face="hopeful" gaze={[0,0]}/>
    </>;
  }
  if (frame < grab) {
    const swing = progress(frame, start, land);
    const angle = -.8 + 1.13*Math.sin(swing*Math.PI/2);
    const settle = snap(frame, land, 14);
    const release = ease(frame, land, land+8);
    const x = 870+630*Math.sin(angle);
    const y = 1292-630*(1-Math.cos(angle));
    const wristX = x+111*2.8*.78;
    const wristY = y-314*2.8*.78;
    const pose = blendPose({...poses.stomp,rightArm:sling},poses.proud,release);
    return <>
      <Deck ship="pirate" frame={frame}/>
      <path {...edge} stroke={ink.woodShade} strokeWidth={13} fill="none"
        d={`M870 0 Q${wristX-50} ${wristY*.52} ${wristX+135*release} ${wristY-143*release}`}/>
      <Kid x={x} y={y} scale={2.8} frame={frame} pose={pose}
        face="joy" tilt={-16*(1-settle)} bodyOffset={[0,15*pulse(frame,land-2,land+4,land+15)]} motion={2}/>
      {frame >= you && <g transform={`translate(${x-27} ${y-895}) scale(${snap(frame,you,11)})`}>
        <path {...edge} fill={ink.yellowShade} d="M-150-128H158L150 12H-158Z" transform="translate(8 9)"/>
        <path {...edge} fill={ink.yellow} d="M-150-128H158L150 12H36L0 58L-36 12H-158Z"/>
        <text x="0" y="-20" textAnchor="middle" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive" fontWeight="900" fontSize="112" fill={ink.outline}>YOU</text>
      </g>}
    </>;
  }
  if (frame < cheer) {
    const heft = pulse(frame,grab-1,grab+7,grab+23);
    return <>
      <Deck ship="pirate" frame={frame}/>
      <Pirate variant={0} x={522} y={959} scale={1.9} frame={frame} pose={grabFromLeft}
        face="proud" gaze={[.65,.12]} bodyOffset={[0,-10*heft]}/>
      <Pirate variant={1} x={1342} y={972} scale={1.9} frame={frame} pose={grabFromRight}
        face="proud" gaze={[-.7,0]} bodyOffset={[0,-10*heft]}/>
      <Caesar x={937} y={944} scale={1.92} frame={frame} pose={boundPose} face="calm"
        gaze={[-.45+.24*Math.sin(frame/17),0]} bodyOffset={[0,-10*heft]} overlay={<RopeWrap frame={frame}/>}/>
      <Kid x={1097} y={1027} scale={1.75} frame={frame} pose={{
        ...poses.proud,leftArm:[[-35,-208],[-69,-224],[-103,-281]],leftArmInFront:true,
      }} face="joy" gaze={[-.8,-.45]} tilt={-8}/>
    </>;
  }
  const heldFrame = Math.min(frame, freeze);
  const throwFrame = cheer+Math.min(8, Math.floor((freeze-cheer)/3));
  const flight = progress(heldFrame,throwFrame,freeze);
  const arms = blendPose(poses.windup,poses.handsUp,snap(heldFrame,cheer,Math.max(5,throwFrame-cheer+3)));
  const turn = ease(frame, freeze, kill);
  const jump = 119*Math.sin(flight*Math.PI/2);
  const deckCrew = [
    {x:185,y:814,s:1.16}, {x:462,y:857,s:1.25}, {x:695,y:825,s:1.23},
    {x:1190,y:835,s:1.18}, {x:1458,y:857,s:1.24}, {x:1744,y:813,s:1.13},
  ];
  return <>
    <Deck ship="pirate" frame={heldFrame}/>
    {deckCrew.map(({x,y,s},variant) => <Pirate key={variant} variant={variant} x={x} y={y} scale={s}
      frame={heldFrame} pose={arms} face="joy" tilt={5*Math.sin(variant)}
      leftHand={heldFrame < throwFrame && variant === 1 ? fish : undefined}
      rightHand={heldFrame < throwFrame && variant === 4 ? cup : undefined}/>)}
    <Boss x={356} y={1010} scale={1.37} frame={heldFrame} pose={arms} face="laugh"
      leftHand={heldFrame < throwFrame ? cup : undefined}/>
    {heldFrame >= throwFrame && [
      {x:214,y:615,dx:30,dy:310,prop:cup,spin:-108},
      {x:329,y:501,dx:172,dy:326,prop:fish,spin:147},
      {x:1586,y:503,dx:-47,dy:288,prop:cup,spin:126},
    ].map(({x,y,dx,dy,prop,spin}) => <g key={x} transform={
      `translate(${x+dx*flight} ${y-dy*Math.sin(flight*Math.PI/2)}) rotate(${spin*flight-50}) scale(1.3)`
    }>{prop}</g>)}
    {frame >= freeze && <rect width="1920" height="1080" fill={ink.nightShade} opacity={.35}/>}
    <Caesar x={923} y={995} scale={1.64} frame={frame} pose={boundPose}
      face="calm" tilt={-5+10*turn} gaze={[-.22+1.12*turn,.17*turn]} overlay={<RopeWrap frame={frame}/>}/>
    <Shadow x={1268} y={1007} rx={70} ry={10}/>
    <Kid x={1268} y={1007-jump} scale={1.79} frame={heldFrame} pose={arms} face="joy" hideShadow/>
  </>;
};

const pass: Pose = {...poses.idle, leftArm:[[-35,-208],[30,-174],[120,-153]],leftArmInFront:true};
const takeBread: Pose = {...poses.idle,leftArm:[[-35,-208],[-100,-176],[-154,-196]]};
const squat: Pick<Pose,'leftLeg'|'rightLeg'> = {
  leftLeg:[[-20,-94],[-75,-54],[-82,0]],rightLeg:[[22,-94],[76,-53],[85,0]],
};

const Repetition: Shot = ({timing, frame, start, end}) => {
  const tells = cue(timing,'a02','tells');
  const again = cue(timing,'a02','again');
  const twice = cue(timing,'a02','again',1);
  const smile = cue(timing,'a02','smile');
  if (frame >= smile) {
    return <>
      <BeachClose frame={frame}/>
      <Caesar x={955} y={1770} scale={4.85} detail="bust" frame={frame} face="hopeful" gaze={[.18,0]}
        tilt={-3+3*ease(frame,smile,end)}/>
    </>;
  }
  const night = frame >= again && frame < twice;
  const training = frame >= twice;
  const passEnd = start+Math.round((tells-start)*.61);
  const passOut = ease(frame,start,passEnd);
  const withdraw = ease(frame,passEnd,Math.min(tells,passEnd+13));
  const exchange = passOut*(1-withdraw);
  const gesture = frame < again ? .52*progress(frame,tells,cueAfter(timing,'a02','tells')) :
    night ? .52+.11*progress(frame,again,twice) : .63+.37*progress(frame,twice,smile);
  const threat = threatPose(gesture);
  const offered = blendPose(poses.idle,pass,exchange);
  const received = blendPose({...poses.idle,leftArm:[[-35,-208],[-58,-160],[-52,-174]]},takeBread,exchange);
  const dip = training ? 49-13*Math.sin(Math.PI*progress(frame,twice,smile)) : 0;
  const caesarPose = {...offered,rightArm:threat.rightArm,pointRightHand:threat.pointRightHand,...(training ? squat : {})};
  return <>
    <BeachClose time={night ? 'night' : 'day'} frame={frame}/>
    {night && <Campfire x={1510} y={957} scale={1.19} frame={frame}/>}
    <Caesar x={704} y={1005} scale={2.03} frame={frame} pose={caesarPose} face="hopeful" gaze={[.8,.12]}
      tilt={-3*Math.sin(gesture*Math.PI)} bodyOffset={[0,dip]} leftHand={!night && !training && frame < passEnd ? level(bread,offered.leftArm) : undefined}/>
    <Kid x={1189} y={1002} scale={2.03} frame={frame} pose={{...received,...(training ? squat : {})}}
      face={training ? 'question' : night ? 'laugh' : 'hopeful'} tilt={5*Math.sin(frame/16)} gaze={[-.86,-.35]}
      bodyOffset={[0,dip+2*Math.sin(frame/9)]} leftHand={!training && !night && frame >= passEnd ? level(bread,received.leftArm) : undefined}/>
  </>;
};

const toastArm: Limb = [[-35,-208],[-121,-192],[-128,-250]];
const cupArm: Limb = [[-35,-208],[-74,-156],[-87,-207]];

const Toast: Shot = ({timing, frame, start, end}) => {
  const back = cue(timing,'a03','back');
  const kill = cue(timing,'a03','kill');
  const all = cue(timing,'a03','all');
  const spokenEnd = Math.ceil(lineById(timing,'a03').end*fps);
  const toast = snap(frame,start,Math.max(5,Math.round((back-start)*.68)));
  const beckon = pulse(frame,back-3,Math.min(kill-1,cueAfter(timing,'a03','back')),kill);
  const motion = threatPose(progress(frame,kill,all));
  const raised = blendPose({...poses.idle,leftArm:cupArm},{...poses.idle,leftArm:toastArm},toast);
  const curl: Pose = {...raised,rightArm:[[35,-208],[103,-190],[68,-235]],pointRightHand:true};
  const bow = pulse(frame,all,Math.min(end-2,Math.max(all+1,spokenEnd)),end);
  const pose = frame >= kill ? {...raised,rightArm:motion.rightArm,pointRightHand:motion.pointRightHand} :
    blendPose(raised,curl,beckon);
  return <>
    <BeachClose time="evening" frame={frame}/>
    <Pirate x={252} y={1030} variant={2} scale={1.72} frame={frame} face="smug" gaze={[1,-.4]} motion={2}/>
    <Kid x={1570} y={1052} scale={2.02} frame={frame} face="hopeful" gaze={[-1,-.3]} motion={2}/>
    <Caesar x={1010} y={1125} scale={2.42} frame={frame} pose={pose} face="joy"
      gaze={[-.85+1.7*ease(frame,back,all),0]} tilt={3*beckon+11*bow} lean={21*bow}
      leftHand={level(cup,pose.leftArm,90)} mouth={speechMouth(lineById(timing,'a03'),frame,end)}/>
  </>;
};

const seats = [
  {x:395,y:794,s:.98}, {x:652,y:764,s:1.01}, {x:893,y:787,s:1.04},
  {x:1129,y:788,s:1.02}, {x:1426,y:785,s:1.0}, {x:1630,y:862,s:1.08},
];
const seatedCheer: Pose = {...poses.sit,leftArm:poses.cheer.leftArm,rightArm:poses.cheer.rightArm};

const Laughter: Shot = ({timing, frame, start, end}) => {
  const know = cue(timing,'a04','know');
  const laugh = cue(timing,'a04','laugh');
  const look = ease(frame,know,know+11);
  const laughing = frame >= laugh;
  const burst = snap(frame,laugh,11);
  const fall = ease(frame,laugh+6,end-2);
  return <>
    <Beach time="evening" frame={frame} ship tents/>
    {seats.map(({x,y,s},variant) => {
      const tumble = variant === 5 ? fall : 0;
      const bounce = laughing ? -Math.abs(Math.sin((frame-laugh)/4+variant))*9 : 0;
      return <React.Fragment key={variant}>
        <Seat x={x} y={y} scale={s}/>
        <g transform={`translate(${-82*tumble} ${118*tumble}) rotate(${85*tumble} ${x} ${y-91*s})`}>
          <Pirate variant={variant} x={x} y={y} scale={s} frame={frame} hideShadow
            pose={blendPose(poses.sit,seatedCheer,burst*(.54+.24*Math.sin(variant)))}
            tilt={-9*burst} face={laughing ? 'laugh' : 'calm'}
            gaze={[look*(variant%2 ? -.85 : .85),0]} bodyOffset={[0,bounce]}/>
        </g>
      </React.Fragment>;
    })}
    <Campfire x={975} y={914} scale={1.36} frame={frame}/>
    <Caesar x={1215} y={1007} scale={1.35} frame={frame} face="hopeful" gaze={[-.65+.8*look,0]} motion={1.4}
      pose={{...poses.idle,leftArm:cupArm}} leftHand={cup}/>
    <Boss x={492} y={1005} scale={1.41} frame={frame} face={laughing ? 'laugh' : 'calm'} pose={blendPose(poses.idle,poses.cheer,burst*.8)}
      gaze={[.86*look,0]} bodyOffset={[0,-9*burst*Math.abs(Math.sin((frame-laugh)/4))]}/>
    <Kid x={746} y={1029} scale={1.54} frame={frame} face={laughing ? 'laugh' : 'hopeful'}
      pose={blendPose(poses.windup,poses.cheer,burst)} gaze={[-.8*look,-.17]} tilt={-16*burst}
      bodyOffset={[0,-10*burst*Math.abs(Math.sin((frame-laugh)/5))]} motion={frame < know && frame >= start ? 2 : 0}/>
  </>;
};

const Slap: Shot = ({timing, frame, start, end}) => {
  const hit = cue(timing,'a05','love');
  const pull = ease(frame,start,hit);
  const smack = snap(frame,hit,8)*(1-ease(frame,hit+5,hit+19));
  const airborne = progress(frame,hit+3,end-1);
  const impact = pulse(frame,hit,hit+4,hit+17);
  const windup: Pose = {...poses.idle,rightArm:[[35,-208],[25,-254],[-30,-269]]};
  const pat: Pose = {...poses.idle,rightArm:[[35,-208],[124,-222],[213,-215]],openRightHand:true};
  const release = frame >= hit+3;
  return <>
    <BeachClose time="evening" frame={frame}/>
    <Boss x={687} y={1090} scale={2.19} frame={frame} pose={blendPose(blendPose(poses.idle,windup,pull*(1-smack)),pat,smack)}
      face="laugh" gaze={[.9,.1]} tilt={-9*pull} mouth={speechMouth(lineById(timing,'a05'),frame,end)}/>
    <Caesar x={1227+17*impact} y={1080} scale={2.19} frame={frame} pose={{...poses.idle,rightArm:[[35,-208],[82,-163],[108,-211]]}}
      face="hopeful" tilt={9*impact} gaze={[-.32+.95*impact,0]} rightHand={release ? undefined : cup}/>
    {release && <g transform={
      `translate(${1481+180*airborne} ${617-310*Math.sin(Math.PI*airborne)+273*airborne**3}) rotate(${-62+271*airborne}) scale(2.19)`
    }>{cup}</g>}
  </>;
};

const Doubt: Shot = ({timing, frame, start, end}) => {
  const believe = cue(timing,'a06','believe');
  const smileAgain = Math.min(believe+fps, end-Math.max(1, Math.round((end-believe)/5)));
  const cold = frame >= believe && frame < smileAgain;
  const notices = ease(frame,believe,believe+7);
  const push = 1+.105*progress(frame,start,end);
  const laughOffset = (phase: number) => -10*Math.abs(Math.sin(frame/5+phase));
  return <>
    <BeachClose time="evening" frame={frame}/>
    <g transform={`translate(960 560) scale(${push}) translate(-960 -560)`}>
      <Pirate variant={0} x={212} y={1011} scale={1.52} frame={frame} face="laugh" tilt={-15} bodyOffset={[0,laughOffset(1)]}/>
      <Boss x={540} y={1119} scale={2.11} frame={frame} face="laugh" pose="cheer" tilt={-14} bodyOffset={[0,laughOffset(2)]}/>
      <Pirate variant={3} x={1327} y={1085} scale={1.95} frame={frame} face="laugh" gaze={[-.5,0]}
        tilt={-17} bodyOffset={[0,laughOffset(3)]}/>
      <Caesar x={941} y={1313} scale={2.87} frame={frame} face={cold ? 'cold' : 'hopeful'}
        tilt={-2*(1-notices)} gaze={[.4*(1-notices),0]}/>
      <Kid x={1642} y={1100} scale={2.24} frame={frame} face={frame >= believe+4 ? 'question' : 'laugh'}
        tilt={-14+22*notices} brow={notices} gaze={[-.45-.55*notices,-.1-.45*notices]}
        bodyOffset={[0,(1-notices)*laughOffset(4)]}/>
    </g>
  </>;
};

export const shots: Shots = {a01:Opening,a02:Repetition,a03:Toast,a04:Laughter,a05:Slap,a06:Doubt};
