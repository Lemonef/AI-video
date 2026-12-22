import React from 'react';
import {edge, ink, poses, walkPose, blendPose, type Pose} from '../../puppet';
import {Boss, Caesar, Governor, Kid, Marine, Pirate, Roman, RopeWrap, boundPose} from '../cast';
import {Beach, BossChair, Chest, RowBoat, Ship} from '../island';
import {Desk, Office, OldPage, Prison} from '../rome';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const camera = (x:number,y:number,z:number) => `translate(960 540) scale(${z}) translate(${-x} ${-y})`;
const beat = (f:number,t:number) => 1.1*snap(f,t,10)-.1*ease(f,t-5,t);
const spear = <g transform="rotate(-6)">
  <path {...edge} fill={ink.wood} d="M-3 118V-232H3V118Z"/>
  <path {...edge} fill={ink.silver} d="M-11-229L0-271L11-229Z"/>
</g>;
const guard:Pose = {...poses.idle,rightArm:[[35,-208],[54,-163],[92,-163]]};

const Capture:Shot = props => {
  const {frame:f,timing,start} = props;
  const almost=cue(timing,'j01','almost'), money=cue(timing,'j01','money');
  const proper=cue(timing,'j01','properly');
  if(f>=proper) return <Hearing {...props} id="j01"/>;
  const progress=(f-start)/(proper-start);
  const escape=ease(f,almost,money);
  const haul=ease(f,money,proper+10);
  const first=95+285*progress;
  return <>
    <Beach frame={f} time="day"/>
    <Ship kind="war" time="day" frame={f} x={1490} y={525} scale={.61}/>
    {f>=almost && f<money && <g opacity={1-ease(f,money-9,money)}><RowBoat frame={f} x={970-445*escape} y={485-48*escape} scale={.36-.13*escape}>
      <path {...edge} fill={ink.white} d="M-40-45L-30-118Q15-134 23-45Z"/>
      <circle {...edge} fill={ink.white} cy="-132" r="31"/>
      <path {...edge} strokeWidth="12" d="M-50-101L90 8" transform={`rotate(${22*Math.sin(f/4)} 0 -60)`}/>
    </RowBoat></g>}
    <rect width="1920" height="1080" fill={ink.blueGrey} opacity={.25}/>
    {Array.from({length:10},(_,i)=>{
      const x=first+i*153, kid=i===5;
      const scale=kid?.64:.82;
      const step=walkPose(285*progress/(96*scale)+i*.31,48);
      if(i===0||i===9) return <Marine key={i} frame={f} x={x} y={866} scale={.82}
        variant={i?1:0} face="cold" gaze={[1,0]} lean={7} bodyOffset={step.bodyOffset}
        pose={i?{...step.pose,rightArm:guard.rightArm}:{...step.pose,leftArm:[[-35,-208],[-54,-163],[-85,-163]]}}
        leftHand={i?undefined:<g transform="rotate(180)">{spear}</g>} rightHand={i?spear:undefined}/>;
      const p={frame:f,x,y:866,scale:.82,pose:{...boundPose,leftLeg:step.pose.leftLeg,rightLeg:step.pose.rightLeg},
        lean:14,tilt:3,bodyOffset:step.bodyOffset,overlay:<RopeWrap frame={f}/>,
        gaze:[1,.65] as const,face:'sad' as const};
      const height=(n:number)=>866-(n===5?102:131);
      return <g key={i}>
        <path {...edge} fill="none" d={`M${x-153} ${height(i-1)}q76 27 153 ${height(i)-height(i-1)}`}/>
        {kid?<Kid {...p} face="scared"/>:i===6?<Boss {...p}/>:<Pirate {...p} variant={i<5?i-1:i-3}/>}
      </g>;
    })}
    {f>=money && [0,1,2].map(i=><g key={i} transform={`translate(${2050+i*330-1650*haul} 1020)`}>
      <path {...edge} fill={ink.wood} d="M-146-32H146L124-16H-121Z"/>
      {[-88,88].map(x=><circle key={x} {...edge} cx={x} cy="-17" r="18" fill={ink.woodShade}/>)}
      <Chest x={0} y={-30} open={1}/>
    </g>)}
  </>;
};

