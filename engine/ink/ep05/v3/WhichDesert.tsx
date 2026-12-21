import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INK, RED, Svg, pop, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const CAREFUL = t(.42), ABOUT = t(.88), IT = t(1.20);
const SOME = t(1.98), WRITERS = t(2.14), SAYS = t(2.64);
const PUT = t(3.30), EARLIER = t(3.52), IN = t(3.82);
const ANOTHER = t(4.26), COUNTRY = t(4.52);
const FAR = t(5.50), THIS = t(5.92), DESERT = t(6.12);
const paper = '#fff3cf';

const MapSheet = ({desert, tilt, pin}: {desert: boolean; tilt: number; pin: number}) => (
  <div style={{position: 'absolute', left: desert ? 1200 : 440, top: 120, width: 640, height: 520,
    transform: 'rotate(' + (desert ? tilt : -tilt) + 'deg)'}}>
    <svg width="640" height="520">
      <g stroke={INK} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill={paper}>
        <path d="M6 42 214 6 426 44 634 6V477L426 514 214 476 6 514Z"/>
        <path d="M214 12 426 50V508L214 470Z" fill="#eadbb5" stroke="none"/>
        {desert ? <>
          <path fill="#ffdf72" d="M49 315Q178 162 346 265Q481 329 591 217V435H49Z"/>
          <path fill="#efb83f" d="M49 253C185 247 288 441 591 305V435H49Z"/>
          <path d="M49 401Q188 311 348 380Q495 439 591 393V435H49Z" fill="#ffdc58"/>
          <path d="M79 404l35-11m422-33 24-9" fill="none" strokeWidth="6"/>
        </> : <>
          <path fill="#a4aaa7" d="M43 428 189 188 330 428Z M301 428 468 152 600 428Z"/>
          <path fill="#757e80" d="M138 428 313 78 506 428Z"/>
          <path fill="#fff" d="M248 208 313 78 385 208 341 191 312 228 286 190Z"/>
          <path d="M196 400l59-115m-26 115 19-36" fill="none" strokeWidth="7"/>
        </>}
        <path d="M214 9V476M426 44V510" strokeWidth="5" opacity=".35" strokeDasharray="15 12"/>
      </g>
    </svg>
    {desert && <>
      <Sticker n="sun" x={507} foot={199} h={134}/>
      <svg width="100" height="142" style={{position: 'absolute', left: 408, top: 280, transformOrigin: '50% 100%', transform: 'scale(' + pin + ')'}}>
        <path d="M50 136Q8 76 8 48a42 42 0 1 1 84 0Q92 76 50 136Z" fill={RED} stroke={INK} strokeWidth="8" strokeLinejoin="round"/>
        <circle cx="50" cy="48" r="15" stroke={INK} strokeWidth="6" fill={paper}/>
      </svg>
    </>}
  </div>
);

const Desk = () => <Svg>
  <g fill={paper} stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
    <path d="M44 960Q954 956 1876 960" fill="none"/>
    <path d="M663 753Q622 752 611 798L567 925Q564 957 599 957H1624L1711 753Z" fill="#d9b580"/>
    <path d="M663 753H1711Q1740 753 1729 795L1687 925Q1674 958 1643 957H599Q630 954 639 922L679 794Q689 768 663 753Z"/>
    <path d="M1711 753Q1760 741 1754 793L1712 929Q1706 958 1674 957H1643Q1674 958 1687 925L1729 795Q1740 758 1711 753Z" fill="#d9b580"/>
    {[0,1,2,3].map(i => <g key={i} transform={`translate(${741-i*11} ${801+i*35})`} fill="none" strokeWidth="6">
      <path d="M0 0q46-12 87 0t93 0l33-4m24 4q45-8 98 0t86-1"/>
      <path d={`M488 0q40-11 96 0t88-2m23 2q38-11 87 0t${i===3?19:95} 0`}/>
    </g>)}
  </g>
</Svg>;

export const WhichDesert: React.FC = () => {
  const f = useCurrentFrame();
  const jump = ramp(f, PUT, IN, 0, 1, Easing.linear);
  const back = ramp(f, ANOTHER, COUNTRY, 0, 1, Easing.linear);
  const hover = Math.max(0, f - COUNTRY);
  const x = 1480 - 720 * jump + 380 * back;
  const foot = 530 - 35 * jump - 225 * Math.sin(Math.PI * jump)
    - 90 * Math.sin(Math.PI * back) + 6 * Math.sin(hover * .14);
  const turn = -24 * Math.sin(Math.PI * jump) + 29 * Math.sin(Math.PI * back) + 9 * Math.sin(hover * .12);
  const tilt = 8 * ramp(f, FAR, THIS) + 2 * Math.sin(Math.PI * ramp(f, THIS, DESERT));
  const lift = ramp(f, CAREFUL, ABOUT) - ramp(f, ABOUT, IT);
  const nod = f < CAREFUL ? 4 * Math.sin(f * .9) : 0;
  const shrug = Math.sin(Math.PI * ramp(f, FAR, THIS, 0, 1, Easing.linear));
  const mark = pop(f, IN - 3);
  return <AbsoluteFill style={{background: '#c9cf9a'}}>
    <Desk/>
    <MapSheet desert={false} tilt={tilt} pin={1}/>
    <MapSheet desert tilt={tilt} pin={1 + .17 * Math.sin(Math.PI * ramp(f, IT, IT + 12))}/>
    <Svg>
      {[SOME, WRITERS, WRITERS + 5].map((at,i) => {
        const scale = pop(f, at) * (1 - ramp(f, PUT - 6, PUT));
        return <g key={at} transform={`translate(${540+i*220} ${i===1?86:136}) rotate(${(i-1)*9}) scale(${scale})`}
          stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-83 0C-83-66 83-66 83 0Q83 39 34 44L15 70 10 46Q-83 51-83 0Z" fill="#fff"/>
          <path d="M-50-12q16-10 37 0t30 0l31-4M-44 12q14-9 32 0t40-2" fill="none"/>
        </g>;
      })}
    </Svg>
    <Person n={f < FAR ? 'arrian_write' : 'arrian_point'} x={250} foot={1040}
      h={560 + nod - 19 * Math.sin(Math.PI * ramp(f, CAREFUL, CAREFUL + 5)) + 22 * lift + 26 * shrug}
      r={-2 * lift - 3 * shrug}/>
    <div style={{position:'absolute', left:x, top:foot-115, transform:'rotate(' + turn + 'deg)'}}>
      <Sticker n="helmet_dry" x={0} foot={115} h={230}/>
      <Svg>
        <text y={-111 - 40 * (1-mark)} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900"
          fontSize={142 * mark} fill={RED} stroke={INK} strokeWidth={8 * mark} paintOrder="stroke">?</text>
      </Svg>
    </div>
  </AbsoluteFill>;
};
