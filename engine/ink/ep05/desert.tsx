import React from 'react';
import {INK,PAPER,RED,Svg,YELLOW,pop,t} from '../compositions/BuildCardProof';
import {Shield} from './cards';
import {Board,Cloak,Crown,Label,Ship,list,move,pen,sand,sea,useClock,wood} from './journey';

const Sailor=()=> <g {...pen}>
  <path d="M0 81V246L-61 337M0 246L61 337M-71 202L0 119L89 166L132 97"/>
  <circle r="97" fill={PAPER}/>
  <path fill={sea} d="M-100 -18Q-105 -115 0 -116T100 -18Z"/>
  <path d="M-102 -49H102M-14 46Q8 60 34 43"/>
  {[-23,43].map(x=><circle key={x} cx={x} cy="13" r="5"/>)}
</g>;
const Admiral=()=>{
  const f=useClock('b40',247.7);
  return <Board><Svg><g {...pen}>
    <g transform="translate(446 780) scale(1.41)"><Ship/></g>
    <g transform={`translate(1021 479) scale(${1.22*pop(f,t(2.44))})`}><Sailor/></g>
    <path strokeDasharray="7 44" strokeWidth="19" d="M1190 503Q1340 409 1432 489" opacity={move(f,3.7,3.86)}/>
    <g transform={`translate(1651 481) scale(${1.07*pop(f,t(3.82))})`}><Crown/></g>
  </g></Svg><Label x={543} y={202} size={169} text="NEARCHUS" s={pop(f,t(3))}/></Board>;
};
const Count=({second=false}:{second?:boolean})=>{
  const f=useClock('b40',second?256.4:252.1);
  return <Board><Svg><g {...pen}>
    <path stroke={sand} strokeWidth="24" d="M71 84V998"/>
    <g transform={`translate(0 ${second?0:220})`}>
    {list(second?2:1).map(i=><g key={i} transform={`translate(0 ${i?762:273})`}>
      <g transform={`translate(368 -78) scale(${.88*pop(f,t(i?9.72:7.14))})`}><Crown/></g>
      {list(i?7:20).map(j=><path key={j} stroke={i?RED:INK} strokeWidth="53"
        transform={`translate(${711+j%10*119} ${Math.floor(j/10)*186-116}) scale(${pop(f,t((i?11.76:8.7)+j*.016))})`}
        d="M-8 62L8 -62"/>)}
    </g>)}
  </g></g></Svg>
    {!second&&<Label x={1020} y={420} size={282} text="LOCALS" s={1-move(f,6.92,7.14)}/>}
    <Label x={364} y={second?392:612} size={142} text="QUEEN" s={pop(f,t(7.14))}/>
    {second&&<Label x={364} y={881} size={142} text="CYRUS" color={RED}/>}
  </Board>;
};
const Seven=({cross=false}:{cross?:boolean})=>{
  const f=useClock('b41',cross?262.2:259.7);
  const flip=cross?move(f,3.42,4.31):0, hit=move(f,2.12,2.37),step=move(f,4.46,5.84);
  return <Board bg={cross?YELLOW:RED}><Svg>
    <path fill={INK} d="M0 1080V835L191 913L126 1012L363 1080ZM1920 1080V721L1737 873L1793 950L1472 1080Z"/>
    {list(7).map(i=><g key={i} transform={`translate(${163+265*i} ${277+92*hit+flip*(492-i*53)}) rotate(${8+82*flip}) scale(${1-.66*Math.pow(Math.sin(flip*Math.PI),.52)})`}>
      <rect {...pen} fill={cross?RED:PAPER} strokeWidth="28" x={-88+flip*31} y={-340+flip*229} width={176-flip*62} height={680-flip*458} rx="37"/>
    </g>)}
    {!cross?<g transform={`translate(${960-199*hit} ${835+83*hit}) rotate(${-28*hit}) scale(1.05)`}><Shield/></g>:
      flip>.83&&<g transform={`translate(${132+step*800} ${664-step*159-75*Math.abs(Math.sin(step*3*Math.PI))}) scale(.92)`}><Cloak/></g>}
  </Svg>
    {cross&&<Label x={1181} y={229} size={317} text="DONE" s={pop(f,t(5.28))}/>}
  </Board>;
};
const Ambition=()=>{
  const f=useClock('b42',266.1);
  return <Board><Svg><g {...pen}>
    <g transform="translate(367 849) scale(1.12)"><Ship/></g>
    <g transform="translate(303 175) scale(.78)"><Sailor/></g>
    {[923,1425].map((x,i)=><g key={x} transform={`translate(${x} ${719-i*153}) scale(1.18)`}><Crown/></g>)}
    <path d="M477 199Q1000 484 1759 125" stroke={RED} strokeWidth="29" strokeDasharray="9 51"/>
    <path d="M1630 88L1811 99L1713 255Z" fill={RED} transform={`translate(1759 125) scale(${pop(f,t(1.8))}) translate(-1759 -125)`}/>
  </g></Svg></Board>;
};
const Sack=()=> <g {...pen}>
  <path fill={sand} d="M-51 -105L-96 -181L-15 -156L68 -192L45 -107Q227 172 0 164Q-223 172 -51 -105Z"/>
  <path d="M-61 -104H59M0 108V-52M0 18L-43 -21M0 18L43 -21M0 77L-49 33M0 77L49 33"/>
