import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, INK, Marker, PAPER, Pic, RED, Svg, YELLOW, pop, ramp, slam, t} from '../compositions/BuildCardProof';
import {beatAt} from './kit';

// Word offsets from vo/words.json, relative to the beat, not the cut.
const useBeat = (beat: Parameters<typeof beatAt>[0], cut: number) =>
  useCurrentFrame() + t(cut) - beatAt(beat);
const line = {stroke: INK, strokeWidth: 12, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export const Shield = ({fade = 0}: {fade?: number}) => <g {...line}>
  <circle r="139" fill="white" stroke="#c5bcae"/>
  <g opacity={1-fade}>
    <circle r="139" fill="#dca54f"/>
    <circle r="111" fill={RED} strokeWidth="7"/>
    {Array.from({length:8}, (_,i) => <path key={i} transform={`rotate(${45*i})`}
      d="M-14 -17L0 -99L14 -17Z" fill={PAPER} stroke="none"/>)}
    <circle r="24" fill={YELLOW} strokeWidth="7"/>
  </g>
</g>;

const Ranks = ({f}: {f: number}) => <AbsoluteFill style={{background:'white'}}>
  <Svg>{[-3,-2,-1,0,1,2,3].map(i => {
    const x = 960 + i*338;
    const show = Math.abs(i) <= 1 ? 1 : ramp(f,t(2)+Math.abs(i)*4,t(2)+Math.abs(i)*4+8);
    const zoom = 1 + .86*(1-ramp(f,t(1.24),t(3.1)));
    return <g key={i} transform={`translate(${960+(x-960)*zoom} 575) scale(${show*zoom})`}>
      <Shield fade={Math.abs(i) === 2 ? 0 : ramp(f,t(4.76),t(5.32))}/>
    </g>;
  })}</Svg>
  {f>=t(3.36) && (f<t(4.76)
    ? <At x={960} y={215} s={.8+.2*pop(f,t(3.36))}><Marker size={288} color={RED}>MANY</Marker></At>
    : <At x={960} y={225}><Marker size={175} color={RED}>FEW</Marker></At>)}
  <At x={960} y={875} s={pop(f,t(3.9))}><Marker size={130}>{f<t(4.76)?'SET OUT':'LEFT'}</Marker></At>
</AbsoluteFill>;
const Many = () => <Ranks f={useBeat('b26',146.9)}/>;
const Few = () => <Ranks f={useBeat('b26',150.4)}/>;

const Door = () => <g {...line}>
  <path fill="#ad693b" d="M190 1100V80H1730V1100H1620V186H300V1100Z"/>
  <path d="M120 60H1800V155H120Z" fill="#da9851"/>
  <path d="M180 1070H1740" />
</g>;

const Family = () => {
  const f = useBeat('b26',153.2);
  return <AbsoluteFill style={{background:PAPER}}>
    <Svg><Door/>
      {[490,810,1130].map((x,i) => {
        const turn = ramp(f,t(i===2?8.16:7.3),t(i===2?8.16:7.3)+8);
        return <g key={x} transform={`translate(${x} ${i===0?410:465})`} {...line}>
          <path d={i===0?'M0 100V385L-78 570M0 385L78 570':'M0 100V340L-70 515M0 340L70 515'} fill="none" strokeWidth="21"/>
          <path d="M-113 293Q-87 158 0 157Q87 158 113 293" fill="none" strokeWidth="19"/>
          <path fill={['#78979a','#c48a53',RED][i]} d={i===0?'M-66 114H66L83 361H-83Z':'M-48 118H48L109 380H-109Z'}/>
          {i!==0 && <circle cx="-62" cy="-97" r="48" fill={i===1?'#aaa6a1':INK}/>}
          <circle r="125" fill="white"/>
          <path d="M-117 -44Q-87 -153 32 -122Q106 -103 121 -31Q17 -40 -16 -79Q-55 -39 -117 -44Z" fill={i===2?INK:'#aaa6a1'} strokeWidth="7"/>
          <g transform={`translate(${(1-turn)*(i===0?44:-44)} 0)`} fill={INK} strokeWidth="4">
            <circle cx="-35" cy="9" r="10"/><circle cx="35" cy="9" r="10"/>
            <path d="M-22 61Q0 76 22 61" fill="none" strokeWidth="8"/>
            {i===0 && <path d="M-58 44Q0 19 58 44L45 57H-45Z" fill="#aaa6a1"/>}
          </g>
        </g>;
      })}
    </Svg>
    <At x={1430} y={770} sx={f<t(8.96)?1:-1}><Pic n="kid_stick" h={420}/></At>
  </AbsoluteFill>;
};

const Applause = () => {
  const f = useBeat('b27',158.8);
  const gap = 410*(1-ramp(f,t(.56),t(.9))) + 530*ramp(f,t(1.98),t(2.34));
  return <AbsoluteFill style={{background:'white'}}><Svg>
    <g transform="translate(960 540)" {...line}>
      <circle r="353" fill={PAPER}/>
      <circle cx="-123" cy="-24" r="25"/><circle cx="123" cy="-24" r="25"/>
      <path d="M-61 151Q0 113 61 151" fill="none"/>
      <path transform={`translate(124 24) scale(${pop(f,t(2.34))})`} d="M0 0Q-91 128 0 132Q91 128 0 0Z" fill="#5cbcdc"/>
      {[-1,1].map(side=><g key={side} transform={`scale(${side} 1) translate(${gap+7} 0)`}>
        <path fill="#f3bf89" d="M120 600V260Q0 191 0 40V-313A40 40 0 0 1 80 -313V-114V-390A40 40 0 0 1 160 -390V-114V-350A40 40 0 0 1 240 -350V-114V-265A40 40 0 0 1 320 -265V32L383 -61Q445 -127 465 -49L346 189L276 256V600"/>
        <path fill={RED} d="M83 600V320H312V600"/>
        {f>=t(.9)&&f<t(1.22)&&<path stroke={RED} strokeWidth="25" d="M350 -355L460 -464M402 -267L570 -317"/>}
      </g>)}
    </g>
  </Svg></AbsoluteFill>;
};

const Tip = () => <path {...line} fill={RED} d="M-135 -54H-44V-135L151 0L-44 135V54H-135Z"/>;
const Ford = () => <g {...line}>
  <path fill="#85cbdc" d="M1520 -20Q1770 310 1560 600T1510 1120H1810Q1680 901 1840 648T1820 -20Z"/>
  {[1540,1660,1780].map((x,i)=><ellipse key={x} cx={x} cy={562-i*6} rx="47" ry="32" fill="#ccb693" strokeWidth="8"/>)}
</g>;
const Advance = () => {
  const f = useBeat('b28',164.8);
  const x = 245+1035*ramp(f,t(3.42),t(4.68));
  return <AbsoluteFill style={{background:'white'}}><Svg>
    <Ford/>
    <circle cx="377" cy={275-95*ramp(f,t(3.1),t(3.64))} r="110" fill={YELLOW} {...line}/>
    <path d="M110 277H645V402H110" fill="white"/><path d="M110 277H645" {...line}/>
    <path d={`M135 560H${x}`} stroke={RED} strokeWidth="49" strokeDasharray="41 26"/>
    <g transform={`translate(${x} 560)`}><Tip/></g>
  </Svg><At x={960} y={853} s={pop(f,t(3.86))}><Marker size={175}>ANYWAY</Marker></At></AbsoluteFill>;
};
const Fork = () => {
  const f = useBeat('b28',167.6);
  const back = ramp(f,t(6.94),t(7.9));
  return <AbsoluteFill style={{background:PAPER}}><Svg>
    <Ford/>
    <path d="M135 560H1190" stroke={RED} strokeWidth="49" strokeDasharray="41 26"/>
    <g transform="translate(1280 560)"><Tip/></g>
    <g opacity={ramp(f,t(6.54),t(6.94))}>
      <path d="M952 560Q965 845 652 845H260L340 768M260 845L340 922" {...line} fill="none" strokeWidth="34"/>
      {[0,1,2].map(i=><g key={i} transform={`translate(${1240-i*228-275*back} ${968}) scale(.58)`} {...line}>
        <circle r="139" fill="#a3a4a4"/><circle r="101" fill="#d5d5d5"/><circle r="32" fill="#858585"/>
      </g>)}
    </g>
  </Svg><At x={392} y={265} s={pop(f,t(7.12))} r={-5}><Marker size={215}>HOME</Marker></At></AbsoluteFill>;
};
const Enemies = () => {
  const f = useBeat('b28',170.8);
  return <AbsoluteFill style={{background:'#ebc891'}}><Svg>
    <Door/>
    <g transform="translate(960 605)">
      <g transform={`scale(${.8+.2*pop(f,t(9.38))})`}><Tip/></g>
      {Array.from({length:10},(_,i)=><g key={i} {...line} opacity={ramp(f,t(9.98),t(10.32))}
        transform={`rotate(${i*36}) translate(${260-60*ramp(f,t(10.7),t(11.1))} 0)`}>
        <path d="M96 0H175" strokeWidth="25"/>
        <path d="M0 0L117 -44L96 0L117 44Z" fill="#91969c"/>
      </g>)}
    </g>
  </Svg></AbsoluteFill>;
};

// The creases concertina inward on "now", then the paper collapses on "sulking".
const Persia = () => {
  const f = useBeat('b30',179.3);
  const land = t(5.1);
  const fold = ramp(f,t(4.2),t(4.76));
  const down = ramp(f,t(4.54),land-6);
  const drop = Math.max(0, (f-land+6)/6);
  const y = f<land ? 425+115*drop*drop : 540-32*Math.sin(Math.PI*Math.min(1,(f-land)/8));
  return <AbsoluteFill style={{background:'#db942e',overflow:'hidden'}}>
    <Svg><g transform={`translate(960 540) scale(${1-.91*fold} ${1-.89*down})`} {...line}>
      <defs><g id="conquest">
        <path fill={PAPER} d="M-1010 -520L-480 -460L0 -540L480 -460L1010 -520V520L480 460L0 540L-480 460L-1010 520Z"/>
        <path fill="#77b9c3" d="M-1000 -500L-620 -465L-550 -340L-780 -282L-813 -128L-940 -185L-1000 -70ZM-240 490L-327 327L-233 209L-32 336L233 367L420 465L0 540ZM-127 -520L40 -530L129 -323L72 -264L-34 -290Z"/>
        <path fill={RED} d="M-903 -248L-707 -310L-496 -290L-289 -412L-133 -284L-51 -227L176 -280L289 -400L521 -378L595 -272L816 -251L717 -49L846 72L755 293L573 247L439 393L243 313L-26 289L-217 136L-411 208L-511 119L-657 349L-844 378L-796 97L-651 5L-828 -52Z"/>
        {[-480,0,480].map(x=><path key={x} d={`M${x} -460V460`} strokeDasharray="18 22" opacity=".36" strokeWidth="7"/>)}
        <path d="M-692 221Q-428 -189 114 -173T632 -175" stroke={YELLOW} strokeWidth="25" strokeDasharray="34 22" opacity={ramp(f,t(.24),t(.72))} fill="none"/>
      </g></defs>
      {down<1 && [-960,-480,0,480].map((x,i) => {
        const rise = (i%2 ? 1 : -1)*fold*182;
        return <g key={x} transform={`translate(${x} ${rise/2}) skewY(${-Math.atan(rise/480)*180/Math.PI}) translate(${-x} 0)`}>
          <clipPath id={`panel${i}`}><rect x={x} y="-560" width="481" height="1120"/></clipPath>
          <g clipPath={`url(#panel${i})`}>
            <use href="#conquest"/>
            {i%2===0 && <rect x={x} y="-460" width="480" height="920" stroke="none" fill={INK} opacity={.28*fold}/>}
          </g>
        </g>;
      })}
    </g></Svg>
    {fold<1 && f>=t(.72) && <At x={960} y={560} s={slam(f,t(.72),1.3)*(1-fold)}>
      <Marker size={264} color={PAPER} line={19}>PERSIA</Marker>
    </At>}
    {f>=land-6 && <Svg><g transform={`translate(960 ${y}) scale(${2.55+4.65*ramp(f,land+6,land+17)})`} {...line} strokeWidth="6">
      <path d="M-131 62H131M-103 62L-27 -61H36L105 62Z" fill="#ae4a2d"/>
      <path d="M-103 62L-27 -61L42 62Z" fill={PAPER}/>
      <path d="M-27 -56V62M-36 24L-18 35M-18 24L-36 35" fill="none"/>
    </g></Svg>}
  </AbsoluteFill>;
};

export const cards: Record<string, React.FC> = {Many, Few, Family, Applause, Advance, Fork, Enemies, Persia};
