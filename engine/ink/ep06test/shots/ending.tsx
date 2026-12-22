import React from 'react';
import {random} from 'remotion';
import {Crate, Crowd, Helmet, Puppet, Shadow, blendPose, edge, ink, poses, walkPose, type Pose} from '../../puppet';
import {Camp} from '../camp';
import {atFrame, cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const gesture = (from: Pose, to: Pose, f: number, hit: number, length=10) =>
  blendPose(blendPose(from,poses.windup,.35*ease(f,hit-5,hit)),to,snap(f,hit,length));

const skyward: Pose = {...poses.proud, tilt:-10, rightArm:[[35,-208],[87,-246],[106,-334]]};
const clasp: Pose = {...poses.idle, leftArmInFront:true,
  leftArm:[[-35,-208],[-60,-162],[-4,-218]], rightArm:[[35,-208],[60,-162],[7,-218]]};

const Address: Shot = ({timing,frame:f,end}) => {
  const first = cue(timing,'a9','gods');
  const close = cue(timing,'a9','gods',1);
  const say = cue(timing,'a9','say');
  if (f >= say) {
    const bite = f >= (say+end)/2;
    const inhale = snap(f,bite ? Math.floor((say+end)/2) : say,9);
    const x = bite ? 1110 : 795;
    const y = 1740-30*inhale;
    return <>
      <Camp portrait/>
      {!bite && [-1,1].map(side => <circle key={side} {...edge} fill={ink.white}
        cx={x+12+side*184} cy={y-1072} r={55+48*inhale}/>)}
      <Puppet x={x} y={y} scale={4} frame={f} seed={bite?'bite':'puff'}
        extras={bite?['bandage']:[]} face={bite?'sad':'shock'} mouth={bite?'narrow':'small'}
        gaze={[bite?.85:-.85,-.55]} pose={bite ? {...poses.idle,
          rightArm:[[35,-208],[98,-193],[74-16*inhale,-256]]} : 'idle'}
        rightHand={bite && <circle r="11" fill={ink.outline}/>}/>
    </>;
  }
  const near = f >= close;
  const lift = snap(f,first,11);
  return <>
    <Camp portrait={near} frame={f}/>
    {!near && <>
      <Crate x={405} y={925}/>
      <Crowd x={1310} y={885} frame={f} gaze={[-1,-.7]}/>
      {[810,1020,1230,1440,1650,1820].map((x,i)=>
        <Puppet key={x} x={x} y={1020} scale={.84} frame={f} seed={'watch'+i}
          pose="folded" gaze={[-1,-.8]} extras={i%2?['bandage']:[]}/>)}
    </>}
    <Puppet costume="king" seed="king" x={near?815:405} y={near?1245:838}
      scale={near?2.74:1.61} frame={f} pose={gesture(poses.proud,skyward,f,first,11)}
      face="angry" gaze={[.7,near?.55:.3-lift]} point={f>=first+3}
      cloak={7*Math.sin(f/9)} mouth={speechMouth(lineById(timing,'a9'),f,end)}/>
  </>;
};

const Decision: Shot = ({timing,frame:f,end}) => {
  const please = lineById(timing,'s6');
  const turn = atFrame(please.end);
  if (f < turn) {
    const rise = snap(f,cue(timing,'s6','please'),10);
    return <>
      <Camp portrait/>
      <style>{'.plea [data-part="head"] ellipse[rx="5"] {rx:8px;ry:10px}'}</style>
      <g className="plea">
        <Puppet x={1020} y={1610} scale={3.78} frame={0} seed="young" face="hopeful"
          pose={clasp} gaze={[-.65,-.82]} tilt={-5*rise} bodyOffset={[0,-6*rise]}
          mouth={speechMouth(please,f,end)}/>
      </g>
    </>;
  }
  const home = cue(timing,'a10','home');
  const scan = ease(f,turn,turn+14);
  const soften = ease(f,turn+13,turn+30);
  const grin = snap(f,home,8);
  return <>
    <Camp portrait/>
    <Puppet costume="king" seed="king" x={880} y={1545} scale={3.65} frame={f}
      pose="idle" gaze={[.94-1.5*scan+1.1*soften,.55-.36*grin]}
      face={f>=home?'joy':soften>.65?'hopeful':soften>.15?'sad':'angry'}
      tilt={-5+12*soften-12*grin} bodyOffset={[0,5*soften+4*ease(f,home-4,home)-12*grin]}
      mouth={speechMouth(lineById(timing,'a10'),f,end)}/>
  </>;
};

// A portable case without a ground shadow, with the origin on its handle.
const Bag = () => <g>
  <path {...edge} fill="none" d="M-19 32V0H19V32"/>
  <rect {...edge} x="-49" y="25" width="98" height="92" rx="15" fill={ink.yellow}/>
  <path fill={ink.yellowShade} d="M-46 40V101Q-46 114-31 114H34Q44 114 46 103H-25Q-36 103-36 94V29Q-46 31-46 40Z"/>
  <path {...edge} fill="none" d="M-18 46V92M14 46V92"/>
</g>;

const carried: Pose = {...poses.shrug, tilt:11,
  leftLeg:[[-20,-91],[-64,-64],[-113,-64]], rightLeg:[[22,-91],[67,-53],[113,-58]]};
const Parade: React.FC<{t:number; duration:number}> = ({t,duration}) => {
  const x = 742+436*t/duration;
  const step = walkPose(t/18,436*9/duration/1.23);
  const bob = step.bodyOffset[1];
  const wave = Math.sin(t/3);
  return <>
    {[-1,1].map(side=><Puppet key={side} x={x+side*117} y={1030} scale={1.23}
      frame={t} seed={'lift'+side} face="joy" bodyOffset={[0,bob]}
      pose={{...step.pose,leftArm:[[-35,-208],[-87,-279],[-79,-365]],
        rightArm:[[35,-208],[87,-279],[79,-365]]}}/>)}
    <Puppet x={x} y={668+1.23*bob} scale={1.36} hideShadow frame={t} seed="coenus"
      costume="elder" face="joy" tilt={6*wave} cloak={8*wave}
      pose={{...carried,rightArm:[[35,-208],[101,-254],[104+31*wave,-331]]}}/>
  </>;
};

const Festival: Shot = ({frame:f,timing}) => {
  const cut = atFrame(lineById(timing,'a10').end);
  const t = f-cut-10;
  const own = cue(timing,'n8','own');
  const stop = cue(timing,'n8','standing');
  const restart = atFrame(lineById(timing,'n8').end);
  const parade = f>=own && f<stop;
  if (f>=stop && f<restart) {
    const cycle = 92+Math.floor(random('front:interval')*83);
    const blink = cycle-Math.floor(random('front:offset')*cycle);
    return <>
      <Camp/>
      <Crowd x={1180} y={858} frame={0}/>
      <Puppet x={680} y={937} scale={1.17} frame={blink+(f-stop>=10 && f-stop<13?f-stop-10:8)} seed="front" pose="folded"/>
      <Puppet costume="king" x={370} y={927} scale={1.22} frame={0} seed="king" pose="proud" face="proud"/>
    </>;
  }
  const age = f>=restart?f-restart:t;
  const active = age>=0;
  const clock = active?age:0;
  return <>
    <Camp frame={clock}/>
    {[235,1650,...(parade?[]:[940])].map((x,i)=>
      <Crowd key={x} x={x} y={770} scale={.56} columns={i===2?12:7} rows={5}
        seed={'party'+i} frame={clock} face={active?'joy':'shock'}
        pose={active?'cheer':'idle'} bounce={active?1:0}/>)}
    {parade && <Parade t={f-own} duration={stop-own}/>}
    {[115,246,469,1451,1674,1805,...(parade?[]:[720,960,1200])].map((x,i)=>{
      const hug = i===0 || i===1 || i===4 || i===5;
      const side = i===1 || i===5 || i===3 ? -1:1;
      const phase = clock%(hug?25:22+i);
      const jump = (hug?68:93)*Math.sin(Math.PI*phase/(hug?25:22+i));
      const high = snap(clock,0,9);
      const pose = blendPose(poses.idle,hug?{...poses.cheer,
        rightArm:[[35,-208],[88,-188],[151,-198]]}:poses.cheer,high);
      const toss = !hug && i!==7;
      const bag = i===3 || i===6;
      const angle = Math.atan2(pose.rightArm[2][1]-pose.rightArm[1][1],
        pose.rightArm[2][0]-pose.rightArm[1][0])*180/Math.PI;
      const item = bag?<Bag/>:<Helmet/>;
      const flight = (clock+34)%42;
      const airborne = clock>=8;
      const u = flight/42;
      return <g key={x} transform={`translate(${x} 1010) scale(${side} 1)`}>
        <Shadow rx={70} ry={11}/>
        <Puppet x={0} y={-jump} seed={'joy'+i} frame={clock} hideShadow pose={pose}
          face={active?'joy':'shock'} tears={active && (i===1 || i===4)?1:0}
          tilt={hug?16*high:6*Math.sin(clock/5)} extras={hug && side===1?['scarf']:[]}
          rightHand={toss && !airborne && <g transform={`rotate(${-angle}) scale(.72)`}>{item}</g>}/>
        {toss && airborne && <g transform={`translate(107 ${-285-jump-405*4*u*(1-u)}) rotate(${360*u}) scale(.72)`}>{item}</g>}
      </g>;
    })}
  </>;
};

const Home: Shot = props => props.frame<atFrame(lineById(props.timing,'a10').end)
  ? <Decision {...props}/> : <Festival {...props}/>;

const Directions: Shot = ({timing,frame:f,end}) => {
  const through = cue(timing,'a11','through');
  const asking = f<atFrame(lineById(timing,'a11').start);
  const lean = snap(f,cue(timing,'s7','which'),12);
  const turn = snap(f,cue(timing,'s7','home'),9);
  return <>
    <Camp frame={f}/>
    {[222,951,1710].map(x=><Crowd key={x} x={x} y={776} columns={5} rows={2}
      frame={f} scale={.48} face="joy" pose="cheer" bounce={.55}/>)}
    <Puppet costume="king" seed="king" x={640} y={1010} scale={2.36} frame={f}
      pose={gesture(poses.proud,poses.point,f,through)} point={f>=through+2}
      face={turn>.6?'joy':'hopeful'} gaze={[1,.35]} tilt={6*turn}
      mouth={speechMouth(lineById(timing,'a11'),f,end)}/>
    <Puppet seed="front" x={1320} y={1010} scale={2.08} frame={f}
      pose={{...poses.idle,rightArm:[[35,-208],[90,-168],[111,-122]]}}
      face={asking?'eager':'joy'} gaze={[-1,-.5]} tilt={-12*lean} bodyOffset={[-24*lean,4*lean]}
      rightHand={<g transform="rotate(-65.46)"><Bag/></g>}
      mouth={speechMouth(lineById(timing,'s7'),f,end)}/>
  </>;
};

const Desert: Shot = props => {
  const {timing,frame:f,end} = props;
  if (f>=end-8) return <rect width="1920" height="1080" fill="black"/>;
  if (f<cue(timing,'a11','the')) return <Directions {...props}/>;
  const hit = cue(timing,'a11','desert');
  const down = snap(f,hit,13)-.06*ease(f,hit-4,hit)*(1-ease(f,hit,hit+4));
  const drop = atFrame(lineById(timing,'a11').end)+12;
  const fall = ease(f,drop,drop+9)-.045*Math.sin(Math.PI*ease(f,drop+9,drop+14));
  return <>
    <rect width="1920" height="1080" fill={ink.sky}/>
    <circle cx="1280" cy="228" r="139" fill={ink.white}/>
    <path {...edge} fill={ink.ground} d="M-10 491Q190 412 546 483Q800 528 1120 467Q1470 420 1930 494V1090H-10Z"/>
    <path fill={ink.groundShade} d="M0 492Q221 458 629 558Q315 511 0 566ZM1920 506Q1570 469 1070 612Q1500 552 1920 576Z"/>
    <g transform="translate(963 699)">
      <Shadow rx={96} ry={12}/>
      <path {...edge} fill={ink.whiteShade} d="M-40-51Q-104-42-119-107Q-74-66-31-83H31Q74-66 119-107Q104-42 40-51Z"/>
      <path {...edge} fill={ink.white} d="M-52-68Q0-123 52-68L44-39L21-30L13 0H-13L-21-30L-44-39Z"/>
      <path fill={ink.outline} d="M-39-62Q-14-62-19-40Q-40-41-39-62ZM39-62Q14-62 19-40Q40-41 39-62ZM-6-8L0-24L6-8Z"/>
    </g>
    {[114,409,705,1130,1425,1720].map((x,i)=>{
      const tip = i===2?fall:0;
      return <g key={x} transform={`translate(${x} 1022)`}>
        <Puppet x={0} y={0} seed={'back'+i} frame={0} pose={blendPose(poses.cheer,poses.idle,down)}/>
        <g transform="translate(3 -286)">
          <circle {...edge} r="57" fill={ink.white}/>
          <path fill={ink.whiteShade} d="M-55-11Q-36 59 29 47A54 54 0 0 1-55-11Z"/>
          {i%2===0 && <Helmet/>}
        </g>
        <Shadow x={113+58*tip} rx={56+11*tip} ry={9}/>
        <g transform={`translate(162 0) rotate(${90*tip}) translate(-49 -117)`}><Bag/></g>
      </g>;
    })}
  </>;
};

export const shots: Shots = {a9:Address,s6:Decision,a10:Home,n8:Festival,s7:Directions,a11:Desert};
