import React from 'react';
import {edge, ink, Crate} from '../puppet';

const distant = {...edge, strokeWidth: 2.5};

const House: React.FC<{x:number; y:number; w:number; h:number; pale?:boolean}> = ({x,y,w,h,pale}) =>
  <g transform={`translate(${x} ${y})`}>
    <path {...distant} fill={pale ? ink.white : ink.tent} d={`M0 0V${-h}H${w}V0Z`}/>
    <path fill={ink.marbleShade} d={`M${w*.78} ${-h}H${w}V0H${w*.78}Z`}/>
    <path {...distant} fill={ink.red} d={`M-9 ${-h}L${w*.48} ${-h-29}L${w+9} ${-h}Z`}/>
    <path fill={ink.blueGreyShade} d={`M${w*.19} ${-h+19}h12v20h-12ZM${w*.57} ${-h+19}h12v20h-12ZM${w*.43} 0v-25h17v25Z`}/>
  </g>;

const Ship: React.FC<{x:number; y:number; scale:number; furled:boolean}> = ({x,y,scale,furled}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="-10" cy="14" rx="133" ry="17" fill={ink.seaShade}/>
    <path {...edge} fill={ink.wood} d="M-146-54Q-86-29 100-44L135-75Q128-11 79 9H-97Q-126-10-146-54Z"/>
    <path fill={ink.woodShade} d="M-135-32Q-4-10 116-38Q100-5 79 8H-97Q-118-3-135-32Z"/>
    <path fill="none" {...distant} d="M-108-37L-5-228L103-41M-5-24V-262M-72-217H65"/>
    <path {...distant} fill={ink.wood} d="M-10-35V-264H0V-35Z"/>
    <path {...distant} fill={furled ? ink.tentShade : ink.tent} d={furled
      ? 'M-73-222Q-11-228 67-222L63-209Q-9-211-69-205Z'
      : 'M-68-219H61Q45-184 62-137Q-11-155-68-137Q-48-178-68-219Z'}/>
    <path fill={ink.red} d="M0-263Q22-253 46-263L35-249Q19-244 0-250Z"/>
    <path {...distant} fill="none" stroke={ink.woodShade} d="M115-41Q151-24 182 35"/>
  </g>;

/** Harbour of Miletus by day. The quay begins near y = 700. */
export const Harbour: React.FC<{frame?:number; ships?:number}> = ({ships=0}) => <>
  <rect width="1920" height="1080" fill={ink.sky}/>
  <path fill={ink.white} d="M100 126Q113 99 158 103Q183 66 232 99Q278 88 299 126ZM1030 114Q1060 82 1107 94Q1158 57 1210 114Z"/>
  <path fill={ink.bank} d="M400 518Q616 425 774 432Q1002 204 1327 210Q1642 172 1920 352V610H400Z"/>
  <path fill={ink.bankShade} d="M615 516Q929 288 1126 317Q1489 287 1920 388V610H503Z"/>
  {[[964,339,88,69],[1070,313,91,91],[1178,276,94,75],[1281,308,105,108],
    [1410,338,110,91],[1550,352,72,56],[1670,383,126,92],[1804,428,122,109],
    [735,481,111,81],[858,454,111,98],[982,456,120,76],[1108,435,123,95],
    [1240,414,129,64],[1373,455,133,107],[1523,463,116,76],[1658,509,146,91],
    [536,560,148,67],[690,562,171,76],[873,564,184,69],[1067,560,202,84]].map(([x,y,w,h],i) =>
      <House key={x} x={x} y={y} w={w} h={h} pale={i%2===0}/>)}
  <path {...distant} fill={ink.sea} d="M0 539H1408L1129 1086H-6Z"/>
  <path fill={ink.seaShade} d="M0 707Q260 688 549 730T1120 704L969 1080H0Z"/>
  <path fill="none" stroke={ink.skyShade} strokeWidth="4" strokeLinecap="round"
    d="M48 570h132m155-13h78m81 53h129m-413 25h80m-260 140h121m181 54h167m-449 94h151m117-214h90"/>
  {[[994,566,.43],[870,605,.52],[779,656,.63],[703,724,.79],[620,839,1.04]]
    .slice(0,Math.max(0,Math.min(5,Math.floor(ships))))
    .map(([x,y,scale],i) => <Ship key={x} x={x} y={y} scale={scale} furled={i!==1}/>)}
  <path {...edge} fill={ink.stoneShade} d="M1177 540L1926 510V1086H722Z"/>
  <path {...edge} fill={ink.tentShade} d="M1204 541L1926 510V1086H770Z"/>
  <path fill={ink.marbleShade} d="M1207 545L1920 516V596L1146 624Z"/>
  <path fill="none" stroke={ink.hillShade} strokeWidth="3"
    d="M1115 650L1920 617M1034 754L1920 729M930 890L1920 875M1314 642l-55 106m392-117-24 107M1186 890l-83 190m522-201-12 201"/>
  {[[1154,626,.54],[1058,743,.75],[930,905,1]].map(([x,y,s]) =>
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="2" rx="41" ry="11" fill={ink.shadow}/>
      <path {...edge} fill={ink.stoneShade} d="M-20 0L-23-37Q0-48 24-37L19 0Z"/>
      <path {...edge} fill={ink.stone} d="M-29-40Q0-57 29-41V-29H-29Z"/>
    </g>)}
  <g transform="translate(1811 757) scale(.87)"><Crate x={0} y={0}/></g><Crate x={1890} y={839}/>
  {[1697,1763].map((x,i) => <g key={x} transform={`translate(${x} ${836+i*33})`}>
    <ellipse rx="29" ry="7" fill={ink.shadow}/>
    <path {...edge} fill="none" stroke={ink.redShade} d="M-10-64Q-55-81-24-43M10-64Q55-81 24-43"/>
    <path {...edge} fill={ink.red} d="M-12-72H12V-58Q46-45 0 0Q-46-45-12-58Z"/>
    <path fill={ink.redShade} d="M12-58Q46-45 0 0Q19-28 12-58Z"/>
    <path {...distant} d="M-15-74H15" />
  </g>)}
</>;

const Temple: React.FC<{x:number; y:number; scale:number; trim:string}> = ({x,y,scale,trim}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path {...distant} fill={ink.marbleShade} d="M-190-29V-244H178L228-205V-29Z"/>
    <path {...distant} fill={ink.tentShade} d="M-173-44V-235H164V-44Z"/>
    <path fill={ink.woodShade} d="M-48-40V-161H48V-40Z"/>
    {[-145,-78,78,145].map(cx => <g key={cx}>
      <path {...distant} fill={ink.marble} d={`M${cx-19} -46l4-170h30l4 170Z`}/>
      <path fill={ink.marbleShade} d={`M${cx+6} -214h9l4 167H${cx+5}Z`}/>
    </g>)}
    <path {...distant} fill={ink.marble} d="M-198-210V-241L0-325L199-241V-210Z"/>
    <path fill={trim} d="M-154-239L0-302L155-239Z"/>
    <circle cx="0" cy="-256" r="17" fill={ink.marbleShade}/>
    <path {...distant} fill={ink.marble} d="M-207-48H199V-32H213V-17H227V0H-223V-17H-217V-32H-207Z"/>
    <path fill="none" stroke={ink.marbleShade} strokeWidth="4" d="M-210-18H223M-203-33H208"/>
  </g>;

/** Open Roman square, with foreground paving from y = 660. */
export const Forum: React.FC<{frame?:number}> = () => <>
  <rect width="1920" height="1080" fill={ink.sky}/>
  <circle cx="1113" cy="139" r="59" fill={ink.tent}/>
  <path fill={ink.skyShade} d="M0 440Q278 319 536 405Q826 277 1077 416Q1353 312 1920 438V677H0Z"/>
  <path fill={ink.tentShade} d="M0 492H497V451H1011V487H1920V679H0Z"/>
  <Temple x={338} y={642} scale={1.28} trim={ink.blueGrey}/>
  <Temple x={905} y={602} scale={.88} trim={ink.red}/>
  <path {...distant} fill={ink.marble} d="M-3 665L1919 594V1084H-3Z"/>
  <path fill={ink.marbleShade} d="M0 668L1920 597V636L0 721Z"/>
  <path fill="none" stroke={ink.marbleShade} strokeWidth="4" d="M0 771L1920 669M0 903L1920 760M0 1054L1920 883M277 755l-342 331m585-343-139 299m466-232-38 170m328-261 32 365m320-385 242 385"/>
  <g transform="translate(1218 668)">
    <ellipse rx="119" ry="13" fill={ink.marbleShade}/>
    <path {...edge} fill={ink.marble} d="M-82 0V-24H-67V-118H-80V-138H74V-118H62V-24H80V0Z"/>
    <path fill={ink.marbleShade} d="M35-116H61V-24H35Z"/>
    <path {...edge} fill={ink.marbleShade} d="M-42-139L-24-232L-35-282L-13-310L23-303L38-269L72-271L77-258L28-244L20-229L38-139Z"/>
    <path {...edge} fill={ink.marble} d="M-17-306Q-34-331-14-353Q3-368 24-351L28-326L18-309Z"/>
    <path fill="none" stroke={ink.stoneShade} strokeWidth="4" d="M-23-276Q-8-254 19-242L-12-151"/>
  </g>
  <g transform="translate(1625 651)">
    <ellipse cx="80" cy="14" rx="194" ry="20" fill={ink.marbleShade}/>
    <path {...edge} fill={ink.wood} d="M-69 9V-191H-57V9ZM220 9V-191H232V9Z"/>
    <path {...edge} fill={ink.tent} d="M-103-161L-55-225H230L263-161V-141H-103Z"/>
    <path fill={ink.green} d="M-54-223H-7L-34-161V-143H-101V-160ZM57-223H103L108-143H50V-160ZM153-223H201L242-143H178V-160Z"/>
    <path {...edge} fill={ink.wood} d="M-80-76H238V-56H218V2H199V-56H-43V2H-62V-56H-80Z"/>
    <path {...distant} fill={ink.tentShade} d="M-43-77Q-21-105 4-77ZM27-77Q49-113 81-77ZM102-77Q125-111 154-77Z"/>
  </g>
  {[[206,844,1],[264,873,-.85],[1466,802,.72]].map(([x,y,s]) =>
    <g key={x} transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}>
      <ellipse rx="27" ry="5" fill={ink.marbleShade}/>
      <path {...distant} fill="none" d="M0-11v10h8m3-11v10h8"/>
      <path {...distant} fill={ink.blueGrey} d="M-29-24L-12-26Q1-41 13-29Q14-50 28-48Q40-43 35-31L43-28L33-24Q25-4 2-10Z"/>
      <path fill={ink.blueGreyShade} d="M-12-26Q-2-37 15-24Q6-14-12-26Z"/>
      <circle cx="29" cy="-40" r="2" fill={ink.outline}/>
    </g>)}
</>;
