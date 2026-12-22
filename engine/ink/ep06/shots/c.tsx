import React from 'react';
import {blendPose, edge, ink, poses, walkPose, type Pose} from '../../puppet';
import {Boss, Caesar, Doctor, Kid, Pirate, Roman, Townsman, type Actor} from '../cast';
import {Beach, BeachClose, Campfire, Hold, Seat, Ship} from '../island';
import {OldPage} from '../rome';
import {cue, cueAfter, ease, lineById, snap, speechMouth} from '../timing';
import {Bed, Shoes, Tent} from './c-props';
import type {Shot, Shots} from './types';

const variants: Actor[] = Array.from({length: 6}, (_, variant) => props => <Pirate {...props} variant={variant}/>);
const crew = [Boss, Kid, ...variants];
const captives: Actor[] = [Caesar, Doctor, props => <Townsman {...props} variant={0}/>,
  props => <Townsman {...props} variant={2}/>];

const clutch: Pose = {...poses.idle,
  leftArm: [[-35,-208],[-63,-157],[-45,-117]], rightArm: [[35,-208],[36,-160],[-28,-109]], leftArmInFront: true};
const chin: Pose = {...poses.proud, rightArm: [[35,-208],[68,-200],[37,-239]]};
const wave = (swing: number): Pose => ({...poses.proud, openRightHand: true,
  rightArm: [[35,-208],[86,-242],[95+swing,-291]]});
const cupUp: Pose = {...poses.idle, rightArm: [[35,-208],[88,-188],[94,-215]]};
const cup = <Hold item="cup"/>;
const knife = (angle: number, scale = 1, light = 0) => <g transform={`rotate(${angle}) scale(${scale})`}>
  <Hold item="knife"/>
  <path d="M30-6L83-10L72-4L32 1Z" fill={ink.yellow} opacity={light}/>
</g>;
const flicker = (frame: number) => .37 + .22*Math.sin(frame/4) + .14*Math.sin(frame/2.6);
const mix = (a: number, b: number, t: number) => a + (b-a)*t;
const pulse = (frame: number, from: number, until: number) =>
  snap(frame,from,10)*(1-ease(frame,until-5,until));
const nudge = (frame: number, cueFrame: number, length = 12) =>
  snap(frame,cueFrame,length) - .12*Math.sin(Math.PI*ease(frame,cueFrame-5,cueFrame));
const firelight = (frame: number) => <path fill={ink.fire} opacity={flicker(frame)*.55}
  d="M-43-194Q-10-194 2-208L-10-94L-43-92Z"/>;
const Night: React.FC<{frame: number; open?: number; close?: boolean}> = ({frame,open,close}) => close
  ? <BeachClose time="night" frame={frame}/>
  : <><Beach time="night" frame={frame}/><Tent open={open}/></>;

