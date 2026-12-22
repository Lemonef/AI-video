import React from 'react';
import {ink, edge} from '../../puppet';

export const Tumbleweed: React.FC<{travel: number}> = ({travel}) => {
  const x = 1960 - 2000 * travel;
  const hop = 36 * Math.abs(Math.sin(travel * Math.PI * 6));
  return <>
    <ellipse cx={x} cy={998} rx={34-hop/3} ry="7" fill={ink.shadow}/>
    <g transform={`translate(${x} ${962-hop}) rotate(${-2600*travel})`}>
      <path {...edge} fill={ink.hill} d="M-34-8L-24-28-8-32 5-37 26-25 35-7 31 16 16 31-8 35-29 19Z"/>
      <path fill={ink.hillShade} d="M-33-8Q-15 25 15 28L-8 35-29 19Z"/>
      <path {...edge} fill="none" d="M-26 9Q-5-31 19-21Q35-12 14 17Q-3 34-20 19Q-33 7-18-11Q0-31 18-7Q30 11 8 21M-11-15Q14-12 12 3Q10 14-8 9L-21 1"/>
    </g>
  </>;
};

export const Cough: React.FC<{x: number; y: number; progress: number}> = ({x,y,progress}) =>
  <g opacity={1-progress} transform={`translate(${x-57*progress} ${y-18*progress}) scale(${.42+.58*progress})`}>
    <path {...edge} fill={ink.white} d="M-27 6Q-33-5-20-9Q-22-21-8-19Q0-27 10-16Q23-19 23-7Q38-2 27 9Q29 22 11 18Q-2 28-12 16Q-25 21-27 6Z"/>
    <path fill={ink.whiteShade} d="M-25 3Q-11 17 15 14L25 10Q26 20 11 18Q-2 28-12 16Q-25 21-25 3Z"/>
  </g>;

export const Muster: React.FC<{appear: number; disappear: number}> = ({appear,disappear}) =>
  <g opacity={appear}>
    <g transform="translate(807 64) scale(1.23 2)">
      <path {...edge} fill={ink.white}
        d="M18 164Q-28 114 27 76Q27 12 122 22Q192-13 281 14Q358-9 447 14Q547-11 603 17Q722 1 767 47Q864 50 852 119Q881 187 799 205Q726 238 640 213Q545 236 463 216Q361 238 277 218Q170 241 115 217Q39 234 18 164Z"/>
      <path fill={ink.whiteShade} d="M18 164Q79 215 194 200Q471 217 703 199Q823 198 852 145Q849 190 799 205Q726 238 640 213Q545 236 463 216Q361 238 277 218Q170 241 115 217Q39 234 18 164Z"/>
    </g>
    <circle {...edge} cx="805" cy="511" r="17" fill={ink.white}/>
    <circle {...edge} cx="766" cy="543" r="9" fill={ink.white}/>
    {Array.from({length: 15}, (_, index) => {
      const survivor = index === 1 || index === 6 || index === 12;
      const loss = survivor ? 0 : disappear ** (1+index%4*.55);
      const fill = 1-Math.min(1,loss*2.6);
      const row = index < 8 ? 0 : 1;
      return <g key={index} transform={`translate(${918+(index%8)*121+row*39} ${270+row*159}) scale(2)`}
        opacity={1-loss} stroke={ink.outline} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <circle cy="-48" r="13" fill={ink.white} fillOpacity={fill}/>
        <path fill={ink.green} fillOpacity={fill} d="M-8-31H8L12-6H-12Z"/>
        <path fill={ink.greenShade} stroke="none" opacity={fill} d="M-7-30H-3L-5-7H-11Z"/>
        <path fill="none" d="M-8-29L-15-16-19-10M8-29L15-17 19-13M-5-6L-7 4-10 13M5-6L7 4 10 13"/>
        <path fill="none" d="M-4-49h1m7 0h1"/>
      </g>;
    })}
  </g>;