const Hearing:ShotWithId = ({frame:f,timing,end,id})=>{
  const terrible=cue(timing,'j02','terrible'), how=cue(timing,'j02','how');
  const silver=cue(timing,'j02','silver'), asks=cue(timing,'j01','asks');
  const looking=cue(timing,'j05','looking'), needs=cue(timing,'j05','needs');
  const think=cue(timing,'j05','think'), stops=cue(timing,'j05','stops');
  const disgust=beat(f,terrible)*(1-ease(f,how,how+6));
  const eyes=beat(f,how), bend=12*beat(f,silver)+9*ease(f,looking-15,looking+16)+10*beat(f,needs);
  const wave=beat(f,think), tuck=ease(f,think,think+10);
  const turn=beat(f,stops+4), exit=ease(f,stops+6,end-2);
  const walk=walkPose(exit*3,80);
  const talk=f>=asks && f<stops && id!=='j02';
  const appeal:Pose={...poses.idle,rightArm:[[35,-208],[65,-166],[109,-192]]};
  const dismiss:Pose={...poses.idle,rightArm:[[35,-208],[80,-227],[117,-269]],openRightHand:true};
  const grab:Pose={...poses.idle,rightArm:[[35,-208],[76,-176],[115,-199]]};
  const view=id==='j01'?(f<asks?camera(960,580,1.37):camera(866,524,2.15)):
    id==='j02'?camera(1030,467,3.23):f<needs?camera(882,536,1.92):
      f<stops?camera(1050,500,2.94):camera(840,510,2.29);
  return <g transform={view}>
    <Office/>
    <Desk x={960} y={800}/>
    <Chest x={882} y={635} scale={.76} open={1}/>
    <defs><clipPath id="deskTop"><rect width="1920" height="630"/></clipPath></defs>
    <g clipPath="url(#deskTop)">
    <Governor x={1150} y={782} frame={f} scale={1.23} facing={-1}
      face={disgust>.4?'angry':eyes>.5?'eager':'question'} lean={bend-7*disgust}
      tilt={8*eyes-9*disgust+2*Math.sin(f/9)} gaze={[1-.6*eyes,.94*eyes]}
      mouth={id==='j02'?speechMouth(lineById(timing,id),f,end):'closed'}
      pose={blendPose(grab,dismiss,wave*(1-ease(f,think+10,think+24)))}
      rightHand={f>=needs && tuck<1?<circle {...edge} fill={ink.silver} r={11} cx={10-79*tuck} cy={-8+8*tuck}/>:undefined}/>
    </g>
    {(f<needs || f>=stops) && <Caesar frame={f} x={625-590*exit} y={853} scale={1.35} motion={1}
      facing={turn>.5?-1:1} fromBehind={turn>.23 && turn<.95}
      gaze={[1,0]} face={f>=stops?'cold':'calm'} tilt={talk?3*Math.sin(f/6):-3*turn}
      mouth={talk && Math.sin(f*1.1)>.05?'small':'closed'}
      pose={turn>.5?walk.pose:blendPose(poses.idle,appeal,talk?.8+.19*Math.sin(f/6):0)}
      bodyOffset={walk.bodyOffset}/>}
  </g>;
};
type ShotWithId=React.FC<React.ComponentProps<Shot>&{id:string}>;

const Scarf:React.FC<{x:number;y:number;s:number}>=({x,y,s})=>
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path {...edge} fill={ink.blueShade} d="M36 0L85 16L64-3L86-13L35-14Z"/>
    <path {...edge} fill={ink.blue} d="M-53 2Q-41-51 22-33L52-4Q-4 11-53 2Z"/>
    <path fill={ink.blueShade} d="M-43 0Q-1-3 24-27L46-6Q0 6-43 0"/>
  </g>;

const PrisonVisit:Shot=({frame:f,timing,start})=>{
  const promise=cue(timing,'j06','promise'), every=cue(timing,'j06','every');
  const one=cue(timing,'j06','one'), dark=cue(timing,'j06','them');
  const p=ease(f,start,promise), step=walkPose(p*2.6,49);
  const nod=beat(f,every)*(1-ease(f,every+5,one+1));
  const close=f>=promise && f<one;
  return <>
    <g transform={close?camera(734,531,3.45):f>=one?camera(847,516,1.93):camera(960,540,1+.1*p)}>
      <Prison/>
      {[[851,400],[922,383],[996,399],[1068,405],[851,519],[922,576],[996,501],[1068,536]].map(([x,y],i)=>
        <g key={i} transform={`translate(${x} ${y})`}>
          {i===5 && <Scarf x={-4} y={-14} s={.35}/>}
          {[-10,10].map(dx=><g key={dx}>
            <ellipse cx={dx} rx="8" ry={Math.sin(f/7+i*5)>.98?1:9} fill={ink.white}/>
            <circle cx={dx-3} r="4" fill={ink.outline}/>
          </g>)}
        </g>)}
      {close?<Caesar x={731} y={815} frame={f} gaze={[.8-1.8*beat(f,every),.24]} face="cold"
        tilt={-12*nod} bodyOffset={[0,9*nod]}/>:
        <Caesar frame={f} x={480+240*p} y={1010-198*p} scale={1.07-.27*p} fromBehind
          pose={blendPose(step.pose,poses.idle,ease(f,promise-10,promise))} bodyOffset={step.bodyOffset}/>}
      {f>=one && <g opacity=".86">
        <Marine frame={f} x={430+930*(f-one)/(dark-one)} y={914} scale={1.44} silhouette={ink.outline}
          pose={{...walkPose((f-one)/9,85).pose,rightArm:guard.rightArm}} rightHand={spear}/>
      </g>}
    </g>
    <rect width="1920" height="1080" fill={ink.outline} opacity={ease(f,dark,dark+3)}/>
  </>;
};

