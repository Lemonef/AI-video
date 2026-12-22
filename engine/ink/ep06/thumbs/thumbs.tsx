import React from 'react';
import {useCurrentFrame} from 'remotion';
import {edge, ink, poses, type Pose} from '../../puppet';
import {Boss, Caesar, Kid, RopeWrap, boundPose, type ActorProps} from '../cast';
import {BossChair} from '../island-props';

// Place by head centre, compensating for the puppet's hip pivot.
const at = (x: number, y: number, scale: number, lean = 0): ActorProps => {
  const a = lean * Math.PI / 180;
  return {x: x-scale*(3*Math.cos(a)+195*Math.sin(a)),
    y: y+scale*(91+195*Math.cos(a)-3*Math.sin(a)),
    scale, lean, frame: 12, hideShadow: true, detail: 'full', pose: {...poses.idle, tilt: 0}};
};
// Kid's costume applies its own scale after placement.
const kidAt = (x: number, y: number, scale: number) => ({...at(x,y,scale),scale:scale/.78});
const straight = [.55,0] as const;
const tied = (width: number) => <g transform={`translate(0 -15) scale(${width} 1)`}>
  <RopeWrap frame={0}/>
</g>;
const path = (fill: string, d: string) => <path {...edge} fill={fill} d={d}/>;
const field = (fill: string, shade: string) => <>
  <rect width="960" height="540" fill={fill}/>
  <path d="M0 460Q480 460 960 160V540H0Z" fill={shade}/>
</>;
const label = (x: number, y: number, first: string, last: string, size=82) =>
  <text x={x} y={y} fontSize={size} textAnchor="middle" stroke={ink.outline}
    strokeLinejoin="round" strokeWidth={13} paintOrder="stroke" fill={ink.white}>
    {first}<tspan fill={ink.yellow}>{last}</tspan>
  </text>;
const sweat = (x: number, y: number, angle: number, scale=1) =>
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    {path(ink.sky,'M0-31Q-29 4-14 16Q0 29 14 16Q29 4 0-31Z')}
    <path fill={ink.sea} d="M-5-14Q-26 15 1 17Q-12 10-5-14"/>
  </g>;

const lounge: Pose = {...poses.idle, tilt: 5, leftArmInFront:true,
  leftArm:[[-35,-208],[-58,-195],[-69,-188]], rightArm:[[35,-208],[74,-191],[108,-198]]};
const Hostage = () => <>
  {field(ink.sea,ink.seaShade)}
  <BossChair x={715} y={702} scale={1.88}/>
  <Caesar {...at(705,216,2.45,6)} pose={lounge} gaze={[-.95,.35]} face="smug"/>
  <Kid {...kidAt(300,278,1.45)} face="scared" gaze={[1,-.4]}
    pose={{...poses.idle,tilt:-8,rightArm:[[35,-208],[78,-172],[98,-195]]}}/>
  <g transform="translate(435 409) rotate(9)">
    {path(ink.wood,'M-6 0V-140H6V0Z')}
    {path(ink.green,'M0-78Q-84-114-54-196L-27-172L-47-216Q-31-251 5-267Q55-225 56-186L30-156L61-171Q68-116 0-78Z')}
    <path fill={ink.greenShade} d="M0-83Q-75-122-53-187L-15-151L-43-215Q-27-244 3-261Z"/>
    {path('none','M0-72V-228M0-129L31-157M0-117L-30-146')}
  </g>
  <Boss {...at(110,305,1.48)} face="tired" tilt={9} gaze={[1,.6]}
    pose={{...poses.idle,tilt:0,rightArm:[[35,-208],[58,-162],[65,-170]]}}/>
  {sweat(39,298,-12,.76)}{sweat(181,308,9,.64)}
  <g transform="translate(214 443)">
    {path(ink.bronzeShade,'M-122 0H122L101 27H-101Z')}
    <ellipse {...edge} rx="122" ry="17" fill={ink.bronze}/>
    {[-65,0,65].map(x=><g key={x} transform={`translate(${x} -10)`}>
      {path(ink.white,'M-37 0Q-44-17-23-26Q-8-46 19-31Q49-22 35-3Q19 12-37 0Z')}
      <circle {...edge} cy="-21" r="16" fill={ink.yellow}/>
    </g>)}
  </g>
  {label(198,78,'WORST','')}{label(232,162,'','HOSTAGE')}
  {path(ink.yellow,'M391 40Q490 14 537 88L560 65L557 145L480 128L508 110Q476 54 391 63Z')}
</>;