</g>;
const Food=({send=false}:{send?:boolean})=>{
  const f=useClock('b42',send?270.9:268.4),p=move(f,5.84,6.68);
  return <Board bg={sea}><Svg><g {...pen} transform={`translate(0 ${246*(1-move(f,3.42,4.6))})`}>
    <path fill={sand} d="M-60 -509H953L744 336L889 717L545 1185H-60Z"/>
    <path stroke={PAPER} strokeWidth="130" d="M518 -370L315 340L417 701L177 1140"/>
    <g transform="translate(315 205)"><Sack/></g>
    <g transform="translate(305 840)"><Sack/></g>
    {send&&<>
      <g transform="translate(1471 856) scale(1.32)"><Ship/></g>
      <path strokeDasharray="9 44" strokeWidth="25" d="M647 276Q904 43 1406 101"/>
      <path fill={INK} d="M1360 36L1493 114L1346 167Z"/>
    </>}
    <g transform={`translate(${552+810*p} ${516-188*p-42*Math.sin(p*Math.PI)}) scale(${1-.31*p})`}><Sack/></g>
  </g></Svg></Board>;
};
const Story=({check=false}:{check?:boolean})=>{
  const f=useClock('b43',check?276.1:273.5),p=move(f,.78,1.62),q=move(f,2.68,3.5);
  return <Board><Svg><g {...pen}>
    <g transform={`translate(${960-440*q} ${488-176*p}) scale(${1.2-.57*p-.16*q})`}>
      <path fill={PAPER} d="M-732 0Q-732 -355 0 -355T732 0Q732 339 71 339L-102 462L-65 338Q-732 330 -732 0Z"/>
      <g transform="translate(-342 -115) scale(.72)"><Crown/></g>
      <g transform="translate(-342 110) scale(.72)"><Crown/></g>
      <g transform="translate(235 90) scale(.94)"><Ship/></g>
    </g>
    <g transform={`translate(${960-440*q} 735) scale(${p*.91})`}><Sailor/></g>
    {check&&<g opacity={q} stroke="#b1aba0" strokeDasharray="19 30">
      <circle cx="1420" cy="735" r="90"/><path d="M1420 825V955L1362 1044M1420 955L1478 1044M1350 924L1420 850L1490 924"/>
    </g>}
  </g></Svg>{check&&<Label x={1420} y={348} size={399} color={RED} text="?" s={pop(f,t(3.5))}/>}</Board>;
};
const Trail=()=>{
  const f=useClock('b44',278.7);
  return <Board bg={sand}><Svg>
    {list(15).map(i=><g key={i} fill={wood} transform={`translate(${102+i*109+(i<2?0:148*move(f,1.74,2.67))} ${778+i%2*105+47*Math.sin(i*.65)}) rotate(10)`}>
      <ellipse rx="39" ry="23"/><rect x="48" y="-20" width="27" height="40" rx="9"/>
    </g>)}
  </Svg><Label x={578} y={341} size={590} text="60" s={pop(f,t(1.02))}/>
    <Label x={1358} y={370} size={338} color={RED} text="DAYS" s={pop(f,t(1.4))}/></Board>;
};
const Sink=()=>{
  const f=useClock('b45',287.2);
  return <Board bg={PAPER}><Svg><g {...pen}>
    {[sand,'#906247','#fff'].map((fill,i)=><g key={i} transform={`translate(${320+640*i} 0)`}>
      <g transform={`translate(0 ${573+221*move(f,[2.1,2.52,3.4][i],[2.5,2.99,3.89][i])})`}>
        <path fill="#f2bb89" d="M-144 -339H-13V-166L154 -87Q245 -89 201 -29H-167Z"/>
        <path fill={wood} d="M-198 -44H226L195 11H-181Z"/>
        <path stroke={wood} strokeWidth="33" d="M-139 -155L2 -51L75 -110M-142 -191L-9 -194"/>
      </g>
      <path fill={fill} fillOpacity=".83" d="M-320 688Q-245 644 -158 688T0 688T158 688T320 688V1111H-320Z"/>
      <path stroke={i===2?sea:INK} opacity=".42" d="M-150 910h74M79 979h91M87 871h52"/>
    </g>)}
  </g></Svg>{['SAND','MUD','SNOW'].map((text,i)=><Label key={text} x={320+i*640} y={132} size={144} text={text} s={i?pop(f,t(i===1?2.52:3.4)):1}/>)}</Board>;
};
const Wheel=()=> <g {...pen}>
  <circle r="182" fill={wood}/><circle r="146" fill={sand}/>
  {list(4).map(i=><path key={i} transform={`rotate(${45*i})`} d="M0 -141V141" strokeWidth="24"/>)}
  <circle r="40" fill={wood}/>
