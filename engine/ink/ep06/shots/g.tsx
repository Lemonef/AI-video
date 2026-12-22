import React from 'react';
import {random} from 'remotion';
import {blendPose, edge, ink, poses, walkPose, type Pose} from '../../puppet';
import {Boss, Caesar, Doctor, Kid, Pirate} from '../cast';
import {Beach, BeachClose, Chest, Hold, RowBoat, Sea, Ship, Silver} from '../island';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const swing = (frame: number, offset = 0) => Math.sin((frame + offset) / 4);
const crew = [Boss, Kid, ...Array.from({length: 6}, (_, variant) =>
  (props: React.ComponentProps<typeof Pirate>) => <Pirate {...props} variant={variant}/>)];

const Cloth = ({frame, offset = 0, color = ink.tent, shade = ink.tentShade}: {
  frame: number; offset?: number; color?: string; shade?: string;
}) => {
  const tip = swing(frame, offset) * 8;
  return <g transform="rotate(-85)">
    <path {...edge} fill={color} d={`M0 0Q28-11 62 ${-2+tip}L57 ${39+tip}Q28 21 0 22Z`}/>
    <path fill={shade} d={`M0 14Q28 11 59 ${26+tip}L57 ${39+tip}Q28 21 0 22Z`}/>
  </g>;
};

const Bundle = () => <g {...edge} transform="rotate(78)">
  <path d="M-140 0H42" stroke={ink.woodShade} strokeWidth="8"/>
  <path d="M-132 0Q-132-18-147-17L-140 1Q-171-1-176 24Q-181 53-152 55Q-117 57-116 31Q-116 11-131 5L-119-12Q-132-14-132 0Z" fill={ink.tent}/>
  <path d="M-174 38Q-146 52-117 33Q-116 57-152 55Q-171 54-174 38Z" fill={ink.tentShade} stroke="none"/>
</g>;

const packed: Pose = {...poses.idle, leftArm: [[-35,-208],[-76,-173],[-54,-235]], leftArmInFront:true};
const digging: Pose = {...poses.idle, leftArm: [[-35,-208],[-58,-160],[-58,-112]],
  rightArm: [[35,-208],[58,-160],[58,-112]], leftArmInFront:true};
const wavering = (frame: number, offset = 0, lift = 0): Pose => ({
  ...poses.idle, rightArm: [[35,-208],[84,-229],[101+16*swing(frame,offset),-275-28*lift]],
});
const cross: Pose = {...poses.idle, leftArm:[[-35,-208],[-91,-209],[-148,-208]],
  rightArm:[[35,-208],[91,-209],[148,-208]], tilt:0};

const Tally: React.FC<{frame: number; mark: number}> = ({frame,mark}) => <g transform="translate(1070 926)">
  <path {...edge} d="M-195 8L-166-144H202L221 1Z" fill={ink.woodShade}/>
  <path {...edge} d="M-200-50L-157-183L201-171L217-58Z" fill={ink.wood}/>
  <path d="M-170-116L190-111M-165-172L192-160" fill="none" stroke={ink.woodShade} strokeWidth="4"/>
  <g stroke={ink.darkHairShade} strokeWidth="4" strokeLinecap="round">
    {Array.from({length:37}, (_, index) => {
      const group = Math.floor(index/5);
      const tick = index%5;
      const x = -148+(group%4)*55;
      const y = -156+Math.floor(group/4)*52;
      return <path key={index} d={tick === 4 ? `M${x-4} ${y+17}l39-15` : `M${x+tick*9} ${y}l-4 25`}/>;
    })}
    <path d={`M44-104l${-4*ease(frame,mark,mark+7)} ${25*ease(frame,mark,mark+7)}`}/>
  </g>
  <path {...edge} d="M110-148L185-145L191-88L111-91Z" fill={ink.tent}/>
  {frame >= mark && <text x="150" y="-104" textAnchor="middle" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive"
    fontWeight="900" fontSize="42" fill={ink.outline}>38</text>}
