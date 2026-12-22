import React from 'react';
import {Puppet, Suitcase, FlipChart, blendPose, poses, edge, ink, type Pose} from '../../puppet';
import {Camp} from '../camp';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import {CalendarSheet, ChartArt, Crocodile, MiniSoldier, Riverbank} from './river-props';
import type {Shot, Shots} from './types';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const wind = (frame: number) => Math.sin(frame/10)*8 + Math.sin(frame/19)*4;
const anticipate = (frame: number, hit: number, length = 7) =>
  ease(frame,hit-length,hit-2) * (1-ease(frame,hit-2,hit+3));

const pinch: Pose = {
  ...poses.ready, rightArm: [[35,-208],[97,-207],[91,-265]], tilt: 5,
};
const PinchHand: React.FC = () => <path fill={ink.outline}
  d="M0-4Q8-10 19-10Q25-10 27-6Q28-3 24-3L17-5L12-2Q13 3 20 3L24 1Q28 1 27 5Q25 10 18 9L5 6Z"/>;

const LittleRiver: Shot = ({timing, frame, end}) => {
  const one = cue(timing,'a2','one');
  const little = cue(timing,'a2','little');
  const river = cue(timing,'a2','river');
  if (frame >= little) {
    const blink = ease(frame,river-2,river+1) * (1-ease(frame,river+1,Math.min(end-1,river+6)));
    return <>
      <Riverbank frame={frame} horizon={125} shore={997}/>
      <MiniKing frame={frame}/>
      <Crocodile frame={frame} blink={blink}/>
    </>;
  }

  const drawBack = anticipate(frame,one);
  const pinchAmount = snap(frame,one-1,10);
  return <>
    <Riverbank frame={frame} horizon={397} shore={815}/>
    <Puppet x={762} y={1021} scale={2.13} costume="king" seed="king" frame={frame}
      pose={blendPose(blendPose(poses.present,poses.windup,drawBack),pinch,pinchAmount)}
      rightHand={pinchAmount>.64 ? <PinchHand/> : undefined}
      bodyOffset={[3*Math.sin(frame/16)-13*drawBack+8*pinchAmount,4*drawBack]}
      face="eager" gaze={[.81-.48*pinchAmount,-.15-.26*pinchAmount]} cloak={wind(frame)}
      mouth={speechMouth(lineById(timing,'a2'),frame,end)}/>
  </>;
};

const MiniKing: React.FC<{frame: number}> = ({frame}) =>
  <g transform={`translate(488 1012) skewX(${2*Math.sin(frame/11)}) scale(1.48)`}>
    <MiniSoldier phase={0} king/>
  </g>;

const mapPoint = (progress: number) => ({
  x: 343 + 1042*progress,
  y: 689 + 53*Math.sin(progress*Math.PI*2) + 21*progress,
});

const March: Shot = ({timing,frame,end}) => {
  const march = cue(timing,'n2','marching');
  const india = cue(timing,'n2','india');
  const progress = clamp((frame-march)/Math.max(1,india-march));
  const position = mapPoint(progress);
  const trip = snap(frame,india,Math.min(14,Math.max(4,end-india)));
  const fall = Math.min(1.045,trip);
  const dots = Array.from({length: 44}, (_,index) => mapPoint(index/43));

  return <>
    <rect width="1920" height="1080" fill={ink.tentShade}/>
    <path {...edge} fill={ink.tent} d="M74 74L1849 56L1863 1001L71 1023Z"/>
    <path {...edge} fill={ink.skyShade}
      d="M74 454L217 406L256 454L303 454L311 512L283 568L297 614L251 637L222 591L173 620L176 680L105 699L71 743Z
        M72 879L241 820L320 857L430 805L520 787L617 808L703 778L789 791L830 764L886 773L907 844
        L1002 873L1050 840L1103 846L1089 921L1225 961L1263 1009L71 1023Z
        M1279 1008L1274 929L1191 868L1215 830L1342 808L1396 768L1461 725L1505 693L1552 696
        L1601 748L1648 762L1701 843L1811 879L1861 934L1863 1001Z"/>
    <path fill={ink.tentShade} d="M326 485l22 51-24 11-16-38zm69 31 75 15-13 22-76-16zm404 191 48-26 48 21-41 31z"/>
    {[dots[0], dots[dots.length-1]].map(({x,y}) =>
      <circle key={x} {...edge} cx={x} cy={y} r="12" fill={ink.red}/>)}
    {dots.slice(1,-1).map(({x,y},index) => <circle key={x} cx={x} cy={y} r="4.5" fill={ink.outline}
      opacity={clamp(progress*43-index)}/>)}
    <g transform={`translate(${position.x} ${position.y-3}) scale(1.21)`}>
      <MiniSoldier phase={progress*18} fallen={fall}/>
    </g>
    {frame >= march && Array.from({length: 8}, (_, layer) => {
      const number = 8-layer;
      const offset = (number-1)*.111;
      const duration = india-march;
      const peel = ease(frame,march+duration*offset,march+duration*(offset+.184));
      return peel < 1 ? <CalendarSheet key={number} number={number} peel={peel}/> : null;
    })}
  </>;
};

