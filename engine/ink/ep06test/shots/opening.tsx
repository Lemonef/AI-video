import React from 'react';
import {Puppet, Crowd, FlipChart, Crate, Suitcase, blendPose, walkPose, flipChartPageEdge,
  poses, edge, ink, type Pose} from '../../puppet';
import {Camp} from '../camp';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const NameTag: React.FC<{pop: number}> = ({pop}) =>
  <g transform={`translate(1190 462) scale(${pop})`}>
    <path {...edge} fill={ink.redShade} d="M-38-55H505L490 49H-53Z" transform="translate(8 9)"/>
    <path {...edge} fill={ink.tent} d="M-38-55H505L490 49H-53Z"/>
    <text x="226" y="16" textAnchor="middle" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive"
      fontWeight="900" fontSize="42" fill={ink.outline}>ALEXANDER THE GREAT</text>
  </g>;

const breezeAt = (frame: number) => Math.sin(frame/10)*9 + Math.sin(frame/19)*5;

const Narration: Shot = ({timing, frame, start}) => {
  const name = cue(timing,'n1','alexander');
  const plant = cue(timing,'n1','great');
  const conquered = cue(timing,'n1','conquered');
  const today = cue(timing,'n1','today');
  const about = cue(timing,'n1','about');
  const lose = cue(timing,'n1','lose');
  const breeze = breezeAt(frame);
  if (frame < lose) {
    const scale = 2.33;
    const progress = Math.min(1, Math.max(0,(frame-start)/Math.max(1,plant-start)));
    const landingPhase = 1.5;
    const phase = -.5 + 2*progress;
    const step = walkPose(phase,94);
    const planted: Pose = {...poses.proud, leftLeg:step.pose.leftLeg, rightLeg:step.pose.rightLeg};
    const gather = ease(frame,conquered-7,conquered);
    const flick = snap(frame,conquered,13);
    const flourish: Pose = {...planted, leftArm:[[-35,-208],[-86,-175],[-126,-163]]};
    const pose = blendPose(blendPose(step.pose,planted,snap(frame,plant,12)),flourish,
      (.28*gather + .72*flick)*(1-ease(frame,conquered+5,conquered+19)));
    const look = snap(frame,today,12);
    const chin = snap(frame,about,9);
    return <>
      <Camp portrait frame={frame}/>
      <Puppet costume="king" x={795+(phase-landingPhase)*step.groundSpeed*scale} y={1066} scale={scale}
        frame={frame} seed="king" pose={pose} face={look>.5 ? 'smug' : 'proud'}
        gaze={[.65*(1-look),-.22*chin]} tilt={7*look-5*chin}
        bodyOffset={[0,step.bodyOffset[1]+5*(snap(frame,plant,9)-ease(frame,plant+3,plant+12))]}
        cloak={breeze+21*gather-92*flick+71*ease(frame,conquered+5,conquered+20)} motion={1.3}/>
      {frame >= name && <NameTag pop={snap(frame,name,13)}/>}
    </>;
  }
  return <>
    <Camp frame={frame}/>
    <Crowd x={1180} y={858} frame={frame}/>
    <Puppet x={680} y={937} scale={1.17} frame={frame} seed="front" pose="folded"/>
    <Puppet costume="king" x={370} y={927} scale={1.22} frame={frame} seed="king"
      pose="proud" face="proud" cloak={breeze} motion={.8}/>
  </>;
};

const Alexander: Shot = ({timing, frame, start, end}) => {
  const a1 = lineById(timing,'a1');
  const news = cue(timing,'a1','news');
  const everybody = cue(timing,'a1','everybody');
  const going = cue(timing,'a1','going');
  const further = cue(timing,'a1','further');
  const breeze = breezeAt(frame);
  const anticipateSpread = blendPose(poses.ready,poses.windup,ease(frame,everybody-5,everybody));
  const spread = blendPose(anticipateSpread,poses.spread,snap(frame,everybody,13));
  const preparePoint = blendPose(spread,poses.windup,ease(frame,going-6,going));
  const point = snap(frame,going,13);
  const gesture = blendPose(preparePoint,poses.point,point);
  const king = {x:548,y:871,scale:1.55};
  const chart = {x:688,y:420,scale:.8};
  const release = news + Math.max(3,Math.round((everybody-news)*.6));
  const lift = ease(frame,news,release);
  const followThrough = ease(frame,release,everybody);
  const flip = .62*lift+.38*followThrough;
  const [edgeX,edgeY] = flipChartPageEdge(.62*lift);
  const reach = ease(frame,Math.max(start,news-10),news);
  const recover = ease(frame,release,everybody);
  const bodyOffset = [12*point-9*Math.sin(Math.PI*ease(frame,going-6,going))+19*reach*(1-recover),0] as const;
  const wristX = (chart.x+chart.scale*edgeX-king.x)/king.scale-bodyOffset[0];
  const wristY = (chart.y+chart.scale*edgeY-king.y)/king.scale;
  const grip: Pose = {...gesture, rightArm:[
    [35,-208], [(35+wristX)*.5+17,-197+(wristY+208)*.34], [wristX,wristY],
  ]};
  const pose = blendPose(gesture,grip,reach*(1-recover));
  return <>
    <Camp frame={frame}/>
    <Crowd x={1555} y={803} frame={frame} columns={12} scale={.48}/>
    <Crate x={544} y={962}/>
    <g transform={`translate(${chart.x} ${chart.y}) scale(${chart.scale})`}>
      <FlipChart x={0} y={0} flip={flip} arrow={ease(frame,further,Math.min(further+10,end-1))}/>
    </g>
    <Puppet x={1537} y={912} scale={1.12} frame={frame} seed="front" pose="folded"/>
    <Puppet costume="king" {...king} frame={frame} seed="king"
      pose={pose} face="eager" cloak={breeze} point={point>.52}
      mouth={speechMouth(a1,frame,end)}
      bodyOffset={bodyOffset}/>
  </>;
};

const Soldier: Shot = ({timing, frame, end}) => {
  const s1 = lineById(timing,'s1');
  const query = cue(timing,'s1','further');
  const recoil = snap(frame,query,12);
  return <>
    <Camp frame={frame}/>
    <Crowd x={1430} y={826} frame={frame} columns={12} scale={.53}/>
    <Puppet x={902} y={1685} scale={4.1} frame={frame} seed="front" pose="folded" detail="bust"
      face="question" brow={1.44*snap(frame,query-2,11)} tilt={8*recoil}
      bodyOffset={[-6*recoil,-9*recoil]} gaze={[-.7+.43*recoil,-.14*recoil]}
      mouth={speechMouth(s1,frame,end)}/>
    <Suitcase x={1320} y={1280} scale={2.5}/>
  </>;
};

export const shots: Shots = {n1: Narration, a1: Alexander, s1: Soldier};
