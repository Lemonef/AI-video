import React from 'react';
import {random} from 'remotion';
import {blendPose, edge, ink, poses, walkPose, type Face, type Pose} from '../../puppet';
import {Boss, Caesar, Kid, Pirate, PriceTag, RopeWrap, Tag, boundPose, threatPose} from '../cast';
import {Deck, Hold, Seat, Silver} from '../island';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

type ShotProps = Parameters<Shot>[0];

const DayDeck = ({frame}: {frame: number}) => <Deck frame={frame} ship="pirate" time="day"/>;
const mouth = ({timing, frame, end}: ShotProps, id: string) =>
  speechMouth(lineById(timing,id),frame,end);
const camera = (scale: number, x: number, y: number) => `translate(${x} ${y}) scale(${scale})`;
const look = (frame: number, offset = 0) => Math.sin((frame+offset)/9);
const seated: Pose = {...boundPose, leftLeg: poses.sit.leftLeg, rightLeg: poses.sit.rightLeg};
const Barrel = () => <Seat kind="barrel" x={1160} y={961} scale={1.38}/>;

const Crew = ({frame, face = 'curious', react = 0}: {
  frame: number; face?: Face | 'curious'; react?: number;
}) => <>
  {[110,280,438,594,1490,1750].map((x,i) =>
    <Pirate key={i} variant={i} x={x} y={816+(i%2)*27} scale={.77+(i%2)*.08}
      frame={frame} facing={i < 4 ? 1 : -1} gaze={[.8-.43*react,-.2]}
      tilt={look(frame,i*9)*2-6*react} motion={1}
      face={face === 'curious' ? 'question' : face}/>)}
  <Kid x={1635} y={945} scale={1.3} frame={frame} facing={-1} gaze={[.8,-.25]}
    face={face === 'curious' ? 'hopeful' : face} tilt={-6*react+look(frame)*2} motion={1}/>
</>;

const PointedBoss = ({frame, progress, curl = 0, ...props}: React.ComponentProps<typeof Boss> & {
  progress: number; curl?: number;
}) => {
  const point = threatPose(.35);
  const arm: Pose = {...point, rightArm: [[35,-208],[85,-245],[145-16*curl,-276+18*curl]],
    rightLeg: [[22,-91],[64,-135],[110,-84]]};
  return <Boss {...props} frame={frame} pose={blendPose(poses.windup,arm,progress)}
    rightHand={progress > .5 ? <path d={`M5-3H18Q${25-8*curl} -3 ${23-8*curl} ${-1+11*curl}l-4 1L16 2H5Z`} fill={ink.outline}/> : undefined}
    point={false}/>;
};

const Ransom: Shot = p => {
  const {frame, timing, start} = p;
  const twenty = cue(timing,'b01','twenty');
  const walk = ease(frame,start-9,twenty-6);
  const step = walkPose(.65+walk*1.5,-85);
  const point = snap(frame,twenty,11);
  const x = 1200-440*walk;
  const walking = frame < twenty-5;
  return <>
    <DayDeck frame={frame}/>
    <Crew frame={frame} react={point*.25}/>
    {walking && <Boss x={x} y={872+95*walk} scale={1.35+.17*walk} frame={frame}
      pose={blendPose(step.pose,poses.windup,ease(frame,twenty-12,twenty-5))} bodyOffset={step.bodyOffset}
      gaze={[-.3,-.12]} face="cold" mouth={mouth(p,'b01')}/>}
    <Barrel/>
    <Caesar x={1160} y={961} scale={1.38} frame={frame} pose={seated} hideShadow facing={-1}
      overlay={<RopeWrap frame={frame}/>} face="smug" gaze={[.8,-.16]} tilt={look(frame)*2}/>
    <Seat kind="crate" x={944} y={964} scale={1.4}/>
    {!walking && <PointedBoss x={x} y={967} scale={1.52} frame={frame} progress={point}
        gaze={[.77,-.12]} face="cold" mouth={mouth(p,'b01')}/>}
  </>;
};

const Pan = ({x,y,children}: React.PropsWithChildren<{x: number; y: number}>) =>
  <g transform={`translate(${x} ${y}) scale(1.25)`}>
    <path {...edge} fill="none" d="M0-151L-226 0M0-151L226 0"/>
    {children}
    <path {...edge} fill={ink.wood} d="M-233 0H233L208 47H-208Z"/>
    <path fill={ink.woodShade} d="M-218 24H220L208 47H-208Z"/>
  </g>;

