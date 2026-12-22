import React from 'react';
import {random} from 'remotion';
import {Crate, Helmet, Puppet, Shadow, blendPose, edge, ink, poses, walkPose} from '../../puppet';
import type {Point, Pose} from '../../puppet';
import {Camp} from '../camp';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const gesture = (from: Pose, windup: Pose, to: Pose, frame: number, hit: number, length = 12) =>
  blendPose(blendPose(from,windup,ease(frame,hit-5,hit)),to,snap(frame,hit,length));

const wristAngle = (pose: Pose) => {
  const [,elbow,wrist] = pose.rightArm;
  return Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0])*180/Math.PI;
};

const Paddle: React.FC<{angle: number}> = ({angle}) =>
  <g transform={`rotate(${angle})`}>
    <path {...edge} fill={ink.wood} d="M-4 4V-43H4V4Z"/>
    <rect {...edge} x="-33" y="-95" width="66" height="57" rx="10" fill={ink.red}/>
    <path fill={ink.redShade} d="M-30-86Q-30-91-24-92H-19V-41H-24Q-30-42-30-48Z"/>
    <path {...edge} fill={ink.white} d="M-19-80H-10V-61H-19ZM-10-79H13Q20-79 18-73L15-66Q14-63 9-63H3L5-53Q5-47 0-48L-9-61Z"/>
  </g>;

const Altar: React.FC<{frame: number; origin: number}> = ({frame,origin}) => {
  const drift = Math.sin((frame-origin)/10)*15;
  return <g transform="translate(580 983)">
    <Shadow rx={145} ry={17}/>
    <path {...edge} fill={ink.stone} d="M-89-112H89L79-9H-79Z"/>
    <path fill={ink.stoneShade} d="M-86-109H-52L-45-12H-75Z"/>
    <path {...edge} fill={ink.stone} d="M-115-114L-99-143H99L115-114L108-100H-109Z"/>
    <path fill={ink.stoneShade} d="M-112-113H111L106-103H-107Z"/>
    <path {...edge} fill={ink.bronze} d="M-49-159H49Q40-134 0-134Q-39-134-49-159Z"/>
    <ellipse {...edge} cx="0" cy="-159" rx="49" ry="10" fill={ink.bronzeShade}/>
    <path fill={ink.whiteShade} d={`M0-160Q-18-184 2-207Q${24+drift} -235 ${drift-16} -261Q${39+drift} -239 12-207Q-8-183 5-160Z`}/>
  </g>;
};

const peer: Pose = {
  ...poses.headDown, tilt: 23,
  rightArm: [[35,-208],[66,-165],[59,-116]],
};
const verdict: Pose = {
  ...poses.idle, tilt: -9, rightArm: [[35,-208],[76,-195],[99,-235]],
};
const despair: Pose = {
  ...poses.headDown, tilt: 18, leftArmInFront: true,
  leftArm: [[-35,-208],[-83,-268],[-36,-334]],
};

const Omen: Shot = ({timing,frame,start,end}) => {
  const checks = cue(timing,'n6','checks');
  const know = cue(timing,'n6','know');
  const signs = cue(timing,'n6','signs');
  const are = cue(timing,'n6','are');
  const bad = cue(timing,'n6','bad');
  const caught = snap(frame,bad,8);
  const sadAt = Math.min(bad+4,end-9);
  const sad = snap(frame,sadAt,11);
  const inspect = gesture(poses.idle,poses.ready,peer,frame,checks);
  const priest = gesture(inspect,poses.windup,verdict,frame,signs,10);
  const raised = frame >= signs+4;
  return <>
    <Camp portrait/>
    <Puppet costume="king" x={1265} y={1425} scale={3.27} seed="king" frame={frame}
      pose={gesture(poses.proud,poses.windup,despair,frame,sadAt,11)}
      face={sad > .47 ? 'sad' : frame >= bad ? 'shock' : frame >= are ? 'joy' : 'hopeful'}
      gaze={frame >= bad ? [0,.35*sad] : [-1,.43]}
      tilt={7*caught}
      bodyOffset={[8*Math.sin((frame-start)/15)+9*snap(frame,are,9),15*sad]}/>
    <Puppet costume="priest" x={417} y={1129} scale={2.18} seed="priest" frame={frame}
      pose={priest} face={raised ? 'sad' : 'question'}
      gaze={raised ? [1,0] : [1,1]}
      bodyOffset={[31*snap(frame,checks,12)-22*snap(frame,signs,10),
        19*snap(frame,checks,12)+5*Math.sin((frame-know)/9)-23*snap(frame,signs,10)]}
      rightHand={<Paddle angle={180*(1-snap(frame,signs,10))-wristAngle(priest)}/>}/>
    <Altar frame={frame} origin={start}/>
  </>;
};