const Threat = () => <>
  {field(ink.duskShade,ink.fire)}
  <Kid {...kidAt(846,330,1.85)} face="laugh" tilt={17}/>
  <Boss {...at(586,343,2.08)} face="laugh" tilt={-17}/>
  <Caesar {...at(232,227,2.6)} face="smug" gaze={straight} pose={boundPose} overlay={tied(1.25)}/>
  {path(ink.white,'M465 19H875Q939 19 939 85V111Q939 182 873 182H505L400 237L454 166Q392 148 392 109V84Q392 19 465 19Z')}
  <text fontSize={64} textAnchor="middle" fill={ink.outline}>
    <tspan x="665" y="89">I'LL <tspan fill={ink.red}>KILL</tspan></tspan>
    <tspan x="665" y="155">YOU ALL</tspan>
  </text>
</>;

const Return = () => <>
  {field(ink.nightSky,ink.nightShade)}
  <circle cx="480" cy="274" r="163" fill={ink.tent}/>
  <ellipse cx="480" cy="550" rx="525" ry="195" fill={ink.fire}/>
  <Caesar {...at(480,229,1.28)} face="joy" gaze={straight} detail="bust"/>
  {path(ink.woodShade,'M253 402Q480 434 707 402L655 540H305Z')}
  {Array.from({length:7},(_,i)=><circle key={i} {...edge} strokeWidth={3}
    cx={330+50*i} cy={451-1.2*(i-3)**2} r="13" fill={ink.yellow}/>)}
  <Boss {...at(176,288,2.6)} face="scared" gaze={straight} tilt={-6}/>
  <Kid {...kidAt(798,300,2.6)} frame={20} face="scared" gaze={straight} tilt={6}/>
  {sweat(63,309,-9)}{sweat(282,279,12,.85)}
  {sweat(686,308,-9)}{sweat(911,328,9,.85)}
  {label(480,84,"HE'S ","BACK")}
</>;

const Cheap = () => <>
  <rect width="960" height="540" fill={ink.yellow}/>
  {Array.from({length:12},(_,i)=><path key={i} transform={`rotate(${30*i} 480 350)`}
    fill={ink.yellowShade} d="M480 350L378-350H582Z"/>)}
  <g className="astonished">
    <style>{'.astonished [data-part="head"] ellipse[cy="-1"] {transform:scale(1.65)}'}</style>
    <Boss {...at(172,269,2.48)} face="shock" mouth="wide" tilt={-9} gaze={[1,.48]}/>
  </g>
  <Caesar {...at(780,258,2.55)} face="angry" tilt={8} gaze={[-1,.35]}
    pose={{...poses.idle,tilt:0,leftArmInFront:true,leftArm:[[-35,-208],[-89,-183],[-89,-258]]}}
    leftHand={<g transform="rotate(90) scale(.392157) translate(-74 82) rotate(-7)">
    {path(ink.woodShade,'M-154-80H207L217 91L-151 98L-219 7Z')}
    {path(ink.hill,'M-162-90H202L208 78L-160 85L-225-6Z')}
    <circle {...edge} cx="-169" r="14" fill={ink.woodShade}/>
    {label(-61,41,'20','',121)}{label(112,41,'','50',121)}
    {path(ink.red,'M-144 35L8-61L19-40L-133 56Z')}
    </g>}/>
  {label(480,83,'TOO ','CHEAP')}
</>;

// A head rotates with its torso. Cancel that rotation so both smiles
// land at -12 degrees, opposite the laughing Boss at +12 degrees.
const smile = {face:'smug', gaze:straight, tilt:-12} as const;
const shoulder: Pose = {...poses.idle,tilt:0,rightArm:[[35,-208],[70,-221],[110,-216]]};
const Days = () => <>
  {field(ink.dusk,ink.duskShade)}
  <path d="M537 0H960V540H423Z" fill={ink.nightSky}/>
  <path d="M537 0L423 540" {...edge}/>
  <Boss {...at(102,223,1.72,10)} pose={shoulder} face="laugh" tilt={2}/>
  <Caesar {...at(330,293,1.72)} {...smile} pose={{...boundPose,tilt:0}} overlay={tied(1.25)}/>
  <Caesar {...at(858,223,1.72,-10)} {...smile}
    pose={{...poses.idle,tilt:10,leftArm:[[-35,-208],[-70,-221],[-110,-216]]}}/>
  <Boss {...at(630,293,1.72)} face="sad" mouth="round" tears={1}
    pose={{...boundPose,tilt:0}} overlay={tied(1)}/>
  {label(152,76,'DAY ','1',70)}{label(780,76,'DAY ','40',70)}
</>;

const ideas = [Hostage,Threat,Return,Cheap,Days];
export const Thumbs = () => {
  const Idea = ideas[useCurrentFrame()];
  return <svg width="960" height="540" fontFamily="Arial Black" fontWeight={900}>
    <Idea/>
  </svg>;
};