const Departure: Shot = ({timing,frame,start,end}) => {
  const collect = cue(timing,'c01','collect');
  const almost = cue(timing,'c01','almost');
  if (frame < almost) {
    const drift = ease(frame,collect,almost);
    const x = mix(1200,1530,drift);
    const y = mix(570,494,drift);
    const scale = mix(.93,.65,drift);
    const bob = 5*Math.sin(frame/29+x/530);
    const farewell = nudge(frame,collect-4);
    return <>
      <Beach time="day" frame={frame}/>
      <Ship kind="merchant" time="day" x={x} y={y} scale={scale} frame={frame}/>
      <g transform={`translate(${x} ${y+bob}) scale(${scale})`}>
        {[-317,-254,-191,-128,54,117,180,243].map((rail,i) =>
          <Roman key={i} variant={i} x={rail} y={i===0 ? -40 : -45} scale={.29}
            hideShadow frame={frame} face="joy" facing={i%2 ? 1 : -1}
            pose={blendPose(poses.idle,wave(19*Math.sin(frame/4+i)),nudge(frame,collect+i*2))}/>)}
        <path {...edge} strokeWidth={3} fill={ink.wood} d="M-335-75Q-101-68 271-75L262-49Q-68-37-322-52Z"/>
      </g>
      <Caesar x={582} y={963} scale={1.65} frame={frame} motion={2} gaze={[.9,-.25]} face="joy"
        cloak={10*Math.sin((frame-start)/12)} pose={blendPose(poses.proud,wave(24*Math.sin(frame/4)),farewell)}/>
    </>;
  }
  const positions = [[742,644],[1197,623],[542,740],[1378,739],[407,881],[1517,884],[648,1003],[1285,1003]];
  return <>
    <Beach time="day" frame={frame}/>
    {crew.slice(0,4).map((Actor,i) => {
      const t = ease(frame,almost+i*2,mix(almost,end,.57)+i*2);
      const [x,y] = positions[i];
      return <Actor key={i} x={mix(i%2 ? 2030 : -110,x,t)} y={y} scale={.64} frame={frame}
        facing={i%2 ? -1 : 1} gaze={[.8,.2]} motion={2} pose={blendPose(walkPose(t*5,90).pose,poses.folded,ease(t,.86,1))}/>;
    })}
    {captives.map((Actor,i) => <Actor key={i} x={718+i*155} y={803+i%2*8} scale={.76} frame={frame}
      motion={2} face={i===0 ? 'smug' : 'scared'} gaze={[i%2 ? -.8 : .8,0]} pose={i===1 ? clutch : poses.idle}/>)}
    {crew.slice(4).map((Actor,i) => {
      const t = ease(frame,almost+6+i*3,end-3);
      const [x,y] = positions[i+4];
      return <Actor key={i} x={mix(i%2 ? 2040 : -120,x,t)} y={y} scale={.88} frame={frame}
        facing={i%2 ? -1 : 1} fromBehind={i>1} gaze={[1,-.1]} motion={2}
        pose={blendPose(walkPose(t*5,94).pose,poses.hipHands,ease(t,.85,1))}/>;
    })}
  </>;
};

const Keeping: Shot = ({timing,frame,end}) => {
  const left = nudge(frame,cue(timing,'c02','keeping'));
  const right = nudge(frame,cue(timing,'c02','servants'));
  const up = nudge(frame,cue(timing,'c02','full'));
  return <>
    <Beach time="day" frame={frame}/>
    <Townsman x={355} y={849} scale={1.17} frame={frame} variant={0} gaze={[1,0]} face="scared"/>
    <Doctor x={835} y={1040} scale={2.1} frame={frame} pose={blendPose(clutch,{...clutch,tilt:-14},up)}
       gaze={[-.88*left+1.7*right,-.9*up]} motion={2}
      mouth={speechMouth(lineById(timing,'c02'),frame,end)}/>
    <Pirate variant={4} x={1430} y={1019} scale={2.53} frame={frame} face="cold" gaze={[-.85,.64]}
      pose="folded" tilt={3*Math.sin(frame/19)} motion={1.1}/>
  </>;
};

const SendHome: Shot = ({timing,frame,end}) => {
  const which = cue(timing,'c03','which');
  const targets = ['which','should','send'].map(word => cue(timing,'c03',word));
  const point = nudge(frame,which);
  const scan = Math.sin((frame-which)/18);
  const sweep = ease(frame,which,targets[2]);
  const gesture: Pose = {...poses.point, rightArm: [[35,-208],[90,-200-15*sweep],[144,-196-42*sweep]]};
  return <>
    <Beach time="day" frame={frame}/>
    {[0,3,4].map((variant,i) => {
      const step = nudge(frame,targets[i]+4);
      return <Pirate key={variant} variant={variant} x={1050+i*290+40*step} y={851-22*step}
        scale={1.33-.07*step} frame={frame} face={step>.45 ? 'shock' : 'cold'} gaze={[-.95,0]} facing={-1}
        motion={1.5} pose={blendPose(poses.folded,poses.ready,step)} tilt={-14*step}/>;
    })}
    <Doctor x={257} y={873} scale={1.41} frame={frame} pose={clutch}
      face={point>.5 ? 'shock' : 'scared'} gaze={[.9,-.1]} motion={1}/>
    <Caesar x={608} y={1028} scale={2.02} frame={frame} gaze={[frame<which ? scan*.8 : .9,-.16*sweep]}
      motion={1.6} face="smug" pose={blendPose(chin,gesture,point)} point={point>.55}
      mouth={speechMouth(lineById(timing,'c03'),frame,end)}/>
  </>;
};

