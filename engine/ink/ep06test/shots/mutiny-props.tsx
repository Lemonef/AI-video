import React from 'react';
import {ink, edge} from '../../puppet';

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
      return <g key={index} transform={`translate(${943+(index%8)*112+row*39} ${275+row*135}) scale(2)`}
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

export const NameTag: React.FC<{x: number; y: number; scale?: number}> = ({x,y,scale=1}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path {...edge} fill={ink.redShade} d="M-145-48H153L139 49H-158Z" transform="translate(8 9)"/>
    <path {...edge} fill={ink.tent} d="M-145-48H153L139 49H-158Z"/>
    <text y="17" textAnchor="middle" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive"
      fontWeight="900" fontSize="48" fill={ink.outline}>COENUS</text>
  </g>;

export const Spear: React.FC = () => <>
  <path {...edge} fill={ink.wood} d="M-5-8H5V-348H-5Z"/>
  <path {...edge} fill={ink.bronze} d="M0-402L-16-367L0-337L16-367Z"/>
  <path fill={ink.bronzeShade} d="M0-397V-342L13-367Z"/>
</>;

export const SpearRack: React.FC<{x: number; y: number; scale?: number}> = ({x,y,scale=1}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cy="1" rx="68" ry="9" fill={ink.shadow}/>
    <Spear/>
    <path {...edge} fill={ink.wood} d="M-57 0L-32-162H-14L-37 0ZM37 0L14-162H32L57 0Z"/>
    <path {...edge} fill={ink.woodShade} d="M-45-165H45V-146H-45ZM-52-37H52V-22H-52Z"/>
  </g>;