</g>;
const Detour=()=>{
  const f=useClock('b45',292.5);
  return <Board bg={sand}><Svg><g {...pen}>
    <g transform="translate(957 574) scale(1.41)"><Wheel/></g>
    <path fill={sand} d="M513 717Q685 616 866 711T1381 705V924H513" stroke="none"/>
    <path d="M589 684Q685 619 866 711T1351 711"/>
    <path stroke={RED} strokeWidth="48" pathLength="1" strokeDasharray="1" strokeDashoffset={1-move(f,7.42,8.94)}
      d="M-50 691Q314 967 431 509C601 -141 1314 48 1459 395S1486 868 1771 654"/>
    <path fill={RED} d="M1631 598L1866 567L1781 802Z" opacity={move(f,8.76,8.94)}/>
  </g></Svg><Label x={961} y={913} size={151} text="LONG WAY" s={pop(f,t(8.16))}/></Board>;
};
const Litter=()=>{
  const f=useClock('b47',298.3);
  return <Board><Svg><g {...pen}>
    <g transform={`translate(0 ${688*move(f,1.12,1.73)})`}>
      <path fill={wood} d="M257 567H1660L1560 779H333Z"/>
      {[540,1370].map(x=><g key={x} transform={`translate(${x} 837)`}><Wheel/></g>)}
    </g>
    <path fill={sand} d="M113 492H1807V559H113Z"/>
    <g transform="translate(506 331) rotate(-20)">
      <circle r="151" fill={PAPER}/><path d="M-58 71Q0 25 49 75M-69 -20h23M38 -20h23"/>
      <path fill="white" d="M-149 -40Q0 -106 151 -30L139 -87Q0 -166 -123 -99Z"/>
    </g>
    <path fill={sea} d="M609 491Q745 234 1145 370L1442 414L1566 491Z"/>
    <path d="M758 422L898 467L1013 434" strokeWidth="23"/>
  </g></Svg><Label x={960} y={803} size={244} text="SICK" color={RED} s={pop(f,t(1.66))}/></Board>;
};
export const desert:Record<string,React.FC>={Admiral,Queen:()=> <Count/>,Cyrus:()=> <Count second/>,
  Survivors:()=> <Seven/>,Stones:()=> <Seven cross/>,Ambition,Stores:()=> <Food/>,Supply:()=> <Food send/>,
  Account:()=> <Story/>,Alone:()=> <Story check/>,Trail,Sink,Detour,Litter};