const Nightfall: Shot = ({timing,frame,end}) => {
  const bloodthirsty = cue(timing,'c04','bloodthirsty');
  const drink = cue(timing,'c04','drink');
  const sing = cue(timing,'c04','sing');
  const sharpen = cue(timing,'c04','sharpen');
  const then = cue(timing,'c04','then');
  if (frame < bloodthirsty) return <>
    <Night frame={frame}/>
    {/* Outline the combined silhouette, including the hat and hair. */}
    <defs><filter id="moon-rim" x="-10%" y="-10%" width="120%" height="120%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="rim"/>
      <feFlood floodColor={ink.silverShade}/>
      <feComposite in2="rim" operator="in"/>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter></defs>
    {[0,6,5].map((i,index) => {
      const Actor = crew[i];
      return <g key={i} filter="url(#moon-rim)" transform={`translate(${343+index*611} 792) skewX(${(index-1)*9}) scale(1.3 .82)`}>
        <Actor x={0} y={0} scale={1.86} frame={frame} silhouette={ink.nightShade}
          motion={3} pose={i===0 ? poses.hipHands : poses.folded}/>
      </g>;
    })}
    {[777,1126].map(x => <Seat key={x} x={x} y={918} scale={.95}/>)}
    {captives.map((Actor,i) => <Actor key={i} x={682+i*177} y={916} scale={.95} pose="sit" hideShadow
      frame={frame} motion={2} gaze={[i<2 ? -.9 : .9,-.55]} face={i===0 ? 'smug' : 'scared'}/>)}
    <Campfire x={967} y={1004} scale={.9} frame={frame}/>
  </>;
  if (frame < drink) return <>
    <Night frame={frame} close/>
    {[Boss,variants[0],variants[4]].map((Actor,i) =>
      <Actor key={i} x={398+i*559} y={1431+i%2*35} scale={3.3} detail="bust" face="cold"
        gaze={[i===1 ? 0 : i===0 ? .6 : -.6,.27]} frame={frame} motion={1.5} overlay={firelight(frame)}/>)}
    <Campfire x={949} y={1190} scale={1.9} frame={frame}/>
  </>;
  if (frame < sing) {
    const hit = pulse(frame,drink+4,sing-4);
    const hands = (wrist: number): Pose => ({...poses.idle,
      rightArm: [[35,-208],[90,-178],[wrist,-203]], tilt: 6});
    return <>
      <Night frame={frame} close/>
      <Boss x={460} y={1067} scale={2.9} frame={frame} face="joy" gaze={[.86,0]}
        pose={blendPose(hands(123),hands(162),hit)} rightHand={cup} overlay={firelight(frame)}/>
      <Pirate variant={1} x={1460} y={1047} scale={2.8} facing={-1} frame={frame} face="joy" gaze={[.86,0]}
        pose={blendPose(hands(123),hands(171),hit)} rightHand={cup} overlay={firelight(frame)}/>
      {hit>.78 && <path {...edge} stroke={ink.yellow} fill="none" d="M950 386l-13-22m40 19l12-20M961 489l-11 23"/>}
      <Campfire x={961} y={1082} scale={1.45} frame={frame}/>
    </>;
  }
  if (frame < sharpen) return <>
    <Night frame={frame}/>
    {crew.map((Actor,i) => {
      const sway = Math.sin((frame-sing)/5+i*.6);
      return <Actor key={i} x={172+i*224} y={925+i%2*37} scale={1.36} frame={frame}
        pose={blendPose(poses.idle,cupUp,.58+sway*.32)} tilt={9*sway} rightHand={i%2===0 ? cup : undefined}
        face="joy" mouth={sway>-.35 ? 'wide' : 'round'} overlay={firelight(frame)}/>;
    })}
    <Campfire x={964} y={1041} scale={1.4} frame={frame}/>
  </>;
  if (frame < then) {
    const stroke = (1+Math.cos((frame-sharpen)/3))/2;
    const wrist = mix(85,133,stroke);
    const pose: Pose = {...poses.idle,rightArm: [[35,-208],[65,-166],[wrist,-152]]};
    return <>
      <Night close frame={frame}/>
      <Seat x={1003} y={1026} scale={2.5} kind="crate"/>
      <path {...edge} fill={ink.stone} d="M809 814L848 760L1068 749L1151 783L1124 823L851 831Z"/>
      <path fill={ink.stoneShade} d="M809 814L1127 783L1151 783L1124 823L851 831Z"/>
      <Pirate variant={5} x={593} y={1304} scale={3.41} frame={frame} pose={pose}
        gaze={[.8,.6]} face="cold" rightHand={knife(-Math.atan2(14,wrist-65)*180/Math.PI-3,1.14,flicker(frame)*.45)} overlay={firelight(frame)}/>
      {stroke>.52 && [0,1,2,3].map(i => <path key={i} {...edge} stroke={ink.yellow} strokeWidth={4}
        d={`M${927+i*29+57*stroke} ${793-i*7}l${14+i*6} ${-11-i*6}`}/>)}
      <Campfire x={1499} y={943} scale={1.8} frame={frame}/>
    </>;
  }
  const out = cue(timing,'c04','comes');
  const open = nudge(frame,then);
  const step = ease(frame,then+5,end-9);
  const turn = nudge(frame,out);
  return <>
    <Night frame={frame} open={open}/>
    <Doctor x={mix(1342,1170,step)} y={mix(793,862,step)} scale={mix(1.01,1.31,step)} frame={frame}
      pose={blendPose(walkPose(step*1.22,-78).pose,clutch,ease(step,.75,1))}
      facing={-1} gaze={[.78,0]} overlay={firelight(frame)}/>
    {[0,1,3,5,7].map((index,i) => {
      const Actor = crew[index];
      return <Actor key={index} x={159+i*170} y={970+i%2*39} scale={1.14} frame={frame}
        gaze={[mix(-.6,.98,turn),-.12]} tilt={-11*turn} pose={i%2===0 ? cupUp : poses.idle}
        rightHand={i%2===0 ? cup : undefined} face={turn>.45 ? 'cold' : 'joy'}
        mouth={turn>.35 ? 'closed' : 'round'} overlay={firelight(frame)}/>;
    })}
    <Campfire x={895} y={966} frame={frame} scale={1.12}/>
  </>;
};