const LookAcross: Shot = ({timing,frame,end}) => {
  const across = cue(timing,'s2','across');
  const river = cue(timing,'s2','river');
  const peek = snap(frame,across-3,13);
  const block = snap(frame,across+1,12);
  const check = snap(frame,river,12);
  const hunch = anticipate(frame,across);

  return <>
    <Riverbank frame={frame} horizon={481} shore={806}/>
    <Puppet x={1018} y={971} scale={1.83} frame={frame} seed="king" costume="king"
      pose={blendPose(poses.proud,poses.ready,block)} face="smug"
      tilt={14*block-4*check} gaze={[-.78,-.19+.48*check]} cloak={wind(frame)}
      bodyOffset={[45*block+3*Math.sin(frame/16),28*block+2*check]}/>
    <Puppet x={643} y={1011} scale={2.15} frame={frame} seed="front"
      pose={blendPose(poses.folded,poses.idle,.55*peek)} face="question"
      tilt={24*peek-18*check} brow={.25+.7*peek} gaze={[.87-.4*check,.11]}
      bodyOffset={[62*peek-10*hunch-14*check,20*peek+4*hunch]}
      mouth={speechMouth(lineById(timing,'s2'),frame,end)}/>
  </>;
};

const chart = {x: 718, y: 132, scale: 1.63};
const chartKing = {x: 477, y: 938, scale: 2.06};
const pitch: Pose = {...poses.present, rightArm: [[35,-208],[70,-175],[94,-178]]};
const turningPaper = (fold: number) =>
  `M32 29H383L${383+22*fold} ${29+385*fold}Q200 ${29+417*fold} ${32-17*fold} ${29+385*fold}Z`;

const SalesPitch: Shot = ({timing,frame,end}) => {
  const rich = cue(timing,'a3','rich');
  const brave = cue(timing,'a3','brave');
  const more = cue(timing,'a3','more');
  const elephants = cue(timing,'a3','elephants');
  const anyone = cue(timing,'a3','anyone');
  const turns = [rich-5,brave-5,more-6];
  const page = turns.filter((hit) => frame >= hit).length-1;
  const hit = turns[Math.max(0,page)];
  const flip = ease(frame,hit,hit+10);
  const fold = Math.cos(Math.PI*flip);
  const reach = turns.reduce((amount, turn) => Math.max(amount,
    ease(frame,turn-7,turn) * (1-ease(frame,turn+5,turn+14))),0);
  const follow = snap(frame,hit+5,8);
  const lift = flip < .51 ? 1-fold : 1+follow*.19;
  const wristX = (chart.x+chart.scale*(32-7*(1-lift))-chartKing.x)/chartKing.scale;
  const wristY = (chart.y+chart.scale*(29+121*(1-lift))-chartKing.y)/chartKing.scale;
  const turnPose: Pose = {...poses.ready,
    rightArm: [[35,-208],[89,-191-60*lift],[wristX,wristY]], tilt: 3};
  const two = Math.max(more+3,Math.round((more+elephants)/2));
  const many = Math.round(elephants+(anyone-elephants)*.55);
  const herd = frame < two ? 1 : frame < elephants ? 2 : frame < many ? 4 : 16;
  const glance = snap(frame,many,10) * (1-ease(frame,anyone+5,Math.min(end-2,anyone+15)));
  const grin = snap(frame,anyone+8,12);

  return <>
    <Camp/>
    <g transform={`translate(${chart.x} ${chart.y}) scale(${chart.scale})`}>
      <FlipChart x={0} y={0} flip={1}>
        <ChartArt page={page} herd={herd} frame={frame}/>
        {flip < 1 && <g>
          <path {...edge} fill={fold >= 0 ? ink.tent : ink.tentShade} d={turningPaper(fold >= 0 ? fold : .41*fold)}/>
          {fold > .02 && <g transform={`translate(0 29) scale(1 ${fold}) translate(0 -29)`}>
            <ChartArt page={page-1} herd={1} frame={frame}/>
          </g>}
        </g>}
      </FlipChart>
    </g>
    <Puppet {...chartKing} costume="king" frame={frame} seed="king" cloak={wind(frame)}
      pose={blendPose(blendPose(pitch,poses.spread,.64*grin),turnPose,reach)}
      bodyOffset={[-9*glance*(1-reach),-5*glance*(1-reach)]}
      tilt={-9*glance-4*grin} gaze={[.1+.9*glance,.17*glance]}
      face={grin>.65 ? 'joy' : glance>.55 ? 'shock' : 'eager'}
      mouth={speechMouth(lineById(timing,'a3'),frame,end)}/>
  </>;
};

