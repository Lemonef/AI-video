import React from 'react';
import {Puppet, Crowd, Crate, blendPose, poses, edge, ink, type Limb, type Pose} from '../../puppet';
import {Camp} from '../camp';
import {cue, cueAfter, ease, lineById, snap, speechMouth} from '../timing';
import {Cough, Drawing, Fountains, Muster, Tumbleweed, Umbrella} from './mutiny-props';
import type {Shot, Shots} from './types';

const NameTag: React.FC<{pop: number}> = ({pop}) =>
  <g transform={`translate(1195 343) scale(${pop})`}>
    <path {...edge} fill={ink.redShade} d="M-145-48H153L139 49H-158Z" transform="translate(8 9)"/>
    <path {...edge} fill={ink.tent} d="M-145-48H153L139 49H-158Z"/>
    <text x="0" y="17" textAnchor="middle" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive"
      fontWeight="900" fontSize="48" fill={ink.outline}>COENUS</text>
  </g>;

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

const Silence: Shot = ({timing, frame, end}) => {
  const long = cue(timing,'n3','long');
  const cough = cue(timing,'n3','silence',1);
  const cut = cue(timing,'n3','one');
  const name = cueAfter(timing,'n3','officer');
  if (frame < cut) {
    const fade = ease(frame,long,cough+15);
    const glance = snap(frame,cough+3,14);
    const splutter = ease(frame,cough,cough+16);
    const recoil = Math.sin(Math.PI*splutter);
    const roll = (frame-long)/(cut-long);
    const scale = 1.36;
    const tilt = -12+fade*13;
    return <>
      <Camp/>
      {[.67,.79,.91].map((size,row) => <g key={row}>
        {Array.from({length:10},(_,i) => {
          const front = row === 2;
          const coughing = front && i === 4;
          const near = front && Math.abs(i-4) <= 2;
          const direction = i < 4 ? 1 : -1;
          return <Puppet key={i} x={657+123*i+(row === 1 ? 61 : 0)}
            y={738+96*row} scale={size} seed={coughing ? 'front' : `line:${row}:${i}`}
            frame={frame} gaze={[near ? -.85+(direction+.85)*glance : -.85,0]}
            tilt={coughing ? recoil*13 : near ? direction*11*glance : 0}
            bodyOffset={coughing ? [-7*recoil,7*recoil] : undefined}
            mouth={coughing && frame >= cough && frame < cough+7 ? 'round' : 'closed'}/>;
        })}
      </g>)}
      <Puppet costume="king" x={377} y={930} scale={scale} frame={frame} seed="king"
        pose="proud" face="proud" tilt={tilt+12}/>
      <g transform={`translate(${377+3*scale} ${930-286*scale}) scale(${scale}) rotate(${tilt}) translate(13 0)`}>
        <path fill={ink.white} d="M-14 19H15V34H-14Z"/>
        <path {...edge} fill="none" d={`M-13 ${21+fade*4}Q0 ${38-fade*13} 13 ${20+fade*5}`}/>
      </g>
      {frame >= cough && splutter < 1 && <Cough x={1109} y={681} progress={splutter}/>}
      {frame >= long && <Tumbleweed travel={roll}/>}
    </>;
  }

  const steps = twoSteps(frame,cut+5,Math.min(name+10,end-8),35,24);
  const left = twoSteps(frame,cut+1,name+2,-114,19);
  const right = twoSteps(frame,cut+1,name+2,114,19);
  const part = snap(frame,cut,17);
  const speaking = snap(frame,cue(timing,'n3','speaks')-3,14);
  const usher: Pose = {...poses.spread, tilt:4,
    leftArm:[[-35,-208],[-71,-177],[-90,-195]],
    rightArm:[[35,-208],[68,-178],[89,-197]]};
  const arms = blendPose(blendPose(poses.windup,usher,part),poses.ready,speaking);
  return <>
    <Camp/>
    <Crowd x={1010} y={825} frame={frame} columns={11} rows={3} scale={.55} gaze={[-.8,0]}/>
    <Puppet x={1260+right.travel*1.65} y={895} scale={1.65} frame={frame} seed="opening:right"
      pose={{...poses.folded,leftLeg:right.leftLeg,rightLeg:right.rightLeg}} gaze={[-.7,0]} tilt={-9*part}/>
    <Puppet x={651+left.travel*1.74} y={950} scale={1.74} frame={frame} seed="opening:left"
      pose={{...poses.folded,leftLeg:left.leftLeg,rightLeg:left.rightLeg}} gaze={[.85,0]} tilt={10*part}/>
    <Puppet costume="elder" x={893+steps.travel*1.92} y={981} scale={1.92} seed="coenus"
      frame={frame} pose={{...arms,leftLeg:steps.leftLeg,rightLeg:steps.rightLeg}}
      gaze={[-.85+.58*part-.31*speaking,-.1+.22*part]} face="sad"
      bodyOffset={[3*part,-6*Math.sin(Math.PI*(steps.first+steps.second))**2]}/>
    {frame >= name && <NameTag pop={snap(frame,name,15)}/>}
  </>;
};