const skyward: Pose = {
  ...poses.ready, tilt: -15, rightArm: [[35,-208],[87,-246],[106,-334]],
};
const bothUp: Pose = {
  ...skyward, leftArm: [[-35,-208],[-84,-245],[-103,-331]],
};
const wagBase: Pose = {
  ...poses.ready, tilt: 8, rightArm: [[35,-208],[96,-178],[111,-235]],
};
const pointHand = <path fill={ink.outline} d="M3-4H20Q25-4 25-1Q25 2 20 2H3Z"/>;

const Backs: React.FC<{frame: number; origin: number}> = ({frame,origin}) =>
  <g>{Array.from({length: 9}, (_,i) => {
    const seed = `audience:${i}`;
    const y = 1027 + random(seed)*32;
    const turn = (4+i%3)*Math.sin((frame-origin)/15+i);
    return <g key={seed} transform={`translate(${108+i*213} ${y}) rotate(${turn})`}>
      <path {...edge} fill={ink.greenShade} d="M-67 75Q-61 37 0 36Q61 37 67 75Z"/>
      <circle {...edge} r="57" fill={ink.white}/>
      <path fill={ink.whiteShade} d="M-55-11Q-36 59 29 47A54 54 0 0 1-55-11Z"/>
      {i%3 === 0 && <Helmet/>}
      {i%3 === 1 && <path {...edge} fill={ink.redShade} d="M-56-13Q0-24 56-13L57-1Q0-12-57-1Z"/>}
    </g>;
  })}</g>;

const Address: Shot = ({timing,frame,start,end}) => {
  const line = lineById(timing,'a7');
  const godWord = line.words.some(({w}) => /^guards\b/i.test(w)) ? 'guards' : 'gods';
  const first = cue(timing,'a7',godWord);
  const not = cue(timing,'a7','not');
  const you = cue(timing,'a7','you');
  const again = cue(timing,'a7',godWord,1);
  const peekAt = again + Math.max(6,Math.floor((end-again)*.52));
  const peek = ease(frame,peekAt,Math.min(peekAt+7,end-1));
  const wag = 17*Math.sin((frame-not)/2.2)*(1-ease(frame,you,you+8));
  const wagPose: Pose = {...wagBase, rightArm: [[35,-208],[96,-178],[111+wag,-235]]};
  const single = gesture(poses.ready,poses.windup,skyward,frame,first);
  const scold = gesture(single,poses.windup,wagPose,frame,not,9);
  const pose = gesture(scold,poses.windup,bothUp,frame,again,10);
  const tilt = 11*peek;
  const lift = 3*Math.sin((frame-start)/15);
  return <>
    <Camp/>
    <Crate x={960} y={950}/>
    <Puppet costume="king" x={960} y={863} scale={1.72} seed="king" frame={frame}
      pose={pose} face={frame >= not && frame < again ? 'eager' : 'smug'}
      gaze={frame >= again ? [.4*peek,-1+2*peek] : [.2,frame >= not ? .8 : -.9]}
      point={frame >= first+3} leftHand={frame >= again+3 ? pointHand : undefined}
      bodyOffset={[0,lift]} tilt={tilt} cloak={7*Math.sin((frame-start)/8)}
      mouth={speechMouth(line,frame,end)}/>
    {peek > 0 && <g transform={`translate(960 863) scale(1.72) translate(3 ${lift-286}) rotate(${pose.tilt+tilt}) translate(${-4+3.6*peek} ${-7+14*peek})`}>
      <ellipse rx={7} cy="-1" ry={7*peek} fill={ink.white}/>
      <path {...edge} fill="none" d={`M-5 1Q0 ${1+2*peek} 5 1`}/>
    </g>}
    <Backs frame={frame} origin={start}/>
  </>;
};

const stiff: Pose = {
  ...poses.idle, tilt: 2, leftArm: [[-35,-208],[-85,-208],[-91,-249]],
  rightArm: [[35,-208],[85,-208],[91,-249]],
};
const carried: Pose = {
  ...poses.shrug, tilt: 11,
  leftLeg: [[-20,-91],[-64,-64],[-113,-64]],
  rightLeg: [[22,-91],[67,-53],[113,-58]],
};
const support: Pose = {
  ...poses.cheer, tilt: -10,
  leftArm: [[-35,-208],[-93,-276],[-87,-359]],
  rightArm: [[35,-208],[94,-276],[94,-359]],
};

const AirHelmet: React.FC<{x: number; y: number; angle: number; scale: number}> =
  ({x,y,angle,scale}) => <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <Helmet/>
  </g>;

const soldierSeed = 'front';
const blinkCycle = 92 + Math.floor(random(soldierSeed+':interval')*83);
const blinkOpen = blinkCycle - Math.floor(random(soldierSeed+':offset')*blinkCycle);
const blinkFrame = (frame: number, blink: number) =>
  blinkOpen + (frame >= blink && frame < blink+3 ? frame-blink : 8);

