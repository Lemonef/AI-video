import React from 'react';
import {edge, ink} from '../puppet';

type Time = 'day' | 'evening' | 'night';
type ShipKind = 'merchant' | 'pirate' | 'war';

// Evening and night change every tone of the hull and sail, like the rest of the set.
const tones: Record<Time, Partial<Record<keyof typeof ink, string>>> = {
  day: {},
  evening: {wood: ink.woodShade, woodShade: ink.darkHairShade, bronze: ink.bronzeShade, tent: ink.dusk, tentShade: ink.duskShade},
  night: {wood: ink.blueGreyShade, woodShade: ink.nightShade, bronze: ink.blueGrey, tent: ink.silverShade, tentShade: ink.blueGrey,
    red: ink.crimson, redShade: ink.crimsonShade, crimson: ink.crimsonShade, crimsonShade: ink.nightShade, marble: ink.silver},
};

export const Ship: React.FC<{x: number; y: number; scale?: number; kind: ShipKind; facing?: 1 | -1; frame?: number; lit?: boolean; sail?: number; time?: Time}> =
({x, y, scale = 1, kind, facing = 1, frame, lit, sail = 1, time = 'day'}) => {
  const tone = {...ink, ...tones[time]};
  const merchant = kind === 'merchant';
  const war = kind === 'war';
  const bob = frame === undefined ? 0 : 5 * Math.sin(frame / 29 + x / 530);
  const reef = Math.max(0, Math.min(1, sail));
  const yard = merchant ? 171 : war ? 193 : 158;
  const mastTop = merchant ? -373 : -333;
  const hull = merchant
    ? 'M-405-113Q-444-188-408-223Q-381-245-368-218Q-408-222-378-164Q-337-90-211-87L282-87Q358-92 410-135Q394-48 311-9Q142 65-162 37Q-338 29-405-113Z'
    : 'M-425-83Q-458-119-444-158Q-425-116-379-100Q-227-69 123-76L327-85Q372-91 400-132Q410-91 384-53L367-9Q192 29-211 20Q-366 19-425-83Z';
  return <g transform={`translate(${x} ${y+bob}) scale(${scale*facing} ${scale})`}>
    <g {...edge}>
      <path d={`M-323-91L-63 ${mastTop+9}L325-93M-199-82L-${yard} ${mastTop+29}M236-82L${yard} ${mastTop+29}`} fill="none" stroke={tone.tentShade} strokeWidth={3}/>
      <path d={`M-66-66L-62 ${mastTop}q9-9 18 0L-40-66Z`} fill={tone.wood}/>
      <path d={`M-${yard+17} ${mastTop+25}l${2*yard+34} 10`} stroke={tone.woodShade} strokeWidth={7}/>
      {reef > 0 && <g transform={`translate(0 ${mastTop+26}) scale(1 ${reef})`}>
        <path d={`M-${yard} 0L${yard} 9Q${yard-47} 97 ${yard-15} 203Q0 245 -${yard+12} 205Q-${yard-39} 104 -${yard} 0Z`} fill={merchant ? tone.tent : war ? tone.crimson : tone.redShade}/>
        <path d={`M${yard} 9Q${yard-47} 97 ${yard-15} 203Q${yard-65} 224 ${yard-105} 224Q${yard-65} 136 ${yard} 9Z`} fill={merchant ? tone.tentShade : war ? tone.crimsonShade : tone.crimsonShade} stroke="none"/>
        {merchant && <path d="M-54 12Q-77 109-69 217" fill="none" stroke={tone.tentShade} strokeWidth={3}/>}
        {kind === 'pirate' && <path d="M-130 61l62 9-10 57-65-6ZM38 151l52-13 11 49-57 14Z" fill={tone.red} stroke={tone.crimsonShade} strokeWidth={3}/>}
      </g>}
      <path d={hull} fill={tone.wood}/>
      <path d={merchant ? 'M-390-90Q-261 57 118 16Q333-7 410-135Q395-46 311-9Q142 65-162 37Q-330 29-390-90Z' : 'M-410-64Q-250 13 133-16Q332-25 384-53L367-9Q192 29-211 20Q-366 19-410-64Z'} fill={tone.woodShade} stroke="none"/>
      <path d={merchant ? 'M-402-108Q-290-49-171-51L227-52Q325-55 391-107' : 'M-425-83Q-295-43-152-46L264-48Q337-51 396-91'} fill="none" stroke={war ? tone.crimson : tone.bronze} strokeWidth={4}/>
      {war && <path d="M334-20Q391-29 417-44L408-22L451-28L438-9L384 12L347 9Z" fill={tone.bronze}/>}
      {!merchant && <g transform="translate(335 -64)">
        <path d="M-29 1Q-3-22 24-5Q9 14-21 6Z" fill={tone.marble} strokeWidth={3}/>
        <circle cx="5" cy="-3" r="6" fill={tone.outline} stroke="none"/>
      </g>}
      {!merchant && Array.from({length: war ? 10 : 8}, (_, index) => {
        const ox = -300 + index * (war ? 58 : 70);
        return <g key={index} transform={`translate(${ox} -43)`} strokeWidth={3}>
          {war && <path d="M10 21L56 81l-10 8-43-65Z" fill={tone.woodShade}/>}
          <path d="M0 0L52 65l-12 9L-6 4Z" fill={tone.bronze}/>
        </g>;
      })}
      {lit && [-257, 235].map(lx => <g key={lx} transform={`translate(${lx} -69)`}>
        <circle r="39" cy="16" fill={tone.dusk} fillOpacity={.55} stroke="none"/>
        <path d="M0-22V-4M-12 4L0-5 12 4Z" fill={tone.woodShade} strokeWidth={3}/>
        <path d="M-10 5H10L8 24H-8Z" fill={tone.yellow} strokeWidth={3}/>
      </g>)}
    </g>
  </g>;
};

export const RowBoat: React.FC<{x: number; y: number; scale?: number; frame?: number; children?: React.ReactNode}> =
({x, y, scale = 1, frame, children}) => <g transform={`translate(${x} ${y+(frame === undefined ? 0 : 4*Math.sin(frame/24+x/510))}) scale(${scale})`}>
  <path {...edge} d="M-151-36Q-68-87 66-69Q121-64 151-44L105-9H-108Z" fill={ink.woodShade}/>
  <path {...edge} d="M-104-43L97-47" stroke={ink.wood} strokeWidth={8}/>
  {children}
  <path {...edge} d="M-151-36Q0-8 151-44Q118 16 64 21Q-111 40-151-36Z" fill={ink.wood}/>
  <path d="M-131-11Q18 21 133-17Q107 19 64 21Q-88 37-131-11Z" fill={ink.woodShade}/>
  <path {...edge} d="M82-28L136 38l-13 9-48-70Z" fill={ink.bronze} strokeWidth={3}/>
</g>;
