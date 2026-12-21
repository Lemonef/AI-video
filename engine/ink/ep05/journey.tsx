import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, INK, Marker, PAPER, RED, Svg, YELLOW, pop, ramp, t} from '../compositions/BuildCardProof';
import {beatAt} from './kit';
import {Shield} from './cards';

export const sand='#f3cf89', sea='#81cbd9', wood='#b66b38';
export const pen={stroke:INK,strokeWidth:13,strokeLinejoin:'round',strokeLinecap:'round',fill:'none'} as const;
export const list=(n:number)=>Array.from({length:n},(_,i)=>i);
export const useClock=(b:Parameters<typeof beatAt>[0],cut:number)=>useCurrentFrame()+t(cut)-beatAt(b);
export const move=(f:number,a:number,b:number)=>ramp(f,t(a),t(b));
export const Label=({x,y,size,text,s=1,color=INK}:{x:number;y:number;size:number;text:string;s?:number;color?:string})=>
  <At x={x} y={y} s={s}><Marker size={size} color={color}>{text}</Marker></At>;
export const Board=({bg='white',children}:{bg?:string;children:React.ReactNode})=>
  <AbsoluteFill style={{background:bg,overflow:'hidden'}}>{children}</AbsoluteFill>;
export const Crown=()=> <g {...pen}>
  <path fill={YELLOW} d="M-160 -98L-74 -23L0 -136L74 -23L160 -98L125 98H-125Z"/>
  <path d="M-130 48H130"/><circle r="23" fill={RED}/>
</g>;
export const Cloak=()=> <g {...pen}>
  <path fill={RED} d="M-51 -86Q50 -109 100 -46T230 35Q165 122 6 82L-56 118Z"/>
  <path d="M10 -38Q55 13 120 29"/><circle cx="-41" cy="-75" r="28" fill={YELLOW}/>
</g>;
export const Ship=({f=100}:{f?:number})=><g {...pen}>
  <g transform={`scale(${pop(f,t(1.74))})`}>
    <path d="M0 28V-275"/><path fill={PAPER} d="M-140 -235H130Q207 -146 130 -50H-140Q-65 -146 -140 -235Z"/>
    <path stroke={RED} strokeWidth="35" d="M14 -211Q53 -155 17 -77"/>
  </g>
  {['M-173 72H171L125 116H-111Z','M-216 27H216L171 72H-173Z','M-264 -30Q0 1 264 -30L216 27H-216Z'].map((d,i)=>
    <path key={i} d={d} fill={i===1?sand:wood} transform={`scale(${pop(f,t(1.5+.09*i))})`}/>)}
</g>;
const Days=()=>{
  const f=useClock('b33',194);
  return <Board><Svg><g {...pen}>
    <path fill={sand} d="M94 1030L470 502L960 354L1450 502L1826 1030Z"/>
    <path fill={PAPER} d="M580 1030L960 354L1340 1030Z"/><path d="M960 354V1030"/>
    {[643,826].map(y=><path key={y} stroke={RED} strokeWidth="32" d={`M882 ${y}l156 52m-156 0l156 -52`}/>)}
    {list(3).map(i=><g key={i} transform={`translate(${360+i*600} 289) scale(${pop(f,t([.24,.58,.9][i]))})`}>
      <path strokeDasharray="20 28" d="M-246 36Q0 -405 246 36"/><circle cy="-151" r="92" fill={YELLOW}/>
    </g>)}
  </g></Svg></Board>;
};
const River=()=> <path {...pen} fill={sea} d="M1510 -20Q1410 350 1560 590T1530 1110H1960V-20Z"/>;
const Omen=()=>{
  const f=useClock('b33',197);
  return <Board bg={PAPER}><Svg><River/><g {...pen}>
    <path fill={INK} transform={`translate(90 582) scale(${.43+.264*move(f,3.26,4)} 1)`} d="M0 -55H806V-192L1070 0L806 192V55H0Z"/>
    <g transform={`translate(1160 580) scale(${pop(f,t(3))})`}>
      <path fill={RED} d="M-135 -40Q-211 -142 -88 -318Q-89 -209 -26 -203Q35 -291 30 -450Q259 -208 148 -40Z"/>
      <path fill={wood} d="M-297 -48H297Q253 190 62 196L130 256H-130L-62 196Q-253 190 -297 -48Z"/>
    </g>
    <path stroke={RED} strokeWidth="59" transform={`translate(1730 557) scale(${pop(f,t(5.06))})`} d="M-107 -125L107 125M107 -125L-107 125"/>
  </g></Svg><Label x={449} y={272} size={192} color={RED} text="BAD" s={pop(f,t(5.06))}/></Board>;
};
const Retreat=()=>{
  const f=useClock('b33',200),p=move(f,7.4,8.65);
  return <Board><Svg><River/>
    {list(4).map(i=><g key={i} transform={`translate(${435+i*273-260*p} 630) scale(.86)`}><Shield/></g>)}
    <path {...pen} fill={RED} transform={`translate(741 278) scale(${1-2*move(f,7.4,7.74)} 1)`} d="M-595 -49H354V-135L595 0L354 135V49H-595Z"/>
  </Svg><Label x={750} y={916} size={154} text="TURNING BACK" s={pop(f,t(7.74))}/></Board>;
};
const Stand=()=>{
  const f=useClock('b35',211.6);
  return <Board><Svg>
    {list(4).map(i=><g key={i} transform={`translate(1270 ${148+261*i}) scale(.86)`}><Shield/></g>)}
    <g transform={`translate(${917-623*move(f,4.4,5.64)} 522) scale(1.14)`}><Crown/></g>
  </Svg><Label x={779} y={421} size={153} text="DON'T" s={pop(f,t(4.84))}/>
    <Label x={779} y={620} size={167} text="MOVE" color={RED} s={pop(f,t(4.84))}/></Board>;
};
const Boats=()=>{
  const f=useClock('b38',227.9),p=move(f,2.58,3.32);
  return <Board><Svg><g {...pen}>
    <path fill={sea} d="M-40 320Q510 152 1040 360T1980 400V984Q1480 1064 911 833T-40 850Z"/>
    {list(6).map(i=><path key={i} d={`M${157+178*i} ${903+i*13}l-28 52`} strokeWidth="25" opacity={move(f,1.94+i*.19,2.06+i*.19)}/>)}
    <g transform={`translate(${580+p*844} ${537+p*206}) scale(1.76)`}><Ship f={f}/></g>
  </g></Svg></Board>;
};
export const Elephant=()=> <g {...pen} fill="#a3acb5">
  <path d="M-144 99V-8Q-170 -131 0 -110Q163 -126 150 4V99H86L76 40H-60L-80 99Z"/>
  <path d="M-55 -66Q-130 -174 -206 -76L-222 63Q-236 91 -262 53Q-271 154 -184 102L-153 12Q-78 25 -55 -66Z"/>
  <ellipse cx="-79" cy="-59" rx="56" ry="78"/><circle cx="-171" cy="-44" r="7" fill={INK}/>