const Quiet: Shot = ({timing,frame,end}) => {
  const quiet = cue(timing,'c05','quiet');
  const could = cue(timing,'c05','could');
  if (frame>=could && frame<quiet) {
    const pause: Pose = {...poses.idle,rightArm:[[35,-208],[93,-149],[93,-206]]};
    return <>
      <Night close frame={frame}/>
      {[Boss,variants[4],variants[0]].map((Actor,i) =>
        <Actor key={i} x={270+i*620} y={1260} scale={2.94} frame={could} pose={pause}
          gaze={[.96,-.14]} face="shock" mouth="small"
          rightHand={i===1 ? knife(8) : <g transform="rotate(180)">{cup}</g>}/>)}
    </>;
  }
  const sink = nudge(frame,quiet,17);
  const wring = Math.sin(frame/4)*(1-.75*sink);
  const pose: Pose = {...clutch, leftArm: [[-35,-208],[-61,-174],[-6+4*wring,-169+4*wring]],
    rightArm: [[35,-208],[62,-177],[6+4*wring,-172-4*wring]], tilt: 6+13*sink};
  return <>
    <Night close frame={frame}/>
    <Doctor x={1002} y={1370-35*sink} scale={3.1-.44*sink} frame={frame} pose={pose}
      gaze={[-.66,.05+.36*sink]} motion={1.15} overlay={firelight(frame)}
      mouth={speechMouth(lineById(timing,'c05'),frame,end)}/>
    <Campfire x={447} y={1084} scale={1.92} frame={frame}/>
  </>;
};

const Silence: Shot = ({timing,frame,start,end}) => {
  const you = cue(timing,'c06','you');
  const boss = cueAfter(timing,'c06','boss');
  const knifeCue = cue(timing,'c06','knife');
  if (frame < you) {
    const drop = ease(frame,start,you);
    return <>
      <Night close frame={frame}/>
      <Doctor x={952} y={1813} scale={4.6} detail="bust" frame={frame} face="scared" gaze={[-.8,.1]} tilt={9}/>
      <path {...edge} transform={`translate(${1193-25*drop} ${365+202*drop})`}
        d="M0-22Q-21 6-9 13Q10 24 14 5Q15-3 0-22Z" fill={ink.sky}/>
    </>;
  }
  if (frame < boss) {
    const look = nudge(frame,cue(timing,'c06','look')+5);
    return <>
      <Night close frame={frame}/>
      <Kid x={1010} y={1467} scale={4.88} detail="bust" frame={frame} face="question"
        gaze={[mix(-.9,.9,look),-.12]} tilt={mix(-6,7,look)}/>
    </>;
  }
  const glance = nudge(frame,knifeCue);
  const wrist: Pose = {...poses.folded,rightArm: [[35,-208],[66,-152],[110,-153]]};
  return <>
    <Night close frame={frame}/>
    <Boss x={785} y={1595} scale={4.17} frame={frame} face="cold" pose={wrist}
      gaze={[.27+.55*glance,.05+.9*glance]} tilt={15*glance}
      overlay={firelight(frame)} rightHand={knife(-5-8*ease(frame,knifeCue,end),1.19,flicker(frame))}/>
    <Campfire x={283} y={1138} scale={2.2} frame={frame}/>
  </>;
};

