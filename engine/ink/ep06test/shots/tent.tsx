import React from 'react';
import {edge, Head, ink, poses, Puppet, Suitcase, walkPose, type Limb, type Pose} from '../../puppet';
import {Camp} from '../camp';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const font = 'Ink Free, Segoe Print, Comic Sans MS, cursive';

const Fire = ({frame}: {frame:number}) => <g {...edge}>
  <ellipse rx="58" ry="10" fill={ink.shadow} stroke="none"/>
  <path fill={ink.wood} d="M-46-15L43-4V6L-48-4ZM-39 7L39-18L44-8L-35 16Z"/>
  <g transform={`translate(0 -11) scale(1 ${1+.13*Math.sin(frame*.94)})`}>
    <path fill={ink.red} d="M-24 0Q-40-17-18-44L-13-26Q4-44-4-69Q19-56 16-29L28-40Q40-13 23 0Z"/>
    <path fill={ink.yellow} stroke="none" d="M-13-3Q-17-15-6-23L-4-13L8-32Q20-11 12-3Z"/>
  </g>
</g>;

const Sky = ({days}: {days:number}) => {
  const phase = days%1;
  const night = phase>.48;
  return <>
    <path fill={night ? ink.nightSky : ink.sky} d="M0 0H1920V339Q950 322 0 345Z"/>
    {[0,.39].map((lag,i) => {
      const t = (phase-lag+1)%1;
      return <g key={i} {...edge} transform={`translate(${-92+2104*t} ${262-187*Math.sin(Math.PI*t)})`}>
        {i ? <path fill={ink.white} d="M18-56A59 59 0 1 0 54 24Q-16 30 18-56Z"/>
          : <circle r="57" fill={ink.yellow}/>}
      </g>;
    })}
  </>;
};

const Sign = ({age}: {age:number}) => {
  const drop = snap(age,0,14);
  const swing = 24*Math.cos(age*.32)*Math.exp(-age/19);
  return <g transform={`translate(820 432) rotate(${swing})`} {...edge}>
    <path fill="none" d={`M-109 ${139*drop}L0 0L109 ${139*drop}`}/>
    <g transform={`translate(0 ${139*drop})`}>
      <path fill={ink.woodShade} d="M-148-44H148V55H-148Z"/>
      <path fill={ink.bronze} d="M-148-44H148V44H-148Z"/>
      <text y="17" textAnchor="middle" fontFamily={font} fontSize="51" fontWeight="900"
        stroke="none" fill={ink.outline}>GO AWAY</text>
    </g>
  </g>;
};

// The left wall masks him as he crosses the threshold.
const Pavilion: React.FC<React.PropsWithChildren<{shut:number; age:number}>> = ({children,shut,age}) => <>
  <ellipse cx="820" cy="904" rx="596" ry="43" fill={ink.shadow}/>
  <g {...edge}>
    <path fill={ink.woodShade} d="M601 402H1039V909H601Z"/>
    <path fill={ink.tentShade} d="M978 414H1280L1370 910H978Z"/>
    <path fill={ink.redShade} d="M1092 414H1190L1252 910H1112Z"/>
  </g>
  {children}
  <g {...edge}>
    <path fill={ink.tent} d="M360 414H662V910H270Z"/>
    <path fill={ink.red} d="M450 414H548L528 910H388Z"/>
    <path fill={ink.tent} d={`M${981-324*shut} 414H991V910H${981-324*shut}Z`}/>
    <path fill={ink.tent} d="M300 421Q665 326 820 193Q975 326 1340 421Z"/>
    <path fill={ink.red} d="M462 421Q738 292 820 193L675 421ZM965 421L820 193Q902 292 1178 421Z"/>
    <path fill={ink.yellow} d="M796 209Q775 182 808 165L820 142L832 165Q865 182 844 209Z"/>
    <path fill={ink.red} d="M300 421H1340V460H300Z"/>
    <path fill={ink.yellow} d="M300 450H1340V467H300Z"/>
  </g>
  {age>=0 && <Sign age={age}/>}
</>;

const Sulk: Shot = ({frame,start,end,timing}) => {
  const tent = cue(timing,'n5','tent');
  const about = cue(timing,'n5','about');
  const days = 3*Math.max(0,frame-about)/(end-1-about);
  const scale = 1.22;
  const phase = 6*Math.min(1,(frame-start)/(tent-start-2));
  const {pose,groundSpeed} = walkPose(phase,100);
  const beat = (phase*2)%1;
  const lift = ease(beat*100,5,57)*(1-ease(beat*100,68,97));
  const stomp = ([hip,knee,foot]:Limb):Limb => foot[1]>=0 ? [hip,knee,foot] :
    [hip,[knee[0]+30*lift,knee[1]-23*lift],[foot[0],foot[1]-26*lift]];
  const impact = 11*(1-ease(beat*100,0,32))-9*lift;
  const shut = snap(frame,tent-3,10)-.04*ease(frame,tent-7,tent-3)+.04*ease(frame,tent-3,tent);
  return <>
    <Camp/>
    <Sky days={days}/>
    <g transform="translate(1570 829)"><Fire frame={frame}/></g>
    <Pavilion shut={shut} age={frame-tent-2}>
      {phase<6 && <Puppet costume="king" frame={frame} seed="king" facing={-1} scale={scale}
        x={2010-scale*groundSpeed*phase} y={912} face="angry" gaze={[1,.4]}
        pose={{...poses.folded,leftLeg:stomp(pose.leftLeg),rightLeg:stomp(pose.rightLeg)}}
        bodyOffset={[4*lift,impact]} tilt={8+impact*.55} cloak={18*lift}/>}
    </Pavilion>
  </>;
};