const drawingPose: Pose = {...poses.idle, tilt: 13,
  rightArm:[[35,-208],[57,-184],[12,-184]]};

const Coenus: Shot = ({timing, frame, start, end}) => {
  const line = lineById(timing,'c1');
  const many = cue(timing,'c1','many');
  const few = cue(timing,'c1','few');
  const home = cue(timing,'c1','go');
  if (frame >= home) {
    const lift = snap(frame,cue(timing,'c1','home')+1,16);
    return <>
      <Camp portrait/>
      <Puppet x={885} y={1575} scale={3.75} seed="front" frame={frame}
        face="sad" pose={drawingPose} tilt={-19*lift} gaze={[.39-.9*lift,1-1.3*lift]}
        bodyOffset={[0,-4*lift]}
        rightHand={<g transform="rotate(180) scale(.8)"><Drawing/></g>}/>
    </>;
  }
  const push = ease(frame,start,home);
  const open = snap(frame,many,16);
  const lower = snap(frame,few,18);
  const arm = blendPose(blendPose(poses.windup,poses.present,open),poses.headDown,lower);
  return <>
    <Camp portrait/>
    <Puppet costume="elder" x={563-25*push} y={1190+55*push} scale={2.39+.26*push}
      seed="coenus" frame={frame} face="sad" pose={arm} tilt={-10*lower}
      gaze={[-.66+.18*open-.32*lower,.24*lower]} mouth={speechMouth(line,frame,end)}
      bodyOffset={[4*open-9*lower,2*lower]}/>
    <Muster appear={ease(frame,start,many+9)} disappear={ease(frame,few,cue(timing,'c1','left')+5)}/>
  </>;
};

const clapPose = (frame: number, beat: number, period: number) => {
  const phase = ((frame-beat)%period+period)%period;
  const close = frame < beat ? 0 : phase <= 3
    ? ease(phase,0,3) : 1-ease(phase,4,period*.85);
  return blendPose(poses.clapOpen,poses.clapClosed,close);
};

const Officers: Shot = ({timing, frame}) => {
  const clap = cue(timing,'n4','clap');
  const cry = cue(timing,'n4','crying');
  const burst = snap(frame,cry,17);
  const umbrella = snap(frame,cry+5,13);
  const ready = ease(frame,clap-10,clap);
  const poseAt = (offset: number, period: number) =>
    blendPose(poses.idle,clapPose(frame,clap+offset,period),ready);
  const protect: Pose = {...poses.clapOpen,
    leftArm:[[-35,-208],[-84,-212],[-101,-242]],tilt:-6};
  const right = blendPose(poseAt(2,15),protect,umbrella);
  const [,leftElbow,leftWrist] = right.leftArm;
  const wristAngle = Math.atan2(leftWrist[1]-leftElbow[1],leftWrist[0]-leftElbow[0])*180/Math.PI;
  return <>
    <Camp/>
    <Puppet costume="officer" x={417} y={988} scale={1.99} seed="applause:left"
      frame={frame} pose={poseAt(1,13)} face="joy" gaze={[.46+burst*.45,0]} tilt={7*burst}/>
    <Puppet costume="officer" x={930} y={1006} scale={2.11} seed="applause:center"
      frame={frame} pose={poseAt(0,11)} face={frame < cry ? 'joy' : 'sad'}
      mouth={frame < cry ? 'closed' : (Math.floor((frame-cry)/4)%2 ? 'round' : 'wide')}
      tears={0} tilt={-6*burst}/>
    <Puppet costume="officer" x={1410} y={989} scale={2.02} seed="applause:right"
      frame={frame} pose={right} face={frame < cry ? 'joy' : 'shock'} gaze={[-.5-.5*burst,0]}
      leftHand={frame >= cry+5 && <g transform={`rotate(${-wristAngle})`}>
        <Umbrella open={umbrella}/>
      </g>}/>
    {frame >= cry && <Fountains burst={burst} bounce={ease(frame,cry+13,cry+19)}
      pulse={Math.sin((frame-cry)/2.7)*13}/>}
  </>;
};

const Alexander: Shot = ({timing, frame, end}) => {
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
  const steps = twoSteps(frame,go,Math.min(end-3,cue(timing,'a5','you')+9),-227,42);
  const stomp = blendPose(blendPose(poses.proud,poses.stomp,raise),poses.windup,strike);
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
    <Crowd x={1337} y={824} frame={frame} columns={10} rows={3} scale={.55} gaze={[-1,0]}/>
    {[1035,1210,1395,1580,1755].map((soldierX,i) =>
      <Puppet key={soldierX} x={soldierX} y={925+i*7} scale={1.04} seed={i === 0 ? 'front' : `watch:${i}`}
        frame={frame} pose={i%2 ? 'idle' : 'folded'} gaze={[-.55-.45*moving,0]}
        tilt={-13*moving+6*hit}/>)}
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

export const shots: Shots = {n3:Silence,c1:Coenus,n4:Officers,a5:Alexander};