const Shush: Shot = ({timing,frame,end}) => {
  const heard = cue(timing,'c07','heard');
  const shh = cue(timing,'c07','shh');
  const rush = nudge(frame,heard,13);
  const hush = nudge(frame,shh,9);
  const freeze = frame>=shh;
  const lower = ease(frame,shh+4,end-3);
  const catchPlate = ease(frame,shh,shh+8);
  const finger: Pose = {...poses.hipHands, rightArm: [[35,-208],[17,-225],[16,-247]],
    pointRightHand: true,rightArmOverHead:true};
  const intercept: Pose = {...poses.idle, rightArm: [[35,-208],[67,-149],[91,-148]]};
  return <>
    <Night frame={frame}/>
    {crew.slice(1).map((Actor,i) => {
      const cover: Pose = {...poses.idle, rightArm: [[35,-208],[95,-220],[156,-254]],
        rightArmOverHead: true,openRightHand: true};
      return <Actor key={i} x={[635,805,978,1170,1383,1535,1725][i]} y={911+i%2*10} scale={i===0 ? 1.51 : .99}
        frame={frame} gaze={[-.92,-.1]} face={freeze ? 'shock' : 'question'} motion={freeze ? 0 : 2}
        pose={i===2 ? blendPose(cupUp,intercept,catchPlate) : i===4 ? blendPose(poses.idle,cover,lower) :
          blendPose(cupUp,poses.idle,lower)}
        rightHand={i===2 ? (catchPlate>.85 && <Hold item="tray"/>) : i%3===0 ? cup : undefined}
        overlay={firelight(frame)}/>;
    })}
    {catchPlate>0 && catchPlate<=.85 && <g transform={`translate(1071 ${mix(691,768,catchPlate)}) rotate(${17*Math.sin(Math.PI*catchPlate)})`}>
      <Hold item="tray"/>
    </g>}
    <Seat x={397} y={1001} scale={1.91} kind="crate"/>
    <Boss x={mix(396,365,rush)} y={1001-35*Math.sin(Math.PI*ease(frame,heard,shh))} scale={1.91}
      frame={frame} face="angry" pose={blendPose(blendPose(poses.sit,poses.windup,rush),finger,hush)}
      facing={frame<heard ? -1 : 1} gaze={[.93,-.03]} hideShadow={rush<.65}
      mouth={speechMouth(lineById(timing,'c07'),frame,end)} overlay={firelight(frame)}/>
    <Campfire x={679} y={1030} frame={frame} scale={1.15}/>
  </>;
};

// The Puppet draws flat soles beyond the ankle. Clip just those ends and
// connect each lifted heel to a toe directly below the planted foot.
const Sneak = ({Actor,index,x,y,scale,phase,frame,halt}: {
  Actor: Actor; index: number; x: number; y: number; scale: number;
  phase: number; frame: number; halt: boolean;
}) => {
  const kid = Actor===Kid;
  const walk = walkPose(phase+index*.12,-32);
  const leg = ([hip,knee,foot]: Pose['leftLeg']): Pose['leftLeg'] =>
    [hip,[knee[0]-13,knee[1]-7],[foot[0],foot[1]*1.85-12]];
  const pose: Pose = {...walk.pose, lean:-9, tilt:7,
    leftLeg:leg(walk.pose.leftLeg),rightLeg:leg(walk.pose.rightLeg),
    leftArm:[[-35,-208],[-66,-177],[-89,-156]],rightArm:[[35,-208],[64,-179],[86,-155]]};
  const feet = [pose.leftLeg[2],pose.rightLeg[2]];
  const clip = 'c08-sole-'+index;
  const shoes = <g transform={`rotate(${kid ? -47 : -138})`}><Shoes/></g>;
  return <g transform={`translate(${x+phase*walk.groundSpeed*scale} ${y}) scale(${scale})`}>
    <ellipse rx={68} ry={11} fill={ink.shadow}/>
    <clipPath id={clip}>
      <path d={`M-220-480H220V${feet[1][1]}H0V${feet[0][1]}H-220Z`}/>
    </clipPath>
    <g clipPath={`url(#${clip})`}>
      <Actor x={0} y={0} scale={kid ? 1/.78 : 1} frame={frame} hideShadow pose={pose}
        bodyOffset={walk.bodyOffset} face={halt?'shock':'question'} gaze={halt?[-.5,.81]:[-.93,.12]}
        leftHand={kid?undefined:shoes} rightHand={kid?shoes:undefined} overlay={firelight(frame)}/>
    </g>
    {feet.map(([ax,ay],i)=><path key={i} {...edge} fill="none" d={`M${ax} ${ay-1}l-6 13h-6`}/>)}
  </g>;
};