</g>;

const ChestWall: React.FC<{frame: number; openAt: number}> = ({frame,openAt}) => <>
  {[[400,778],[700,778],[1000,778],[1300,778],[1600,778],
    [260,1000],[610,1000],[960,1000],[1310,1000],[1660,1000]].map(([x,y],index) =>
    <Chest key={index} x={x} y={y} scale={y === 778 ? 1.25 : 1.49}
      open={ease(frame,openAt+index%3,openAt+7+index%3)}/>)}
</>;

const Arrival: Shot = ({timing,frame,start}) => {
  const mark = cue(timing,'g01','thirty-eight');
  const ship = cue(timing,'g01','ship');
  const money = cue(timing,'g01','money');
  const all = cue(timing,'g01','all');
  if (frame >= all) return <><BeachClose frame={frame}/><ChestWall frame={frame} openAt={all-4}/></>;
  if (frame >= money) return <>
    <Beach frame={frame}/>
    <Ship x={1470} y={522} kind="merchant" scale={.78} frame={frame} time="day"/>
    <style>{`.ep06-g-carried-chest ellipse[fill="${ink.shadow}"] { display: none; }`}</style>
    {crew.map((Person,index) => {
      const phase = (frame-money)/17+index*.74;
      const step = walkPose(phase,-29);
      const x = 1580-index*186+step.groundSpeed*(phase-index*.74);
      const y = 621+index*54;
      return <Person key={index} x={x} y={y} scale={.63+index*.045} face="eager" frame={frame}
        bodyOffset={step.bodyOffset} gaze={[-.6,0]}
        pose={{...digging,leftLeg:step.pose.leftLeg,rightLeg:step.pose.rightLeg}}
        leftHand={<g className="ep06-g-carried-chest" transform="rotate(-102) translate(48 19)">
          <Chest x={0} y={0} scale={.55}/>
        </g>}/>;
    })}
  </>;
  if (frame >= ship) return <>
    <Beach frame={frame}/>
    <Ship x={1640-210*ease(frame,ship,money)} y={512} scale={.66} kind="merchant" time="day" frame={frame}/>
    <Kid x={815} y={963} scale={1.72} frame={frame} fromBehind pose={blendPose(poses.windup,poses.point,snap(frame,ship,9))}
      motion={1.5}/>
    <Boss x={533} y={850} scale={1.02} frame={frame} fromBehind pose="lookUp" motion={2}/>
  </>;
  const carve = snap(frame,mark,9)-ease(frame,mark+9,ship);
  return <>
    <BeachClose frame={frame}/>
    <Tally frame={frame} mark={mark}/>
    <Kid x={799} y={962} scale={1.91} frame={frame} gaze={[.82,.74]} tilt={8+6*carve}
      pose={{...poses.idle,rightArm:[[35,-208],[105,-91],[174,-98+17*carve]]}}
      rightHand={<path {...edge} d="M-14-4H21L36 0L21 4H-14Z" fill={ink.silverShade}/>}
      bodyOffset={[5*ease(frame,start,mark),2*carve]}/>
  </>;
};

const WorthIt: Shot = ({timing,frame,end}) => {
  const really = cue(timing,'g02','really');
  const sniff = snap(frame,really,8)-ease(frame,really+7,really+16);
  return <>
    <BeachClose frame={frame}/>
    <Chest x={468} y={978} open={1} scale={1.24}/>
    <Boss x={991} y={1080} scale={2.27} frame={frame} face="sad" pose={digging}
      tears={.95*ease(frame,really,really+11)} gaze={[0,.62]}
      bodyOffset={[0,-11*sniff]} tilt={-7*sniff}
      mouth={speechMouth(lineById(timing,'g02'),frame,end)}/>
    <Silver x={960} y={987} scale={2.6}/>
    <Chest x={1550} y={1000} open={1} scale={1.44}/>
  </>;
};