const Scale = ({frame, tip, filling, extra: secondLoad, lift = 0, broken = 0}: {
  frame: number; tip: number; filling: number; extra?: number; lift?: number; broken?: number;
}) => {
  const spread = 421;
  const left = 610+tip*132+broken*123;
  const right = 610-tip*132;
  const kick = Math.sin(frame*.45)*Math.min(1,tip*2);
  const legs: Pose = {...seated,
    leftLeg: [[-20,-91],[-68,-80],[-98-29*kick,-41-39*kick]],
    rightLeg: [[22,-91],[68,-79],[98-29*kick,-41+39*kick]]};
  const load = filling;
  const extra = secondLoad ?? 0;
  return <>
    <rect width={1920} height={1080} fill={ink.sky}/>
    {[[-48,188],[1650,692],[718,118]].map(([x,y]) =>
      <path key={x} {...edge} strokeWidth={2.5} fill={ink.white}
        transform={`translate(${x} ${y})`} d="M0 0Q8-48 73-46C92-128 220-115 232-53Q311-61 326 0Z"/>)}
    <ellipse cx={960} cy={957} rx={256} ry={24} fill={ink.shadow}/>
    <path {...edge} fill={ink.wood} d="M729 948L789 889H911L931 401H989L1009 889H1131L1191 948Z"/>
    <path fill={ink.woodShade} d="M960 406H989L1009 889H1131L1191 948H960Z"/>
    <path {...edge} fill={ink.wood} d={`M${960-spread} ${left-201}L${960-48*broken} 410l10 23L${960-spread} ${left-174}Z`}/>
    <path {...edge} fill={ink.wood} d={`M${960+25*broken} 412L${960+spread} ${right-201}v27L${960+17*broken} 435Z`}/>
    <circle {...edge} cx={960} cy={424} r={26} fill={ink.bronze}/>
    <Pan x={960-spread} y={left}>
      <Silver x={0} y={0} scale={.64+.66*load+.1*extra}/>
      {Array.from({length: 21},(_,i) => {
        const progress = (i<7 ? load : extra)*2-(i<7 ? i/7 : (i-7)/14);
        if (progress<=0) return null;
        const fall = Math.min(1,progress);
        const row = Math.floor(i/7);
        const hop = i===0 ? Math.max(0,(secondLoad ?? load)-.52)/.48 : 0;
        const x = (i%7-3)*(37-6*row)-170*hop;
        const y = (56-left)/1.25*(1-fall*fall)-(80+22*row)*fall*fall
          -120*Math.sin(Math.PI*hop)+400*hop**4;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${-70+310*(1-fall)+230*hop+random('ransom-x'+i)*18}) scale(1.35) translate(-14 0)`}>
          <Hold item="coin"/>
        </g>;
      })}
    </Pan>
    <Pan x={960+spread} y={right}>
      <Seat kind="barrel" x={0} y={0} scale={.7}/>
    </Pan>
    {/* The silver throws him up twice (new load, then the beam breaking); he always lands back on the barrel. */}
    <Caesar x={960+spread} y={right-105*Math.sin(Math.PI*lift)-80*Math.sin(Math.PI*Math.min(1,broken))} scale={.89}
      frame={frame} pose={legs} overlay={<RopeWrap frame={frame}/>} hideShadow
      face={tip > .3 ? 'shock' : 'smug'} facing={-1} tilt={12*tip} motion={1}/>
  </>;
};

const Imagination: Shot = ({frame,timing}) => {
  const half = cue(timing,'b02','half');
  const forOne = cue(timing,'b02','for');
  const laughs = cue(timing,'b02','laughs');
  if (frame >= half && frame < forOne) return <Scale frame={frame} tip={snap(frame,half,17)} filling={ease(frame,half,forOne-4)}/>;
  if (frame >= forOne && frame < laughs) return <>
    <DayDeck frame={frame}/>
    {[0,3,4].map((variant,i) => <Pirate key={variant} variant={variant} x={365+i*594} y={1540}
      scale={3.65} frame={frame} detail="bust" gaze={[.34,-.82]} tilt={-13+look(frame,i*4)*4}
      face="eager" mouth="small" motion={2}/>)}
  </>;
  return <>
    <DayDeck frame={frame}/>
    <g transform={camera(1.33,-420,-268)}>
      <Barrel/>
      <Caesar x={1160} y={961} scale={1.38} frame={frame} pose={seated} hideShadow facing={-1}
        overlay={<RopeWrap frame={frame}/>} face={frame >= laughs ? 'laugh' : 'smug'}
        bodyOffset={[0,frame >= laughs ? 4*look(frame*4) : 0]} motion={1}/>
      <PointedBoss x={760} y={967} scale={1.52} frame={frame} progress={1} gaze={[.77,-.12]}/>
      <Seat kind="crate" x={944} y={964} scale={1.4}/>
    </g>
  </>;
};

const Offended: Shot = p => {
  const {frame,timing} = p;
  const ha = cue(timing,'b03','ha');
  const twenty = cue(timing,'b03','twenty');
  const fall = snap(frame,twenty,10);
  return <>
    <DayDeck frame={frame}/>
    <Caesar x={1050} y={1920} scale={4.78} frame={frame} detail="bust" facing={-1}
      face={frame < twenty ? 'laugh' : 'angry'} mouth={mouth(p,'b03')}
      tilt={-12*snap(frame,ha,9)*(1-fall)+8*fall} brow={-fall}
      bodyOffset={[0,6*look(frame*4)*(1-fall)+8*fall]} gaze={[.66,.05]}/>
  </>;
};

const Unsure: Shot = p => {
  const {frame,timing} = p;
  const too = cue(timing,'b04','too',1);
  const curl = ease(frame,cue(timing,'b04','too'),cue(timing,'b04','much')+5);
  return <>
    <DayDeck frame={frame}/>
    <PointedBoss x={680} y={1664} scale={4.08} frame={frame} progress={1} curl={curl}
      hideShadow face="question" mouth={mouth(p,'b04')} brow={snap(frame,too,12)}
      gaze={[.65,.32*curl]} tilt={9*curl}/>
  </>;
};

const Rise: Shot = p => {
  const {frame,timing,start} = p;
  const rise = snap(frame,cue(timing,'b05','you'),16);
  const proud = snap(frame,cue(timing,'b05','who'),13);
  return <>
    <DayDeck frame={frame}/>
    <g transform={camera(2.35,-1627,-1002)}>
      <Barrel/>
      <Caesar x={1160-122*rise} y={961} scale={1.38} frame={frame} hideShadow
        facing={-1} pose={blendPose(seated,boundPose,rise)} overlay={<RopeWrap frame={frame}/>}
        bodyOffset={[0,Math.sin(Math.PI*ease(frame,start,start+8))*9-23*rise]}
        face="proud" tilt={-13*proud} gaze={[.74,.38]} mouth={mouth(p,'b05')}/>
    </g>
    <Pirate x={307} y={1250} scale={1.68} frame={frame} variant={1} fromBehind tilt={-6*rise}/>
    <Kid x={1650} y={1280} scale={2.08} frame={frame} fromBehind tilt={5*rise}/>
  </>;
};

const No: Shot = p => {
  const {frame,timing} = p;
  const no = cue(timing,'b06','no');
  const shake = (delay: number) => {
    const progress = ease(frame,no+delay,no+delay+14);
    return Math.sin(progress*Math.PI*3)*Math.sin(progress*Math.PI);
  };
  return <>
    <DayDeck frame={frame}/>
    <Pirate x={345} y={1410} scale={3.2} frame={frame} variant={3}
      face="question" gaze={[.55,.08]} tilt={shake(3)*7}/>
    <Pirate x={1555} y={1420} scale={3.18} frame={frame} variant={2}
      face="question" gaze={[-.55,.08]} tilt={shake(6)*7}/>
    <Boss x={947} y={1810} scale={4.44} frame={frame} detail="bust" face="question"
      gaze={[.7,-.12]} tilt={shake(0)*8} mouth={mouth(p,'b06')}/>
  </>;
};

const Fifty: Shot = p => {
  const {frame,timing} = p;
  const worth = cue(timing,'b07','worth');
  const fifty = cue(timing,'b07','fifty');
  const kick = snap(frame,worth,9)*(1-ease(frame,worth+5,fifty));
  const slip = ease(frame,fifty,fifty+12);
  const show = snap(frame,fifty,13);
  const knee: Pose = {...boundPose, leftLeg: [[-20,-91],[-101,-79],[-51,0]]};
  return <>
    <DayDeck frame={frame}/>
    <g transform={camera(1.22,-186,-165)}>
      <Crew frame={frame} face={show > .25 ? 'shock' : 'curious'} react={show}/>
      <Boss x={724} y={987} scale={1.55} frame={frame} gaze={[.78,-.2]}
        face={show > .25 ? 'shock' : 'question'} tilt={-10*show} motion={2}/>
      <Seat kind="crate" x={929-26*snap(frame,worth,10)} y={964} scale={1.4}/>
      <Caesar x={1114-11*kick} y={974} scale={1.59} frame={frame}
        pose={blendPose(blendPose(boundPose,knee,kick),{...poses.spread,openRightHand:true,openLeftHand:true},show)}
        overlay={slip < 1 ? <g transform={`translate(0 ${slip*24}) scale(1 ${1-.67*slip})`}>
          <RopeWrap frame={frame} slip={slip}/>
        </g> : undefined} face="proud" tilt={-7*show} gaze={[-.65,.03]} mouth={mouth(p,'b07')}/>
      {slip === 1 && <g transform="translate(1114 984) scale(1.69 .23)"><RopeWrap frame={frame} slip={1}/></g>}
    </g>
  </>;
};

const Whisper: Shot = p => {
  const {frame,timing} = p;
  const pull = snap(frame,cue(timing,'b08','boss'),13);
  const whisper = snap(frame,cue(timing,'b08','is'),10);
  const reach: Pose = {...poses.idle, rightArm: [[35,-208],[89,-177],[91,-274+27*pull]],
    rightArmOverHead:true};
  return <>
    <DayDeck frame={frame}/>
    <Caesar x={1680} y={1170} scale={2.0} frame={frame} face="proud" gaze={[-.68,.1]} motion={2}/>
    <Boss x={1090-45*pull} y={1704+82*pull} scale={4.13} frame={frame} detail="bust"
      gaze={[.9,-.09]} tilt={-15*pull} face="question" motion={1}/>
    <Kid x={498+57*pull} y={1437} scale={3.82} frame={frame} hideShadow face="question"
      pose={blendPose(poses.idle,reach,pull)} gaze={[.76,-.55]} tilt={9*whisper} mouth={mouth(p,'b08')}/>
  </>;
};

const Promotion: Shot = ({frame,timing}) => {
  const raised = cue(timing,'b09','raised');
  const julius = cue(timing,'b09','julius');
  const talks = cue(timing,'b09','talks');
  if (frame < raised) {
    const more = cue(timing,'b09','more');
    return <Scale frame={frame} tip={.89} filling={1} lift={ease(frame,cue(timing,'b09','talents'),more)}
      extra={ease(frame,more,cue(timing,'b09','silver'))}
      broken={snap(frame,cue(timing,'b09','ton'),15)}/>;
  }
  if (frame < julius) {
    const own = cue(timing,'b09','own');
    const ransom = cue(timing,'b09','ransom');
    const cross = ease(frame,raised,own-2);
    const write = ease(frame,own,ransom);
    const release = ease(frame,ransom-1,cue(timing,'b09','his',1));
    const tipX = cross<1 ? -25+52*cross : 27+4*ease(frame,own-2,own)+46*write-66*release;
    const tipY = cross<1 ? 11-23*cross : -12+22*write+7*Math.sin(write*Math.PI*4)+53*release;
    // Work backwards from the tip along the forearm, including the sleeve width.
    const x = (1330+3.9*tipX-800)/3.7;
    const y = (535+3.9*tipY-1345)/3.7;
    const angle = Math.atan2(y+146,x-96);
    const draw: Pose = {...poses.proud, rightArm:[[35,-208],[99.85,-146],
      [x+3.85-25*Math.cos(angle),y-25*Math.sin(angle)]],rightArmOverHead:true};
    return <>
      <DayDeck frame={frame}/>
      <g transform="translate(1330 535) scale(3.9)">
        <PriceTag x={0} y={0} crossed={cross}/>
        <clipPath id="b09-writing"><rect x={30} y={-23} width={47*write} height={41}/></clipPath>
        <g clipPath="url(#b09-writing)"><PriceTag x={0} y={0} second={1}/></g>
      </g>
      <Caesar x={800} y={1345} scale={3.7} frame={frame} hideShadow pose={draw}
        face="smug" gaze={[.95,.55]} tilt={10+3*look(frame)} rightHand={
          <path {...edge} fill={ink.blackHair} d="M-2-6H18L25 0L18 6H-2Z"/>}/>
    </>;
  }
  const famous = cue(timing,'b09','famous');
  if (frame>=famous && frame<talks) {
    const shrug = snap(frame,famous+2,13)*(1-ease(frame,cue(timing,'b09','yet'),talks));
    const scratch = snap(frame,famous,14);
    const palmsUp: Pose = {...poses.spread,openLeftHand:true,openRightHand:true,
      leftArm:[[-35,-208],[-65,-177],[-85,-215]],
      rightArm:[[35,-208],[65,-177],[85,-215]]};
    const hand: Pose = {...poses.idle,rightArmOverHead:true,
      rightArm:[[35,-208],[111,-261],[62+6*Math.sin(frame*.8),-336]]};
    return <>
      <DayDeck frame={frame}/>
      <Pirate variant={0} x={330} y={1205} scale={2.9} frame={frame} face="calm" gaze={[.8,0]}
        pose={blendPose(poses.idle,palmsUp,shrug)} bodyOffset={[0,-16*shrug]} tilt={-9*shrug}/>
      <Kid x={926} y={1230} scale={3.65} frame={frame} face="calm" gaze={[-.7,-.2]}
        pose={{...blendPose(poses.idle,hand,scratch),rightArmOverHead:true}} tilt={6*scratch}/>
      <Pirate variant={4} x={1570} y={1210} scale={2.9} frame={frame} face="calm"
        gaze={[-shrug,0]} tilt={7*shrug}/>
    </>;
  }
  if (frame < talks) {
    const age = cue(timing,'b09','twenty-five');
    const turn = snap(frame,cue(timing,'b09','caesar'),17);
    const glance = snap(frame,cue(timing,'b09','about'),12);
    const nod = snap(frame,age,12)-snap(frame,cue(timing,'b09','not'),10);
    return <>
      <DayDeck frame={frame}/>
      <Caesar x={696} y={1880+44*nod} scale={4.75} frame={frame} detail="bust"
        facing={turn > .53 ? -1 : 1} gaze={[.67-.5*turn-.96*glance,-.1+.68*nod]} face="smug"
        tilt={-13*turn+11*nod+2*look(frame)} motion={1.8}/>
      <Tag x={1110} y={499} text="JULIUS CAESAR" pop={snap(frame,julius,11)*1.18}/>
      {frame >= age && <Tag x={1110} y={693} text="25" pop={snap(frame,age,12)*1.18}/>}
    </>;
  }
  const raise = snap(frame,talks,11);
  const point: Pose = {...threatPose(.32),rightArm:[[35,-208],[93,-182],[106,-281]],pointRightHand:true};
  return <>
    <DayDeck frame={frame}/>
    <Caesar x={481} y={1005} scale={2.14} frame={frame} pose={blendPose(poses.proud,point,raise)}
      face="proud" mouth={look(frame*3) > 0 ? 'small' : 'closed'} gaze={[.77,.12]}
      tilt={look(frame)*5}/>
    {[0,2,5].map((variant,i) => <Pirate key={variant} variant={variant} x={932+i*408}
      y={962+i*24} scale={1.6} facing={-1} frame={frame} face="hopeful" gaze={[.84,-.4]}
      tilt={-9+12*look(frame,i*7)*raise} motion={2}/>)}
  </>;
};

const Rich: Shot = ({frame,timing}) => {
  const rich = cue(timing,'b10','rich');
  const embrace = snap(frame,cue(timing,'b10','love'),15);
  const wipeCue = cue(timing,'b10','already');
  const wipe = snap(frame,wipeCue,12)*(1-ease(frame,wipeCue+11,cue(timing,'b10','made')));
  if (frame >= rich) {
    const bite = snap(frame,rich,9);
    const showCoin = ease(frame,rich+7,rich+15);
    const hand: Pose = {...poses.proud, rightArm:[[35,-208],[84,-180],[39-23*bite+24*showCoin,-233-23*bite+36*showCoin]],
      rightArmOverHead:true};
    return <>
      <DayDeck frame={frame}/>
      <Kid x={976} y={1958} scale={6.42} frame={frame} hideShadow pose={hand}
        rightHand={<g transform="scale(.68)"><Hold item="coin"/></g>} face={showCoin > .35 ? "eager" : "joy"}
        mouth={bite < .5 ? 'small' : 'closed'}
        tilt={-7*bite} gaze={[.03,-.1]} motion={1.25}/>
    </>;
  }
  const hug: Pose = {...poses.idle, rightArm:[[35,-208],[101,-246],[191,-212]],
    leftArm:[[-35,-208],[-86,-194],[-53+41*wipe,-133-140*wipe]],leftArmInFront:true};
  return <>
    <DayDeck frame={frame}/>
    <Kid x={390} y={983} scale={1.98} frame={frame} face="joy" gaze={[.8,-.3]} motion={2}/>
    <Boss x={850+40*embrace} y={1160} scale={2.62} frame={frame}
      pose={blendPose(poses.idle,hug,embrace)} face="joy" gaze={[.6,.12]}
      tilt={10*embrace} tears={wipe*.75} motion={1.7}/>
    <Caesar x={1350-54*embrace} y={1120} scale={2.38} frame={frame}
      face="smug" gaze={[-.62,-.1]} tilt={5*embrace+look(frame)*2} motion={1.7}/>
  </>;
};

export const shots: Shots = {
  b01:Ransom, b02:Imagination, b03:Offended, b04:Unsure, b05:Rise,
  b06:No, b07:Fifty, b08:Whisper, b09:Promotion, b10:Rich,
};
