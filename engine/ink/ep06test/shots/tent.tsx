import React from 'react';
import {random} from 'remotion';
import {Crowd, edge, Head, ink, poses, Puppet, Suitcase, walkPose, type Pose} from '../../puppet';
import {Camp} from '../camp';
import {atFrame, cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

type DayShot = React.ComponentProps<Shot> & {day: 1 | 2};
const font = 'Ink Free, Segoe Print, Comic Sans MS, cursive';
const sleeperSeed = 'luggage:2';
const sleeperCycle = 92+Math.floor(random(sleeperSeed+':interval')*83);
const closedEyes = sleeperCycle-Math.floor(random(sleeperSeed+':offset')*sleeperCycle);

const Fire = ({frame}: {frame:number}) => <g {...edge}>
  <ellipse rx="58" ry="10" fill={ink.shadow} stroke="none"/>
  <path fill={ink.wood} d="M-46-15L43-4V6L-48-4ZM-39 7L39-18L44-8L-35 16Z"/>
  <g transform={`translate(0 -11) scale(1 ${1+.13*Math.sin(frame*.94)})`}>
    <path fill={ink.red} d="M-24 0Q-40-17-18-44L-13-26Q4-44-4-69Q19-56 16-29L28-40Q40-13 23 0Z"/>
    <path fill={ink.yellow} stroke="none" d="M-13-3Q-17-15-6-23L-4-13L8-32Q20-11 12-3Z"/>
  </g>
</g>;


const Sky = ({night=0, evening=false}: {night?:number; evening?:boolean}) => <g>
  <path fill={evening ? `color-mix(in srgb, ${ink.sky} 54%, ${ink.redShade})` : ink.sky}
    d="M0 0H1920V341Q1650 349 1440 365Q1130 333 953 370Q743 418 450 379Q206 349 0 397Z"/>
  <g opacity={1-night} transform={`translate(1600 ${146+240*night})`}>
    <circle {...edge} r="48" fill={ink.yellow}/>
  </g>
  <g opacity={night}>
    <path fill={ink.nightSky} d="M0 0H1920V434Q1510 447 1260 461Q870 411 580 460Q270 430 0 478Z"/>
    <path {...edge} fill={ink.white} d="M1507 86A49 49 0 1 0 1537 157Q1483 158 1507 86Z"/>
  </g>
</g>;

const Pavilion: React.FC<React.PropsWithChildren<{open?:number; sign?:boolean}>> =
  ({children,open=0,sign=false}) => <>
    <ellipse cx="820" cy="904" rx="561" ry="32" fill={ink.shadow}/>
    <rect {...edge} x="601" y="420" width="438" height="489" fill={ink.nightShade}/>
    {children}
    <g {...edge}>
      <path fill={ink.tentShade} d="M978 414H1280L1370 910H978Z"/>
      <path fill={ink.redShade} d="M1092 414H1190L1252 910H1112Z"/>
      <path fill={ink.tent} d="M360 414H662V910H270Z"/>
      <path fill={ink.red} d="M450 414H548L528 910H388Z"/>
      <path fill={ink.tent} d={`M${662+316*open} 455H978V910H${662+316*open}Z`}/>
      <path fill={ink.tentShade} stroke="none" d={`M${966+12*open} 467H978V907H${966+12*open}Z`}/>
    <path fill={ink.tent} d="M300 421Q665 326 820 193Q975 326 1340 421Z"/>
    <path fill={ink.red} d="M462 421Q738 292 820 193L675 421ZM965 421L820 193Q902 292 1178 421Z"/>
    <path fill={ink.yellow} d="M796 209Q775 182 808 165L820 142L832 165Q865 182 844 209Z"/>
    <path fill={ink.red} d="M300 421H1340V460H300Z"/>
    <path fill={ink.yellow} d="M300 450H1340V467H300Z"/>

    </g>
    {sign && <g {...edge} transform="translate(820 615)">
      <path fill="none" d="M-91-27L0-100L91-27"/>
      <rect x="-142" y="-33" width="284" height="83" rx="4" fill={ink.woodShade}/>
      <path fill={ink.bronze} d="M-142-33H142V39H-142Z"/>
      <text y="18" textAnchor="middle" fontFamily={font} fontSize="51" fontWeight="900"
        stroke="none" fill={ink.outline}>GO AWAY</text>
    </g>}
  </>;

const Tally = ({count, carve}: {count:number; carve:number}) => <g transform="translate(742 955)">
  <ellipse cx="0" cy="1" rx="48" ry="9" fill={ink.shadow}/>
  <path {...edge} fill={ink.wood} d="M-42 0V-367L-34-377L43-365V0Z"/>
  <path fill={ink.woodShade} d="M29-366L41-363V-3H29Z"/>
  <g fill="none" stroke={ink.woodShade} strokeWidth="7" strokeLinecap="round">
    {Array.from({length:count}, (_,i) => {
      const progress = i === count-1 ? carve : 1;
      return progress > 0 && <path key={i} d={`M${-27+i*19} -322l${7*progress} ${54*progress}`}/>;
    })}
  </g>
</g>;

const Washing = ({frame}: {frame:number}) => <g {...edge}>
  <path fill="none" stroke={ink.wood} d="M838 796V440M1350 774V449"/>
  <path fill="none" d="M838 450Q1100 526 1350 458"/>
  <path fill={ink.tent} d={`M887 464l91 18 -4 ${75+4*Math.sin(frame/9)} -88-13Z`}/>
  <path fill={ink.red} d={`M1037 486l80 1 11 ${59+4*Math.sin(frame/11)} -92 2Z`}/>
  <path fill={ink.green} d="M1201 479l83-9 13 61-90 17Z"/>
</g>;

const Pot = ({frame}: {frame:number}) => <g transform="translate(940 964)">
  <Fire frame={frame}/>
  <g {...edge}>
    <path fill={ink.blueGreyShade} d="M-53-97H53Q48-32 0-32Q-47-32-53-97Z"/>
    <path fill={ink.blueGrey} stroke="none" d="M-47-91H-27Q-27-53 5-37Q-37-37-47-91Z"/>
    <ellipse cy="-97" rx="53" ry="9" fill={ink.bronze}/>
  </g>
</g>;

const Hat = () => <g {...edge} transform="translate(0 -309) rotate(-8)">
  <ellipse cy="1" rx="83" ry="13" fill={ink.yellowShade}/>
  <path fill={ink.yellow} d="M-46-2L-37-46Q5-60 41-41L52-2Q3 11-46-2Z"/>
  <path fill={ink.yellowShade} stroke="none" d="M-43-12Q0-4 49-13L52-2Q3 11-46-2Z"/>
</g>;

const CampWide = ({frame,day,count,carve,night,evening}: {
  frame:number; day:1|2; count:number; carve:number; night?:number; evening?:boolean;
}) => <>
  <Camp frame={frame}/>
  <Sky night={night} evening={evening}/>
  <g transform="translate(-77 327) scale(.59)"><Pavilion sign/></g>
  {day === 2 && <Washing frame={frame}/>}
  <Crowd x={1384} y={812} frame={frame} columns={13} rows={4} scale={.55}
    pose="sit" tilt={2*Math.sin(frame/18)}/>
  <Tally count={count} carve={carve}/>
  {day === 2 && <>
    <g {...edge} transform="translate(408 905)">
      <ellipse rx="44" ry="11" fill={ink.shadow} stroke="none"/>
      <ellipse cy="-6" rx="39" ry="11" fill={ink.whiteShade}/>
      <ellipse cy="-7" rx="24" ry="5" fill={ink.white} stroke="none"/>
    </g>
    <Pot frame={frame}/>
  </>}
  {[[1053,918],[1225,976],[1397,942],[1569,987],[1756,934]].map(([x,y],i) => {
    const sleeping = day === 2 && i === 2;
    const scale = .65;
    return <g key={x}>
      <Suitcase x={x} y={y} scale={scale*91/126} handleLift={0}/>
      <Puppet x={x} y={y} scale={scale} frame={sleeping ? closedEyes : frame} seed={`luggage:${i}`} pose="sit"
        facing={i%2 ? 1 : -1} gaze={sleeping ? [0,1] : [-.5,.4]}
        tilt={(sleeping ? 37 : 0)+2*Math.sin(frame/12+i)} hideShadow/>
      {day === 2 && i === 4 && <g transform={`translate(${x} ${y}) scale(${scale})`}><Hat/></g>}
    </g>;
  })}
  {!!night && <rect width="1920" height="1080" fill={ink.nightSky} opacity={.23*night}/>}
</>;

const Wait = ({day,frame,start,timing}: DayShot) => {
  const word = cue(timing,day === 1 ? 'd1' : 'd2',day === 1 ? 'one' : 'two');
  return <CampWide frame={frame} day={day} count={day} carve={ease(frame,word+1,word+10)}
    night={day === 2 ? 1-ease(frame,start,start+14) : 0}/>;
};

const Peek = ({day,frame,start,end,timing}: DayShot) => {
  const id = day === 1 ? 'a6' : 'a8';
  const question = cue(timing,id,day === 1 ? 'sorry' : 'now');
  const answer = atFrame(lineById(timing,id).end);
  const lift = snap(frame,start+3,13)-.28*snap(frame,answer+6,12);
  const look = snap(frame,question-2,9)-.72*snap(frame,answer+4,12);
  const weary = day === 2;
  const left = 495-43*lift;
  const right = 1425+43*lift;
  return <>
    <rect width="1920" height="1080" fill={ink.nightShade}/>
    <g transform={`translate(${935+38*look} ${(weary ? 662 : 588)-66*lift+5*Math.sin(frame/9)}) scale(4.35) rotate(${-5+9*look})`}>
      {weary ? <path {...edge} fill={ink.hairShade}
        d="M-60 46C-109 53-117 17-94 13C-113 3-121-18-104-33C-125-54-105-74-86-69C-100-97-60-111-49-87C-43-130-9-117-4-96C19-125 45-103 36-83C60-108 87-91 76-67C109-81 117-44 91-36C115-19 99 8 75 9L58 47Z"/>
        : <path {...edge} fill={ink.hair} d="M-65-39Q-94-50-82-70Q-73-80-59-70Q-67-94-50-92Q-30-90-24-66Z"/>}
      {weary && <path fill={ink.hair} d="M-98-34Q-118-57-90-63L-77-57Q-94-95-61-98L-47-78Q-29-126-7-93L-3-83Q30-119 34-89L30-75Q62-105 73-80L66-60Q99-80 100-50L76-31Z"/>}
      <Head king face={weary && frame < question ? 'sad' : 'hopeful'} frame={frame} seed="king"
        gaze={[-.85+1.7*look,.36]} mouth={speechMouth(lineById(timing,id),frame,end)}/>
      {weary && <g transform={`translate(${13+9*(-.85+1.7*look)} 0)`} fill="none"
        stroke={ink.stoneShade} strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke">
        <path d="M-25 12q8 7 16 0M9 12q8 7 16 0"/>
      </g>}
    </g>
    <g {...edge}>
      <path fill={ink.tent} d={`M-10-10H${left}V1090H-10Z`}/>
      <path fill={ink.tentShade} stroke="none" d={`M${left-41} 0H${left}V1080H${left-41}Z`}/>
      <path fill={ink.red} d={`M${left-214} -10h102v1100h-102Z`}/>
      <path fill={ink.tent} d={`M${right} -10H1930V1090H${right}Z`}/>
      <path fill={ink.tentShade} stroke="none" d={`M${right} 0h43v1080h-43Z`}/>
      <path fill={ink.red} d={`M${right+114} -10h102v1100h-102Z`}/>
    </g>
    <g fill={ink.outline}>
      <ellipse cx={left+4} cy={626-17*lift} rx="24" ry="39" transform={`rotate(-10 ${left+4} ${626-17*lift})`}/>
      <ellipse cx={right-4} cy={647-17*lift} rx="24" ry="39" transform={`rotate(10 ${right-4} ${647-17*lift})`}/>
    </g>
  </>;
};

const Cards = () => <g transform="rotate(138)">
  {[-25,0,25].map(angle => <g key={angle} transform={`rotate(${angle})`}>
    <rect {...edge} x="-16" y="-51" width="32" height="54" rx="4" fill={ink.white}/>
    <path fill={angle ? ink.red : ink.outline} d="M0-46L7-37L0-28L-7-37Z"/>
  </g>)}
</g>;


const play: Pose = {...poses.sit,rightArm:[[35,-208],[79,-151],[64,-175]],
  leftArm:[[-35,-208],[-65,-151],[-28,-146]],leftArmInFront:true};
const Card = () => <g transform="rotate(24)">
  <rect {...edge} x="-12" y="-20" width="24" height="36" rx="3" fill={ink.white}/>
  <path fill={ink.red} d="M0-12L5-4L0 4L-5-4Z"/>
</g>;

const Nope = ({day,frame,start,end,timing}: DayShot) => {
  const id = day === 1 ? 's4' : 's5';
  const word = cue(timing,id,'nope');
  const spokenEnd = atFrame(lineById(timing,id).end);
  const turn = day === 1 ? snap(frame,Math.max(start,word-9),10)-snap(frame,spokenEnd+1,12) : 0;
  const deal = day === 2 ? snap(frame,word,9)-.83*snap(frame,word+11,13)
    -.12*ease(frame,start,word)*(1-ease(frame,word,word+3)) : 0;
  const released = day === 2 && frame >= word+8;
  const fall = ease(frame,word+8,word+16);
  const release = snap(word+8,word,9);
  const releaseX = 567+2.13*(-28+64*release);
  const releaseY = 991+2.13*(-146+45*release);
  const releaseAngle = Math.atan2(5+13*release,37+46*release)*180/Math.PI;
  const night = day === 1 ? ease(frame,end-10,end-1) : 0;
  return <>
    <Camp frame={frame}/>
    <Sky night={night}/>
    <g transform="translate(-37 459) scale(.37)"><Pavilion sign/></g>
    {[[1065,748],[1220,783],[1385,752],[1540,802],[1720,767]].map(([x,y],i) =>
      <Puppet key={x} x={x} y={y} scale={.68} frame={frame} seed={`card-circle:${i}`} pose="sit"
        facing={i%2 ? -1 : 1} gaze={[.4,1]} tilt={3*Math.sin(frame/12+i)}/>)}
    <ellipse cx="606" cy="1000" rx="220" ry="25" fill={ink.shadow}/>
    <Suitcase x={567} y={977} scale={1.39} handleLift={0}/>
    <Puppet x={567} y={991} scale={2.13} frame={frame} seed="front" hideShadow
      pose={{...play,leftArm:[[-35,-208],[-65+18*deal,-151+32*deal],[-28+64*deal,-146+45*deal]]}}
      rightHand={<Cards/>} leftHand={day === 2 && !released ? <Card/> : undefined}
      face={turn > .4 ? 'smug' : 'tired'} gaze={[.65-1.55*turn,1-turn]}
      tilt={2*Math.sin(frame/9)-13*turn}
      mouth={speechMouth(lineById(timing,id),frame,end)}/>
    <g transform="translate(844 957) scale(1.72 .58)"><Card/></g>
    {released && <g transform={`translate(${releaseX+(880-releaseX)*fall} ${releaseY+(948-releaseY)*fall})
      rotate(${releaseAngle+40*fall}) scale(${2.13-.42*fall} ${2.13-1.55*fall})`}><Card/></g>}
    <rect width="1920" height="1080" fill={ink.nightSky} opacity={.23*night}/>
  </>;
};

const ThirdDay: Shot = ({frame,end,timing}) => {
  const three = cue(timing,'d3','three');
  const tent = cue(timing,'d3','tent');
  const opens = cue(timing,'d3','opens');
  const silence = atFrame(lineById(timing,'d3').end);
  const opening = ease(frame,opens,opens+14);
  const twitch = .025*ease(frame,tent+2,tent+5)*(1-ease(frame,tent+5,tent+10));
  const stepStart = Math.max(silence,opens+19);
  const progress = ease(frame,stepStart,Math.min(end-2,stepStart+22));
  const {pose,bodyOffset} = walkPose(progress*2,23);
  const blink = frame >= opens+16 && frame < opens+19;
  if (frame < tent) return <CampWide frame={frame} day={2} count={3}
    carve={ease(frame,three+1,three+10)} evening/>;
  return <>
    <Camp/>
    <Sky evening/>
    <g transform="translate(-229 -367) scale(1.45)">
      <Pavilion open={Math.min(.985,opening+twitch)}>
        {frame < stepStart+4 && opening > .16 && <g fill={ink.white} transform="translate(782 570)"
          opacity={1-ease(frame,stepStart,stepStart+4)}>
          <ellipse cx="-15" rx="8" ry={blink ? 1 : 11}/><ellipse cx="15" rx="8" ry={blink ? 1 : 11}/>
        </g>}
      </Pavilion>
      {frame >= stepStart && <g opacity={ease(frame,stepStart,stepStart+6)}>
        <Puppet costume="king" seed="king" frame={frame}
          x={782+57*progress} y={805+123*progress} scale={.82+.16*progress}
          pose={progress < 1 ? pose : 'idle'} bodyOffset={progress < 1 ? bodyOffset : [0,0]}
          hideShadow={progress < .77} motion={progress === 1 ? .8 : 0} face="proud" gaze={[0,.12]}/>
      </g>}
    </g>
  </>;
};

export const shots: Shots = {
  d1: props => <Wait {...props} day={1}/>,
  a6: props => <Peek {...props} day={1}/>,
  s4: props => <Nope {...props} day={1}/>,
  d2: props => <Wait {...props} day={2}/>,
  a8: props => <Peek {...props} day={2}/>,
  s5: props => <Nope {...props} day={2}/>,
  d3: ThirdDay,
};