</g>;
// One continuous diagram through the five cuts of b39.
const Routes=({cut,stage}:{cut:number;stage:number})=>{
  const home=stage===0, f=useClock(home?'b37':'b39',cut);
  const inland=move(f,1.64,4.35), boat=move(f,5.5,7.44), west=move(f,7.2,9.62);
  const dim=stage===5?1-.84*move(f,10.1,10.5):1;
  const coast=stage>=4;
  return <Board bg={home||coast?sand:'white'}><Svg><g {...pen} transform={`translate(0 ${home?0:297*(1-move(f,4.38,5.08))})`}>
    <path stroke={sea} strokeWidth="98" d="M1750 -380L1750 -80Q1660 258 1390 309L1250 805" pathLength="1" strokeDasharray="1" strokeDashoffset={home?0:1-.62*move(f,-1,1)-.38*move(f,4.38,5.17)}/>
    {(home||stage>=3)&&<path fill={sea} d="M-32 814Q430 739 875 824T1950 746V1120H-32Z"/>}
    {!home&&<g opacity={dim}>
      <path pathLength="1" strokeDasharray="1" strokeDashoffset={1-inland} strokeWidth="28" d="M1390 309Q850 59 118 280"/>
      {list(5).map(i=><circle key={i} r="27" fill={wood} cx={1570-i*77-inland*603} cy={182+i*33-inland*(i*33+108)} opacity={move(f,.48,.88)}/>)}
      {stage>=2&&<g transform={`translate(${1067-765*move(f,3.5,5.17)} 243) scale(.82)`}><Elephant/></g>}
      {stage>=3&&<g transform={`translate(${1260-970*boat} 949) scale(.56)`}><Ship/></g>}
    </g>}
    {(home||coast)&&<>
      <path stroke={RED} strokeWidth="33" pathLength="1" strokeDasharray="1" strokeDashoffset={1-(home?move(f,.72,3.82):west)} d="M1653 150Q1540 257 1390 309L1278 691Q824 737 178 659"/>
      {home?<><circle cx="1653" cy="150" r="42" fill={YELLOW}/><circle cx="178" cy="659" r={62*pop(f,t(3.82))} fill={RED}/></>:
        <g transform={`translate(${1137-west*955} 677) scale(.84)`}><Cloak/></g>}
      {stage===5&&<g transform={`translate(790 702) scale(${pop(f,t(10.4))})`}><Shield/></g>}
    </>}
  </g></Svg>
    {home&&<Label x={722} y={353} size={301} text="HOME?" s={pop(f,t(.96))}/>}
    {coast&&<Label x={709} y={459} size={187} text="GEDROSIA" s={pop(f,t(9.18))}/>}
  </Board>;
};
export const journey:Record<string,React.FC>={Days,Omen,Retreat,Stand,Boats,
  Home:()=> <Routes cut={222} stage={0}/>,Divide:()=> <Routes cut={234.2} stage={1}/>,
  Inland:()=> <Routes cut={237.8} stage={2}/>,Offshore:()=> <Routes cut={239.7} stage={3}/>,
  Coast:()=> <Routes cut={241.4} stage={4}/>,Yours:()=> <Routes cut={243.6} stage={5}/>};