const MissHim: Shot = ({timing,frame,end}) => {
  const miss = cue(timing,'g03','miss');
  const him = cue(timing,'g03','him');
  const lift = Math.min(1,snap(frame,miss-5,7))-.08*ease(frame,miss-9,miss-5)+.08*ease(frame,miss-5,miss);
  const wipe = lift-snap(frame,him,10);
  const pose: Pose = {...poses.idle, rightArmOverHead:true,
    rightArm:[[35,-208],[76-21*wipe,-165-30*wipe],[65-64*wipe,-179-54*wipe]]};
  const [,elbow,wrist] = pose.rightArm;
  // Kid's narrow sleeves shift the elbow and wrist by different amounts near the centre.
  const angle = Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0]+2.8*(1-Math.min(1,Math.abs(wrist[0])/35)))*180/Math.PI;
  return <>
    <BeachClose frame={frame}/>
    <Boss x={504} y={1030} scale={1.56} frame={frame} face="sad" tears={.7} gaze={[.78,.05]} pose={digging} motion={1}/>
    <Kid x={1139} y={1392} scale={4.38} frame={frame} face="sad" tears={.9-.54*wipe}
      hideShadow tilt={6-10*wipe} gaze={[-.42,.13]} pose={pose}
      rightHand={<g transform={`rotate(${-angle})`} {...edge} strokeWidth={5/4.38 /* Kid's scale: keeps the line as thin as Kid's own */}>
        <path d="M-27-30Q-20-44-8-37Q4-47 14-38Q29-40 27-26Q34-14 22-8Q24 4 10 2L0 6L-10 1Q-24 4-22-9Q-33-17-27-30Z" fill={ink.white}/>
        <path d="M-21-9Q-12-3-3 1L10 2Q24 4 22-8Q12-2 3-4Q-12-6-21-9Z" fill={ink.whiteShade} stroke="none"/>
        <path d="M-2-4Q-8-20-14-27M2-4Q5-18 13-28M5-3Q14-11 20-14" fill="none"/>
      </g>}
      mouth={speechMouth(lineById(timing,'g03'),frame,end)}/>
    <Silver x={490} y={1039} scale={1.78}/>
  </>;
};

const waveRows = [
  [357,932,1.16], [662,966,1.39], [822,664,.63], [999,703,.68],
  [1170,740,.77], [1357,774,.81], [1546,797,.85], [1741,818,.92],
] as const;

const Farewell: Shot = ({timing,frame,start,end}) => {
  const kill = cue(timing,'g04','kill');
  const everybody = cue(timing,'g04','everybody');
  const stretch = snap(frame,kill,9);
  const prepare = ease(frame,kill-7,kill);
  const waving = blendPose(wavering(frame),poses.windup,.28*prepare);
  const salute = blendPose(waving,cross,stretch);
  const shipX = 1280;
  const boatX = 1220 + 403*ease(frame,start,end);
  const rowing = swing(frame,5);
  const sailBob = 5*Math.sin(frame/29+shipX/530);
  return <>
    <Beach frame={frame}/>
    <Ship x={shipX} y={486} scale={1.12} kind="merchant" time="day" frame={frame}/>
    {stretch>.17 && <Caesar x={shipX-10+17*stretch} y={314+sailBob} scale={.57} frame={frame}
      silhouette={ink.tentShade} pose={salute}/>}
    <RowBoat x={boatX} y={524} scale={1.12} frame={frame}>
      <Doctor x={-67} y={-3} scale={.56} frame={frame} hideShadow pose={{...poses.sit,
        rightArm:[[35,-208],[54,-155],[87+20*rowing,-103+16*rowing]]}}
        rightHand={<g transform={`rotate(${22-18*rowing})`} {...edge}>
          <path d="M-47-3H137L166-8H202L204 7H167L137 3H-47Z" fill={ink.wood}/>
        </g>} face="tired"/>
      <Caesar x={68} y={-25} scale={.72} frame={frame} hideShadow pose={salute} face="joy"
        gaze={[-.67,.18]} cloak={7*swing(frame,16)} motion={1.3}
        mouth={speechMouth(lineById(timing,'g04'),frame,end)}/>
    </RowBoat>
    {[2,3,4,5,6,7,0,1].map(index => {
      const Person = crew[index];
      const [x,y,scale] = waveRows[index];
      const reply = snap(frame,everybody+index,11)+stretch;
      return <Person key={index} x={x} y={y} scale={scale} frame={frame} fromBehind
        pose={wavering(frame,index*6,.38*reply)} bodyOffset={[2*swing(frame,index*4),-4*reply]}
        rightHand={<Cloth frame={frame} offset={index*6} color={index === 0 ? ink.red : ink.tent}
          shade={index === 0 ? ink.redShade : ink.tentShade}/>}/>;
    })}
  </>;
};