const SuitcaseTake: Shot = ({timing,frame,end}) => {
  const elephants = cue(timing,'s3','elephants');
  const grab = clamp(snap(frame,elephants,10));
  const lift = .34 + .66*clamp(snap(frame,elephants+10,8));
  const x = 792;
  const y = 1040;
  const scale = 2.84;
  const bagX = x+107*scale;
  const bagY = 1018;
  const bagScale = 3.02;
  const touchX = (bagX-x)/scale;
  const touchY = (bagY-bagScale*(117.5+48*lift)-y)/scale;
  const windup = anticipate(frame,elephants);
  const handX = 62+(touchX-62)*grab-5*windup;
  const handY = -122+(touchY+122)*grab+3*windup-7*grab*(1-grab)*4;
  // Lower intersection of two radius-50 circles around shoulder and grip.
  const dx = handX-35;
  const dy = handY+208;
  const bend = Math.sqrt(2500/(dx*dx+dy*dy)-.25);
  const reach: Pose = {...poses.idle,
    rightArm: [[35,-208],[35+dx/2-dy*bend,-208+dy/2+dx*bend],[handX,handY]], tilt: 0};

  return <>
    <Riverbank frame={frame} horizon={779} shore={937}/>
    <Suitcase x={bagX} y={bagY} scale={bagScale} handleLift={lift}/>
    <Puppet x={x} y={y} scale={scale} frame={frame} seed="front"
      pose={reach}
      tilt={-1.6*Math.sin(frame/19)} face="tired" gaze={[.05,.01]}
      mouth={speechMouth(lineById(timing,'s3'),frame,end)}/>
  </>;
};

const Disagree: Shot = ({timing,frame,end}) => {
  const so = cue(timing,'a4','so');
  const does = cue(timing,'a4','does');
  const disagree = cue(timing,'a4','disagree');
  const broad = snap(frame,so+1,15);
  const scan = ease(frame,does,Math.min(end-2,disagree+19));
  const brace = anticipate(frame,so+1,5);
  const chest = snap(frame,disagree,13);
  return <>
    <Riverbank frame={frame} horizon={836} shore={1055}/>
    <Puppet x={962} y={1167} scale={2.69} costume="king" seed="king" frame={frame} hideShadow
      pose={blendPose(blendPose(poses.proud,poses.windup,brace),poses.spread,broad)}
      bodyOffset={[-16+32*scan,8*brace-8*chest]}
      face="smug" tilt={-10+14*scan-5*chest} gaze={[-.94+1.87*scan,-.35]}
      cloak={wind(frame)} mouth={speechMouth(lineById(timing,'a4'),frame,end)}/>
  </>;
};

export const shots: Shots = {a2: LittleRiver, n2: March, s2: LookAcross, a3: SalesPitch, s3: SuitcaseTake, a4: Disagree};