export const Drawing: React.FC = () => <g>
  <path {...edge} fill={ink.tent} d="M-6-55L124-48 117 46-10 40Z"/>
  <path fill={ink.tentShade} d="M-6-55L1 28 117 39V46L-10 40Z"/>
  <path {...edge} stroke={ink.red} strokeWidth={3} fill="none" d="M15-8L39-34 65-9M22-11V20L58 21V-11M35 20V3L46 4V20"/>
  <path {...edge} stroke={ink.green} strokeWidth={3} fill="none"
    d="M73-3a5 6 0 1 0 0-12a5 6 0 1 0 0 12M73-3V14L68 24M73 14L79 24M73 3L64 9 73 6 85 13M89 9a4 4 0 1 0 0-8a4 4 0 1 0 0 8M89 9V22L85 29M89 22L93 28M89 14L85 13M89 14L96 11M106-3a5 6 0 1 0 0-12a5 6 0 1 0 0 12M106-3V14L101 24M106 14L112 24M106 4L96 11M106 3L115 7"/>
</g>;

export const Umbrella: React.FC<{open: number}> = ({open}) => <g>
  <path {...edge} fill="none" d={`M0 8Q-12 9-13 0Q-14-7-7-8L0-8V${-30-117*open}H${101*open}`}/>
  <g transform={`translate(${101*open} ${-30-117*open}) scale(${.08+.92*open} ${.18+.16*open})`}>
    <path {...edge} fill={ink.green} d="M-89 10Q-58-52 0-54Q59-50 89 10Q59-8 29 10Q0-8-29 10Q-59-8-89 10Z"/>
    <path fill={ink.greenShade} d="M0-51Q25-33 29 7Q59-8 86 7Q58-46 0-51Z"/>
  </g>
</g>;

const Splash: React.FC<{x: number; y: number; spread: number}> = ({x,y,spread}) =>
  <g transform={`translate(${x} ${y}) scale(${spread})`}>
    <path {...edge} fill={ink.skyShade} d="M-62 0Q-45-10-24-5Q-53-22-43-30Q-29-27-15-12Q-20-36-5-43Q6-34 8-13Q28-39 39-28Q44-20 25-7Q60-15 65-2Q74 10 33 13Q-36 17-61 8Q-73 5-62 0Z"/>
    <path fill={ink.sky} d="M-54 3Q-16-1 7 4Q40 1 57 4Q31 11 0 9Q-34 12-54 3Z"/>
  </g>;

export const Fountains: React.FC<{burst: number; bounce: number; pulse: number}> = ({burst,bounce,pulse}) =>
  <g opacity={Math.min(1,burst*2)}>
    <path {...edge} fill={ink.skyShade}
      d={`M816 407C680 ${237+pulse} 559 412 655 990L632 997C521 441 626 ${207+pulse} 816 398Z`}/>
    <path fill={ink.sky}
      d={`M801 395C643 ${244+pulse} 555 467 639 963C546 499 622 ${254+pulse} 801 395Z`}/>
    <Splash x={645} y={998} spread={Math.min(1,burst*.91+pulse*.008)}/>
    <path {...edge} fill={ink.skyShade}
      d={`M1059 386C1113 ${259+pulse} 1180 ${187+pulse} 1252 ${190+(1-bounce)*14}L1258 ${203+(1-bounce)*14}C1188 ${209+pulse} 1124 ${300+pulse} 1059 398Z`}/>
    <path fill={ink.sky}
      d={`M1080 359Q1176 ${183+pulse} 1248 ${194+(1-bounce)*14}Q1176 ${200+pulse} 1080 359Z`}/>
    {bounce > 0 && <g opacity={bounce}>
      <path {...edge} fill={ink.skyShade}
        d={`M1253 200C1114 ${139+pulse} 1128 482 1163 989L1144 994C1086 490 1115 ${130+pulse} 1248 183Z`}/>
      <Splash x={1154} y={997} spread={bounce*(.92+pulse*.006)}/>
      <path {...edge} fill={ink.skyShade} d="M1237 171Q1217 139 1227 131Q1240 134 1237 171ZM1261 175Q1270 143 1283 150Q1291 162 1261 175Z"/>
    </g>}
  </g>;