const SafeTrip: Shot = ({timing,frame,start,end}) => {
  const buddy = cue(timing,'g05','buddy');
  const swell = snap(frame,buddy,10);
  return <>
    <BeachClose frame={frame}/>
    {[2,3,4,5,6,7,0,1].map((index,order) => {
      const Person = crew[index];
      const x = [172,355,523,704,1508,1748,940,1260][order];
      const y = [881,844,881,852,861,929,1017,1046][order];
      const scale = [1.12,.89,.86,.82,.96,1.08,1.91,1.71][order];
      return <Person key={index} x={x} y={y} scale={scale} frame={frame}
        pose={blendPose(poses.ready,wavering(frame,index*6,.5*swell),snap(frame,start-6+index,10))}
        rightHand={<Cloth frame={frame} offset={index*6} color={index === 0 ? ink.red : ink.tent}
          shade={index === 0 ? ink.redShade : ink.tentShade}/>}
        face={index === 0 ? 'joy' : 'sad'} tears={index === 0 ? .54 : .82}
        gaze={[.81,-.29]} motion={1.6}
        mouth={index === 0 ? speechMouth(lineById(timing,'g05'),frame,end) : undefined}/>;
    })}
  </>;
};

const EscapePlan: Shot = ({timing,frame,start,end}) => {
  const gone = cue(timing,'g06','gone');
  const rich = cue(timing,'g06','rich');
  const alive = cue(timing,'g06','alive');
  const leave = cue(timing,'g06','leave');
  const take = cue(timing,'g06','take');
  const get = cue(timing,'g06','get');
  const go = cue(timing,'g06','go');
  const anywhere = cue(timing,'g06','anywhere');
  if (frame < rich) return <>
    <Sea frame={frame}/>
    <Ship x={1420+150*ease(frame,start,rich)} y={448} kind="merchant"
      scale={.16-.077*ease(frame,gone,rich)} frame={frame} time="day"/>
  </>;
  if (frame < alive) {
    const toss = ease(frame,rich,alive);
    return <>
      <Beach frame={frame}/>
      {crew.map((Person,index) => {
        const x = 255+index*201;
        const y = [838,960,770,910,747,884,752,902][index];
        return <Person key={index} x={x} y={y} scale={index < 2 ? 1.32 : .94} frame={frame}
          pose={blendPose(poses.windup,poses.cheer,snap(frame,rich+index%3,11))}
          face="joy" gaze={[0,-.82]} motion={1.2}/>;
      })}
      {Array.from({length:22}, (_,index) => {
        const seed = `g06-coin-${index}`;
        const rise = Math.sin(Math.PI*toss);
        const x = 240+index*68 + (random(seed+'x')-.5)*220*toss;
        const y = 685+95*random(seed+'y') - (210+230*random(seed+'height'))*rise;
        return <g key={seed} transform={`translate(${x} ${y}) rotate(${index*52+500*toss}) scale(.81)`}><Hold item="coin"/></g>;
      })}
      <Silver x={978} y={1008} scale={2.48}/>
    </>;
  }
  if (frame < leave) {
    const pat = Math.abs(swing(frame-alive))*Math.sin(Math.PI*ease(frame,alive,leave));
    const heart: Pose = {...poses.idle,rightArm:[[35,-208],[77,-179],[3+43*pat,-181-12*pat]]};
    return <>
      <BeachClose frame={frame}/>
      <Kid x={899} y={1050} scale={2.34} frame={frame} face="joy" pose={heart}
        gaze={[.25,-.1]} bodyOffset={[0,4*pat]} tilt={-5*pat}/>
      <Chest x={1395} y={1000} scale={1.62} open={1}/>
      <Silver x={1247} y={1016} scale={1.58}/>
    </>;
  }
  if (frame < take) return <>
    <BeachClose frame={frame}/>
    <Kid x={925} y={1560} scale={5.05} detail="bust" frame={frame} face={frame === leave ? 'joy' : 'shock'}
      gaze={[.82*ease(frame,leave,take),.05]} pose={blendPose(poses.ready,poses.windup,snap(frame,leave,12))}
      tilt={8*snap(frame,leave,12)} bodyOffset={[-9*snap(frame,leave,12),0]}/>
  </>;
  if (frame < get) {
    const silver = cue(timing,'g06','silver');
    const shove = snap(frame,take+4,12)-.14*ease(frame,take,take+4);
    const slip = snap(frame,silver,9);
    const edgeX = 780+44*shove+9*slip;
    const size = 1.48;
    // Solve the wrists in torso space so the palms stay on the moving side panel.
    const lean = 19+7*shove;
    const radians = lean*Math.PI/180;
    const reach = 149+12*shove;
    const wrist = (height:number,offset:number): [number,number] => [
      reach*Math.cos(radians)-height*Math.sin(radians)+offset,
      -91-reach*Math.sin(radians)-height*Math.cos(radians),
    ];
    const pose: Pose = {...poses.idle, lean, leftArmInFront:true,
      rightArm:[[35,-208],[83,-214],wrist(87,2.8)],
      leftArm:[[-35,-208],[51,-147],wrist(41,-2.8)],
      leftLeg:[[-20,-91],[-61,-48],[-69-44*slip,0]],
      rightLeg:[[22,-91],[54,-53],[26-35*shove,0]]};
    return <>
      <BeachClose frame={frame}/>
      <Boss x={238} y={869} scale={1.78} frame={frame} face="question" pose="hipHands"
        gaze={[.9,.28]} tilt={-8*slip}/>
      <Chest x={edgeX+105*4.55} y={971} scale={4.55}/>
      <Kid x={edgeX-size*(reach+3)} y={953} scale={size/.78} frame={frame} pose={pose}
        motion={0} face={slip>.5?'shock':'scared'} gaze={[-1,-.22]} tilt={-lean-9*slip}/>
    </>;
  }
  if (frame < go) return <>
    <Beach frame={frame}/>
    <Ship x={1190} y={509} scale={1.03} kind="pirate" frame={frame} time="day" sail={.34}/>
    <g {...edge} fill="none" transform="translate(1512 549)">
      <path d="M-37-116Q-62-75 0-58" stroke={ink.woodShade}/>
      <circle cy="-50" r="8" stroke={ink.blueGreyShade}/>
      <path d="M0-42V-5M-13-34H13M-28-24Q-26-5 0-5Q26-5 28-24M-35-17L-28-24L-19-20M19-20L28-24L35-17"
        stroke={ink.blueGreyShade}/>
    </g>
  </>;
  if (frame < anywhere) return <Sea frame={frame} horizon={478}/>;
  const firstStep: Pose = {...packed,rightLeg:[[22,-91],[53,-80],[83,-55]]};
  return <>
    <Beach frame={frame}/>
    <Ship x={1370} y={481} scale={.54} kind="pirate" frame={frame} time="day" sail={.34}/>
    <RowBoat x={1175} y={679} scale={1.73} frame={frame}/>
    <Kid x={929} y={695} scale={2.24} frame={frame} face="eager" gaze={[1,-.25]}
      pose={firstStep} leftHand={<Bundle/>} tilt={4}
      bodyOffset={[8*ease(frame,anywhere,end),-4*ease(frame,anywhere,end)]}/>
  </>;
};

