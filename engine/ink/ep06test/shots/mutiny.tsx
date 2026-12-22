import React from 'react';
import {Puppet, Crowd, Crate, blendPose, poses, ink, type Limb, type Pose} from '../../puppet';
import {Camp} from '../camp';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import {Drawing, Muster, SpearRack} from './mutiny-props';
import type {Shot, Shots} from './types';

const twoSteps = (frame: number, start: number, finish: number, stride: number, lift: number) => {
  const middle = start + (finish-start)*.5;
  const first = ease(frame,start,middle);
  const second = ease(frame,middle,finish);
  const travel = stride*(first+second)*.5;
  const leg = (rest: Limb, step: number): Limb => {
    const reach = stride*step - travel;
    const height = lift*Math.sin(Math.PI*step);
    return [rest[0],[rest[1][0]+reach*.55-height*.18,rest[1][1]-height*.53],
      [rest[2][0]+reach,-height]];
  };
  return {travel, first, second, leftLeg:leg(poses.idle.leftLeg,first),
    rightLeg:leg(poses.idle.rightLeg,second)};
};

const drawingPose: Pose = {...poses.idle, tilt: 13,
  rightArm:[[35,-208],[57,-184],[12,-184]]};

const Coenus: Shot = ({timing, frame, start, end}) => {
  const line = lineById(timing,'c1');
  const many = cue(timing,'c1','many');
  const few = cue(timing,'c1','few');
  const wives = cue(timing,'c1','wives');
  const letGo = cue(timing,'c1','let');
  if (frame >= letGo) {
    const push = ease(frame,letGo,end-1);
    const scale = 3.35+.55*push;
    return <>
      <Camp portrait/>
      <Puppet costume="elder" x={964} y={432+286*scale} scale={scale} seed="coenus"
        detail="bust" frame={frame} face="hopeful" tears={.22+.18*push}
        gaze={[-.55,-.09-.18*push]} tilt={-5*push} mouth={speechMouth(line,frame,end)}/>
    </>;
  }
  if (frame >= wives) {
    const kids = cue(timing,'c1','kids');
    const lift = snap(frame,wives,18);
    const look = ease(frame,kids,kids+18);
    return <>
      <Camp portrait/>
      <Puppet x={805} y={1518} scale={3.65} seed="front" frame={frame}
        face="sad" pose={drawingPose} tilt={-15*lift}
        gaze={[.58-.97*look,.85-.97*look]} bodyOffset={[0,-10*lift]}
        rightHand={<g transform="rotate(180) scale(.92)"><Drawing/></g>}/>
    </>;
  }
  const push = ease(frame,start,wives);
  const open = snap(frame,many,16);
  const lower = snap(frame,few,18);
  const miss = snap(frame,cue(timing,'c1','miss'),15);
  const arm = blendPose(blendPose(blendPose(poses.windup,poses.present,open),
    poses.headDown,lower),poses.windup,miss*.68);
  return <>
    <Camp portrait/>
    <Puppet costume="elder" x={466} y={1130+55*push} scale={2.36+.18*push}
      seed="coenus" frame={frame} face="sad" pose={arm} tilt={-10*lower-5*miss}
      gaze={[-.66+.18*open-.32*lower,.24*lower-.34*miss]} mouth={speechMouth(line,frame,end)}
      bodyOffset={[4*open-9*lower,2*lower]}/>
    {frame >= many && <Muster appear={ease(frame,many,many+8)}
      disappear={ease(frame,few,cue(timing,'c1','left'))}/>}
  </>;
};

const Alexander: Shot = ({timing, frame, start, end}) => {
  const fine = cue(timing,'a5','fine');
  const then = cue(timing,'a5','then');
  const go = cue(timing,'a5','go');
  const stamp = fine+5;
  const raise = ease(frame,fine-3,stamp-2);
  const strike = ease(frame,stamp-2,stamp);
  const recoil = snap(frame,stamp,14);
  const hit = Math.sin(Math.PI*ease(frame,stamp,stamp+9));
  const up = snap(frame,then,12);
  const launch = ease(frame,go-4,go);
  const steps = twoSteps(frame,go,Math.min(end-4,cue(timing,'a5','you')+7),-288,37);
  const reaching: Pose = {...poses.proud,
    rightArm:[[35,-208],[62,-186],[93,-183]], openRightHand:true};
  const retract = snap(frame,Math.max(start,fine),9);
  const withdrawn = blendPose(reaching,poses.windup,retract);
  const stomp = blendPose(blendPose(withdrawn,poses.stomp,raise),poses.windup,strike);
  const raised = blendPose(blendPose(stomp,poses.cheer,up),poses.windup,launch*.53);
  const swing = Math.cos(Math.PI*(steps.first+steps.second));
  const strideArms: Pose = {...poses.idle,tilt:11,
    leftArm:[[-35,-208],[-56+34*swing,-167],[-61+60*swing,-133]],
    rightArm:[[35,-208],[63-38*swing,-170],[56-60*swing,-135]]};
  const moving = ease(frame,go,go+7);
  const arms = blendPose(raised,strideArms,moving);
  const kingScale = 1.42;
  const x = 655+steps.travel*kingScale;
  const crateY = 930-3*hit;
  const deckY = crateY-79;
  const y = deckY+(932-deckY)*steps.first;
  const rearLeg: Limb = [steps.rightLeg[0],
    [steps.rightLeg[1][0],steps.rightLeg[1][1]-(y-deckY)/kingScale*(1-steps.second)*.5],
    [steps.rightLeg[2][0],steps.rightLeg[2][1]-(y-deckY)/kingScale*(1-steps.second)]];
  return <>
    <Camp/>
    <Crowd x={1337} y={824} frame={frame} columns={10} rows={3} scale={.55} gaze={[-.5-.5*moving,0]} tilt={-9*moving}/>
    {[1035,1210,1395,1580,1755].map((soldierX,i) =>
      <Puppet key={soldierX} x={soldierX} y={925+i*7} scale={1.04} seed={i === 0 ? 'front' : `watch:${i}`}
        frame={frame} pose={i%2 ? 'idle' : 'folded'} gaze={[-.55-.45*moving,0]}
        tilt={-13*moving}/>)}
    <SpearRack x={808} y={936} scale={1.12}/>
    <Crate x={655} y={crateY}/>
    <ellipse cx={x} cy={932} rx={68*kingScale} ry={11*kingScale} fill={ink.shadow} opacity={steps.first}/>
    <Puppet costume="king" x={x} y={y} hideShadow scale={kingScale} seed="king" frame={frame}
      face="angry" gaze={[.65-1.65*moving,.03]}
      pose={{...arms,leftLeg:frame < go ? stomp.leftLeg : steps.leftLeg,
        rightLeg:frame < go ? stomp.rightLeg : rearLeg}}
      cloak={moving*(69+12*Math.sin((frame-go)/2.3))}
      bodyOffset={[-18*launch-9*moving,-5*raise*(1-strike)+12*hit-6*recoil
        -9*Math.sin(Math.PI*(steps.first+steps.second))**2]}
      mouth={speechMouth(lineById(timing,'a5'),frame,end)}/>
  </>;
};

export const shots: Shots = {c1:Coenus,a5:Alexander};
