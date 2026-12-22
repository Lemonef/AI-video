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
  <g transform={`translate(${x} ${y})`}>
    <path {...edge} fill="none" d="M0-151L-226 0M0-151L226 0"/>
    {children}
    <path {...edge} fill={ink.wood} d="M-233 0H233L208 47H-208Z"/>
    <path fill={ink.woodShade} d="M-218 24H220L208 47H-208Z"/>
  </g>;

const Scale = ({frame, tip, extra = 0, lift = 0, broken = 0}: {
  frame: number; tip: number; extra?: number; lift?: number; broken?: number;
}) => {
  const spread = 493;
  const left = 539+tip*171+broken*133;
  const right = 539-tip*171;
  return <>
    <rect width={1920} height={1080} fill={ink.sky}/>
    <ellipse cx={960} cy={957} rx={256} ry={24} fill={ink.shadow}/>
    <path {...edge} fill={ink.wood} d="M729 948L789 889H911L931 364H989L1009 889H1131L1191 948Z"/>
    <path fill={ink.woodShade} d="M960 369H989L1009 889H1131L1191 948H960Z"/>
    <path {...edge} fill={ink.wood} d={`M${960-spread} ${left-161}L${960-48*broken} 373l10 23L${960-spread} ${left-139}Z`}/>
    <path {...edge} fill={ink.wood} d={`M${960+25*broken} 375L${960+spread} ${right-161}v22L${960+17*broken} 398Z`}/>
    <circle {...edge} cx={960} cy={387} r={26} fill={ink.bronze}/>
    <Pan x={960-spread} y={left}>
      <Silver x={0} y={0} scale={.64+.66*tip+.1*extra}/>
      {extra > 0 && <Silver x={0} y={-47*extra} scale={1.18*extra}/>}
    </Pan>
    <Pan x={960+spread} y={right}>
      {lift < 1 && <Seat kind="barrel" x={0} y={0} scale={.7*(1-lift)}/>}
    </Pan>
    <Caesar x={1453+lift*195} y={right-28*Math.max(0,tip-.75)*(1-lift)-lift*84} scale={.71}
      frame={frame} pose={seated} overlay={<RopeWrap frame={frame}/>} hideShadow
      face={tip > .3 ? 'shock' : 'smug'} facing={-1} tilt={12*tip} motion={1}/>
    {extra > 0 && Array.from({length: 16},(_,i) => {
      const progress = extra*1.14-i*.038;
      if (progress <= 0 || progress >= 1) return null;
      const x = 226+random('ransom-x'+i)*481;
      return <g key={i} transform={`translate(${x} ${65+progress**2*(left-68)}) rotate(${i*49+progress*280}) scale(1.4)`}>
        <Hold item="coin"/>
      </g>;
    })}
  </>;
};

const Imagination: Shot = ({frame,timing}) => {
  const half = cue(timing,'b02','half');
  const forOne = cue(timing,'b02','for');
  const laughs = cue(timing,'b02','laughs');
  if (frame >= half && frame < forOne) return <Scale frame={frame} tip={snap(frame,half,17)}/>;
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
    return <Scale frame={frame} tip={.89} lift={ease(frame,cue(timing,'b09','talents'),more)}
      extra={ease(frame,more,cue(timing,'b09','silver'))}
      broken={snap(frame,cue(timing,'b09','ton'),15)}/>;
  }
  if (frame < julius) {
    const cross = ease(frame,raised,cue(timing,'b09','own'));
    const write = ease(frame,cue(timing,'b09','own'),cue(timing,'b09','ransom')+7);
    const wristX = cross < 1 ? 105+cross*33 : 138+write*26;
    const wristY = cross < 1 ? -215-cross*15 : -227+6*Math.sin(write*Math.PI*6);
    const draw: Pose = {...poses.proud, rightArm:[[35,-208],[85,-184],[wristX,wristY]],rightArmOverHead:true};
    return <>
      <DayDeck frame={frame}/>
      <PriceTag x={1266} y={535} scale={2.3} crossed={cross} second={write}/>
      <Caesar x={800} y={1345} scale={3.7} frame={frame} hideShadow pose={draw}
        face="smug" gaze={[.95,.55]} tilt={10+3*look(frame)} rightHand={
          <path {...edge} fill={ink.blackHair} d="M-2-6H18L25 0L18 6H-2Z"/>}/>
    </>;
  }
  if (frame < talks) {
    const age = cue(timing,'b09','twenty-five');
    const turn = snap(frame,cue(timing,'b09','caesar'),17);
    return <>
      <DayDeck frame={frame}/>
      <Caesar x={696} y={1880} scale={4.75} frame={frame} detail="bust"
        facing={turn > .53 ? -1 : 1} gaze={[.67-.5*turn,-.1]} face="smug"
        tilt={-13*turn+2*look(frame)} motion={1.8}/>
      <Tag x={1110} y={499} text="JULIUS CAESAR" pop={snap(frame,julius,11)*1.18}/>
      {frame >= age && <Tag x={1405} y={692} text="25" pop={snap(frame,age,12)*.69}/>}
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