const TryToLeave: Shot = ({timing,frame,start,end}) => {
  const should = cue(timing,'g07',"shouldn't");
  const go = cue(timing,'g07','go');
  const tuck = ease(frame,start,should);
  const tug = snap(frame,should,8)-.4*ease(frame,go,end);
  const reach: Pose = {...packed,rightArm:[[35,-208],[88,-201],[158-10*tug,-223]],lean:5*tug};
  return <>
    <BeachClose frame={frame}/>
    <g opacity={ease(frame,should,go)}><BeachClose time="evening" frame={frame}/></g>
    <Boss x={1078-21*tug} y={984} scale={1.74} frame={frame} pose={digging} face="smug"
      gaze={[-.7*tug,.73-.36*tug]} tilt={-8*tug} motion={1.2}/>
    <Kid x={736-12*tug} y={975} scale={1.93} frame={frame} face="question" gaze={[1,-.4]}
      pose={blendPose(packed,reach,.92*tuck)} leftHand={<Bundle/>} tilt={-6-5*tug}
      mouth={speechMouth(lineById(timing,'g07'),frame,end)}/>
    <Silver x={1219} y={1013} scale={2.29}/>
    <Chest x={1618} y={971} open={1} scale={1.23}/>
  </>;
};

const Tomorrow: Shot = ({timing,frame,end}) => {
  const word = cue(timing,'g08','tomorrow');
  const line = lineById(timing,'g08');
  const doze = ease(frame,word,word+8);
  const slide = ease(frame,word+3,Math.min(end-1,word+20));
  const lounge: Pose = {...poses.idle, leftArm:[[-35,-208],[-51,-168],[-10,-139]],
    rightArm:[[35,-208],[62,-158],[27,-133]], rightLeg:[[22,-91],[52,-58],[38,-18]],
    leftLeg:[[-20,-91],[-38,-52],[-45,-10]], leftArmInFront:true,tilt:-23};
  return <>
    <BeachClose frame={frame} time="evening"/>
    <Ship x={1350} y={735} kind="pirate" time="evening" frame={frame} scale={.52} sail={.34}/>
    <Kid x={1469} y={882} scale={1.56} frame={frame} fromBehind pose={packed} leftHand={<Bundle/>} motion={1.75}/>
    <Chest x={313} y={981} open={1} scale={1.36}/>
    <Silver x={947} y={1000} scale={3.42}/>
    <g transform={`rotate(${72+5*doze} 830 808)`}>
      <Boss x={830} y={975} scale={1.82} frame={frame} pose={lounge} face="tired" hideShadow
        closedEye={doze>.65 ? 'both' : undefined} gaze={[-.2,.42]}
        bodyOffset={[1.5*swing(frame/4),-4*doze]}
        mouth={speechMouth(line,frame,end)}/>
    </g>
    <Silver x={702} y={1008} scale={1.22}/>
    <g transform={`translate(${974+120*slide} ${776+170*slide*slide}) rotate(${-17+249*slide})`}>
      <Hold item="coin"/>
    </g>
  </>;
};

export const shots: Shots = {
  g01:Arrival, g02:WorthIt, g03:MissHim, g04:Farewell, g05:SafeTrip,
  g06:EscapePlan, g07:TryToLeave, g08:Tomorrow,
};