const Account:Shot=({frame:f,timing,start})=>{
  const says=cue(timing,'j07','says'), suffer=cue(timing,'j07','suffer');
  const pause=cue(timing,'j07','calls'), kind=cue(timing,'j07','kind');
  if(f<says) return <g transform={camera(960,580,1.08)}>
    <Beach frame={f} time="day"/>
    <path {...edge} stroke={ink.white} fill="none" d={`M875 ${568+18*Math.sin((f-start)/10)}q90 18 231-4`}/>
    <BossChair x={720} y={821} scale={1.48}/>
    <ellipse cx="1220" cy="842" rx="142" ry="27" fill={ink.stoneShade}/>
    <path {...edge} fill={ink.blackHairShade} d="M1124 841l21-21 130 22-12 14ZM1174 856l118-38 14 18-91 27Z"/>
    <ellipse cx="952" cy="942" rx="110" ry="14" fill={ink.shadow}/>
    <Scarf x={925} y={939} s={1.7}/>
  </g>;
  const draw=ease(f,says,suffer+4), nod=beat(f,suffer)*(1-ease(f,suffer+6,suffer+16));
  const search=beat(f,pause)*(1-ease(f,kind,kind+4)), write=ease(f,kind,kind+10);
  const look=beat(f,kind+8);
  // The quill lives in wrist space. Undo the forearm angle before aiming the nib.
  const scratch=Math.sin(f*1.55)*(f<pause || (f>=kind && write<1)?1:0);
  const lettering=f>=kind && write<1;
  const wx=104+6*scratch-22*write+(lettering?21*(1-write):0);
  const wy=-242+31*draw+7*write-12*search+(lettering?6*scratch:0);
  const ex=76, ey=-181;
  const angle=Math.atan2(wy-ey,wx-ex)*180/Math.PI;
  const pose:Pose={...poses.idle,rightArm:[[35,-208],[ex,ey],[wx,wy]]};
  return <OldPage>
    <defs>
      <clipPath id="engrave"><rect x="520" y="235" width="560" height={440*draw}/></clipPath>
      <clipPath id="letter"><rect x="645" y="654" width={390*write} height="180"/></clipPath>
    </defs>
    <g clipPath="url(#engrave)">
      <path {...edge} fill={ink.silver} d="M661 351L966 449L1010 488L948 485L648 391Z"/>
      <path fill={ink.silverShade} d="M661 371L1000 484L948 482L652 389Z"/>
      <path {...edge} fill={ink.bronze} d="M561 329L643 354L662 304L684 311L642 440L619 433L636 382L552 356Z"/>
      <Scarf x={777} y={608} s={2.95}/>
    </g>
    <text clipPath="url(#letter)" x="664" y="780" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive"
      fontSize="125" fontWeight="900" fill={ink.outline}>KIND</text>
    <Roman variant={1} frame={f} facing={-1} x={1450} y={1325} scale={3}
      pose={pose} lean={0} face={look>.85?'sad':search>.4?'question':'smug'}
      tilt={9+12*nod-20*search-9*look} bodyOffset={[0,10*nod]}
      gaze={[1-look,.54-search*1.5-.54*look]}
      rightHand={<g transform={`rotate(${-angle-9*search-22*(1-draw)-12*look})`}>
        <path {...edge} fill={ink.white} d="M-9-5Q-38-2-62-21L-47-22Q-78-32-91-71Q-34-65-9-5Z"/>
        <path {...edge} fill={ink.wood} d="M-28-18L82 36L-26-10Z"/>
      </g>}/>
  </OldPage>;
};

export const shots:Shots={
  j01:Capture,
  j02:p=><Hearing {...p} id="j02"/>,
  j05:p=><Hearing {...p} id="j05"/>,
  j06:PrisonVisit,
  j07:Account,
};
