import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, INK, Marker, Svg, pop, ramp, t} from '../../compositions/BuildCardProof';
import {Ghost, Person} from './people';

const STORY = t(0.78);
const ONLY = t(1.76);
const TELLS = t(2.28);
const NOBODY = t(2.98);
const CAN = t(3.26);
const CHECK = t(3.50);
const IT = t(3.72);
const WOOD = '#a77244';
const CHAIRS = [1080, 1300, 1520, 1740];

export const OneWitness: React.FC = () => {
  const f = useCurrentFrame();
  const sweep = ramp(f, NOBODY, CAN);
  const lightX = 560 + sweep * 850;
  const rock = Math.sin(f * 0.14) * 1.1;
  const gesture = f >= STORY && f < STORY + 12 ? Math.sin((f - STORY) / 12 * Math.PI) * -4 : 0;
  const bubble = Math.min(1.06, pop(f, TELLS));
  const flicker = f >= CAN && f < IT && (Math.floor((f - CAN) / 3) % 2 === 0);
  const web = ramp(f, CHECK, IT, 0, 1);

  return <AbsoluteFill style={{background: '#7a4a2e', overflow: 'hidden'}}>
    {f >= ONLY && <Svg>
      <path d={`M${lightX - 28} 30 L${lightX + 28} 30 L${lightX + 425} 820 L${lightX - 425} 820 Z`} fill="#f7e5aa" opacity={0.68}/>
      <ellipse cx={lightX} cy={810} rx={425} ry={26} fill="#f7e5aa"/>
    </Svg>}

    {/* The vacant seats are present before the light finds them. */}
    <Svg>
      <g stroke={INK} strokeWidth={8} strokeLinejoin="round" fill={WOOD}>
        {CHAIRS.map((x) => <g key={x}>
          <path d={`M${x - 67} 698 V580 Q${x} 544 ${x + 67} 580 V698 Z`}/>
          <path d={`M${x - 43} 590 V672 M${x} 581 V672 M${x + 43} 590 V672`} fill="none" strokeWidth={5}/>
          <path d={`M${x - 76} 714 L${x - 62} 818 M${x + 76} 714 L${x + 62} 818`} fill="none" strokeWidth={16}/>
          <path d={`M${x - 86} 692 H${x + 86} V721 H${x - 86} Z`} fill="#c18b55"/>
        </g>)}
        <rect x={1000} y={466} width={826} height={90} rx={8} fill="#e5c28b"/>
      </g>
    </Svg>
    <At x={1413} y={511}><Marker size={66}>OTHER WITNESSES</Marker></At>

    {flicker && <Ghost id="one-witness-absence" n="you_refuse" person x={1520} foot={810} w={180} h={240}/>}

    <Person n="nearchus" x={560} foot={800} h={560} r={rock + gesture}/>
    <Svg>
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <path d="M360 656 H760 L744 826 H376 Z" fill={WOOD}/>
        <path d="M350 640 H770 V674 H350 Z" fill="#c18b55"/>
        <path d="M398 686 H722 V805 H398 Z" fill="#e5c28b"/>
      </g>
    </Svg>
    <At x={560} y={746}><Marker size={80}>NEARCHUS</Marker></At>

    {f >= TELLS && <div style={{position: 'absolute', inset: 0, transformOrigin: '850px 370px', transform: `scale(${bubble})`}}>
      <Svg><path d="M900 100 H1320 Q1360 100 1360 140 V370 Q1360 410 1320 410 H980 L805 485 L866 405 Q830 395 830 360 V150 Q830 100 900 100 Z" fill="white" stroke={INK} strokeWidth={9} strokeLinejoin="round"/></Svg>
      <Person n="alex_proud" x={1095} foot={385} h={260}/>
    </div>}

    {/* A strand, rather than a drawn spider, punctuates the empty row. */}
    {f >= CHECK && <Svg>
      <g transform={`translate(${Math.sin(f * 0.08) * 2} 0)`} fill="none" stroke="#ead9b8" strokeWidth={3} strokeLinecap="round">
        <path d={`M1792 557 V${557 + 100 * web}`}/>
        <path d={`M1792 557 L${1792 - 42 * web} ${557 + 49 * web} M1792 557 L${1792 + 30 * web} ${557 + 58 * web}`}/>
        <path d={`M${1792 - 22 * web} ${557 + 26 * web} Q1792 ${557 + 39 * web} ${1792 + 16 * web} ${557 + 30 * web} M${1792 - 36 * web} ${557 + 43 * web} Q1792 ${557 + 62 * web} ${1792 + 26 * web} ${557 + 50 * web}`}/>
      </g>
    </Svg>}

    <Svg>
      <g fill="#4c2c20" stroke={INK} strokeWidth={10}>
        <path d="M0 839 H1920 V1080 H0 Z"/>
        {[85, 300, 515, 730, 945, 1160, 1375, 1590, 1805].map((x) => <path key={x} d={`M${x} 844 V1080`} fill="none" strokeWidth={7}/>)}
        <path d="M0 820 H1920 V863 H0 Z" fill="#633a26"/>
      </g>
    </Svg>
  </AbsoluteFill>;
};