const cheerStep = (frame: number, hit: number, cycle: number, back: boolean) => {
  const phase = Math.max(0,frame-hit)%cycle/cycle;
  return {
    jump: Math.sin(Math.PI*phase)*(back ? 51 : 81),
    crouch: -10*Math.sin(Math.PI*ease(frame,hit-6,hit)),
    pose: gesture(poses.ready,poses.windup,poses.cheer,frame,hit,9),
  };
};

const Finale: Shot = ({timing,frame,start,end}) => {
  const wild = cue(timing,'n7','wild');
  const beat = cue(timing,'n7','beat');
  const cut = cue(timing,'n7','you',1);
  const clear = cue(timing,'n7',"don't",1);

  if (frame >= cut) {
    const roll = ease(frame,cut,clear);
    const bounce = Math.sin(Math.PI*roll)*34;
    const blink = clear + Math.min(7,Math.floor((end-clear)/3));
    return <>
      <Camp portrait/>
      {frame < clear && Array.from({length: 5}, (_,i) => {
        const size = .51 + i*.065;
        const progress = (frame-cut)/(clear-cut);
        const phase = progress*12;
        const stride = 2350/(2*size*12);
        const run = walkPose(phase,stride);
        return <Puppet key={i} x={-220+2350*progress + i*155} y={687+i*29}
          scale={size} frame={frame} seed={`runner:${i}`} pose={run.pose}
          bodyOffset={run.bodyOffset} face="joy" extras={i%2 ? ['crest'] : []}/>;
      })}
      <Shadow x={1430+240*roll} y={963} rx={45} ry={9}/>
      <AirHelmet x={1430+240*roll} y={938-bounce} angle={-205+565*roll} scale={.82}/>
      <Puppet x={965} y={1136} scale={2.02} seed={soldierSeed} frame={blinkFrame(frame,blink)}
        pose="folded" face="tired" gaze={[0,0]}/>
    </>;
  }

  const showKing = frame >= beat;
  const sidestep = Math.sin((frame-wild)/3.2)*ease(frame,wild-4,wild+6);
  const carryBob = 9*Math.sin((frame-beat)/3);
  return <>
    <Camp/>
    {Array.from({length: 13}, (_,i) => {
      const seed = `celebration:${i}`;
      const back = i%2 === 0;
      const x = 132+i*137;
      const y = back ? 783 : 930;
      const size = back ? .61 : .91;
      const toss = i === 3 ? 0 : i === 9 ? 1 : -1;
      const release = wild+5+toss*8;
      const hit = toss < 0 ? wild-5+Math.floor(random(seed)*14) : release-8;
      const cycle = 23+Math.floor(random(seed+':cycle')*11);
      const {jump,crouch,pose} = cheerStep(frame,hit,cycle,back);
      const launched = toss >= 0 && frame >= release;
      const takeoff = cheerStep(release,hit,cycle,back);
      const [wristX,wristY] = takeoff.pose.rightArm[2];
      const t = ease(frame,release,release+33+toss*5);
      const tossX = x+wristX*size;
      const tossY = y-takeoff.jump+(wristY+takeoff.crouch)*size;
      if (showKing && x > 620 && x < 1310) return null;
      return <g key={seed}>
        <Shadow x={x} y={y} rx={68*size} ry={11*size}/>
        <Puppet x={x} y={y-jump} scale={size} seed={seed} frame={frame}
          pose={pose} bodyOffset={[0,crouch]} face={frame >= hit ? 'joy' : 'hopeful'}
          gaze={[x<960 ? .55 : -.55,-.7]} hideShadow
          rightHand={toss >= 0 && !launched ?
            <g transform={`rotate(${-wristAngle(pose)}) scale(.63)`}><Helmet/></g> : undefined}/>
        {launched && <AirHelmet x={tossX+(toss ? 170 : -170)*t}
          y={tossY+(y-tossY)*t-390*4*t*(1-t)}
          angle={(toss ? 1 : -1)*360*t} scale={.63*size}/>}
      </g>;
    })}
    <Puppet costume="elder" x={428} y={999} scale={1.1} seed="coenus" frame={frame}
      pose={blendPose(poses.ready,stiff,snap(frame,wild,11))}
      tilt={9*sidestep} bodyOffset={[12*sidestep,-10*Math.abs(sidestep)]} face="joy"/>
    {showKing && <>
      <Puppet x={846} y={907} scale={1.02} seed="carrier:left" frame={frame} pose={support}
        face="joy" gaze={[.8,-1]} bodyOffset={[0,carryBob]}/>
      <Puppet x={1074} y={907} scale={1.02} seed="carrier:right" frame={frame} pose={support}
        face="joy" gaze={[-.8,-1]} bodyOffset={[0,carryBob]}/>
      <Puppet costume="king" x={960} y={645+carryBob} scale={1.22} seed="king" frame={frame}
        pose={blendPose(carried,poses.shrug,.12+.1*Math.sin((frame-beat)/4))}
        face="shock" gaze={[Math.sin((frame-beat)/7),.9]} hideShadow/>
    </>}
  </>;
};

export const shots: Shots = {n6: Omen, a7: Address, n7: Finale};