const OldBooks: Shot = ({timing,frame,end}) => {
  const sent = cue(timing,'c08','sent');
  const pirates = cue(timing,'c08','pirates');
  const shut = cue(timing,'c08','shut');
  if (frame<pirates) {
    const sleep = cue(timing,'c08','sleep');
    const tell = cue(timing,'c08','tell');
    const pull = nudge(frame,sleep,14);
    const phase = ease(frame,sent,tell)*1.5;
    const walk = walkPose(phase,65);
    const scale = 1.2;
    const turn = nudge(frame,tell,11);
    return <OldPage>
      <path {...edge} stroke={ink.tentShade} fill={ink.marble} d="M177 370Q360 163 832 247Q1100 298 1380 219Q1623 182 1742 382L1747 865Q1445 919 1028 885Q579 866 173 878Z"/>
      <g transform="translate(221 814) scale(1.64)">
        <Bed/>
        <g transform="translate(233 -113) rotate(-90) scale(.69)">
          <Caesar x={0} y={0} frame={frame} closedEye="both" face="smug" detail="bust" motion={1.4}/>
        </g>
        <path {...edge} d={`M${74-26*pull} ${-104-21*pull}Q124 ${-130-25*pull} 256-101L251-57H54Q72-76 ${74-26*pull} ${-104-21*pull}Z`} fill={ink.blue}/>
        <path d="M60-71L252-77L251-57H54Z" fill={ink.blueShade}/>
        <circle cx={85-26*pull} cy={-107-20*pull} r={6} fill={ink.outline}/>
      </g>
      <Doctor x={730+phase*walk.groundSpeed*scale} y={840} scale={scale} frame={frame}
        bodyOffset={walk.bodyOffset} gaze={[.9,0]} tilt={-8*turn}
        pose={phase===0 ? poses.idle : blendPose(walk.pose,poses.present,ease(frame,tell,pirates))}/>
      {crew.map((Actor,i) => <Actor key={i} x={1102+i%4*161+Math.floor(i/4)*67} y={605+Math.floor(i/4)*243}
        scale={.86} frame={frame} facing={turn>.35 ? -1 : 1} motion={1.6}
        tilt={-7+18*turn} gaze={[.3+.65*turn,0]} face={turn>.4 ? 'question' : 'calm'}/>)}
    </OldPage>;
  }
  const phase = (frame-pirates)*1.45/Math.max(1,end-pirates);
  // At .75 the left knee is at its apex and the right toe is planted.
  const kidPhase = .25+.5*Math.min(1,(frame-pirates)/Math.max(1,shut-pirates));
  return <>
    <Night frame={frame}/>
    <Campfire x={250} y={914} scale={.8} frame={frame}/>
    {crew.filter(Actor=>Actor!==Kid).map((Actor,i) =>
      <Sneak key={i} Actor={Actor} index={i+1} x={221+i*207} y={891+i*11} scale={1.09+i*.017}
        frame={frame} phase={phase} halt={false}/>)}
    <Sneak Actor={Kid} index={0} x={1772} y={1011} scale={1.6}
      frame={Math.min(frame,shut)} phase={kidPhase} halt={frame>=shut}/>
  </>;
};

export const shots: Shots = {
  c01: Departure, c02: Keeping, c03: SendHome, c04: Nightfall,
  c05: Quiet, c06: Silence, c07: Shush, c08: OldBooks,
};