const Peek: Shot = ({frame,start,end,timing}) => {
  const sorry = cue(timing,'a6','sorry');
  const pop = snap(frame,start,13);
  const look = snap(frame,sorry,9)-snap(frame,end-15,10);
  const lean = snap(frame,sorry+6,12);
  return <>
    <rect width="1920" height="1080" fill={ink.woodShade}/>
    <g {...edge}>
      <path fill={ink.tentShade} d="M1140-10Q1500 490 1290 1090H1930V-10Z"/>
      <path fill={ink.redShade} d="M1490-10Q1710 500 1590 1090H1820Q1910 480 1730-10Z"/>
    </g>
    <g transform={`translate(${318+632*pop+53*lean} ${606-56*pop+12*Math.sin(frame/6)}) scale(4.35) rotate(${18*pop-11*lean})`}>
      <path {...edge} fill={ink.hair} d="M-56-48L-82-88L-40-72L-52-108L-11-79L7-104L14-70Z"/>
      <Head king face="hopeful" frame={frame} seed="king" gaze={[-.92+1.68*look,.32]}
        mouth={speechMouth(lineById(timing,'a6'),frame,end)}/>
    </g>
    <g {...edge}>
      <path fill={ink.tent} d={`M-10-10H899Q${890-531*pop} 534 833 1090H-10Z`}/>
      <path fill={ink.red} d={`M274-10H556Q${570-400*pop} 534 511 1090H215Q${290-385*pop} 534 274-10Z`}/>
    </g>
  </>;
};

const Cards = () => <g transform="rotate(138)">
  {[-25,0,25].map(angle => <g key={angle} transform={`rotate(${angle})`}>
    <rect {...edge} x="-16" y="-51" width="32" height="54" rx="4" fill={ink.white}/>
    <path fill={angle ? ink.red : ink.outline} d="M0-46L7-37L0-28L-7-37Z"/>
  </g>)}
</g>;

const play: Pose = {...poses.sit,rightArm:[[35,-208],[77,-149],[50,-175]]};

const Nope: Shot = ({frame,start,end,timing}) => {
  const word = cue(timing,'s4','nope');
  const shake = -3*ease(frame,start,word)+12*snap(frame,word,8)-18*snap(frame,word+6,8)+9*snap(frame,word+12,9);
  const deal = snap(frame,end-14,11);
  const breath = Math.sin((frame-start)/8);
  return <>
    <Camp portrait/>
    <g transform="translate(-100 130) scale(.68)"><Pavilion shut={1} age={100}/></g>
    {[[1170,770,.91],[1670,820,1.04],[800,1010,1.93],[315,933,1.22]].map(([x,y,scale],i) =>
      <Suitcase key={i} x={x} y={y} scale={scale*91/126} handleLift={0}/>)}
    <Puppet x={1170} y={770} scale={.91} frame={33} seed="nap" pose="sit" tilt={24+3*breath}
      bodyOffset={[0,3*breath]} hideShadow/>
    <text x="1230" y={458-11*breath} fontFamily={font} fontSize="38" fontWeight="900" fill={ink.outline}>Z
      <tspan dy="-37" fontSize="54">Z</tspan></text>
    <Puppet x={1670} y={820} scale={1.04} frame={frame} seed="cook" facing={-1} gaze={[1,1]}
      pose={{...poses.sit,rightArm:[[35,-208],[78,-166],[117,-127+9*breath]]}}
      rightHand={<path {...edge} fill={ink.wood} d="M-6-5H156V5H-6Z"/>}/>
    <g transform="translate(1420 881)">
      <Fire frame={frame}/>
      <path {...edge} fill={ink.blueGreyShade} d="M-94-132H94Q89-56 0-56Q-89-56-94-132Z"/>
      <ellipse {...edge} cy="-132" rx="94" ry="11" fill={ink.bronze}/>
    </g>
    <Puppet x={315} y={933} scale={1.22} frame={frame} seed="player" pose={play} gaze={[1,.6]}
      rightHand={<Cards/>} tilt={4*breath} hideShadow/>
    <Puppet x={800} y={1010} scale={1.93} facing={-1} frame={frame} seed="front" hideShadow
      pose={{...play,rightArm:[[35,-208],[77,-149],[50+6*deal,-175+6*deal]]}}
      rightHand={<Cards/>} gaze={[.38+deal*.35,1]} tilt={shake} bodyOffset={[shake*.65,0]}
      mouth={speechMouth(lineById(timing,'s4'),frame,end)}/>
  </>;
};

export const shots: Shots = {n5:Sulk,a6:Peek,s4:Nope};
