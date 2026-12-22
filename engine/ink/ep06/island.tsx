import React from 'react';
import {edge, ink} from '../puppet';
import {Ship} from './island-ships';
import {Seat} from './island-props';

export {Ship, RowBoat} from './island-ships';
export {BossChair, Campfire, Chest, Silver, Seat, Hold} from './island-props';

export type Time = 'day' | 'evening' | 'night';
type Weather = {time?: Time; frame?: number};

const palette = {
  day: {sky: ink.sky, band: ink.skyShade, water: ink.sea, swell: ink.seaShade, foam: ink.whiteShade,
    sand: ink.ground, sandShade: ink.groundShade, rock: ink.marble, rockShade: ink.marbleShade,
    scrub: ink.bank, leaf: ink.green, leafShade: ink.greenShade, wood: ink.wood, woodShade: ink.woodShade,
    cloth: ink.tent, clothShade: ink.tentShade, trim: ink.red},
  evening: {sky: ink.dusk, band: ink.duskShade, water: ink.duskSea, swell: ink.duskSeaShade, foam: ink.tentShade,
    sand: ink.hill, sandShade: ink.hillShade, rock: ink.tentShade, rockShade: ink.hillShade,
    scrub: ink.green, leaf: ink.greenShade, leafShade: ink.woodShade, wood: ink.hillShade, woodShade: ink.woodShade,
    cloth: ink.dusk, clothShade: ink.hill, trim: ink.redShade},
  night: {sky: ink.nightSky, band: ink.nightShade, water: ink.seaNight, swell: ink.nightSky, foam: ink.blueGreyShade,
    sand: ink.silverShade, sandShade: ink.blueGrey, rock: ink.blueGrey, rockShade: ink.blueGreyShade,
    scrub: ink.blueGreyShade, leaf: ink.seaDeep, leafShade: ink.seaNight, wood: ink.blueGrey, woodShade: ink.blueGreyShade,
    cloth: ink.silverShade, clothShade: ink.blueGreyShade, trim: ink.crimsonShade},
};
type SetPalette = typeof palette[Time];

const stars = [[88,84],[384,115],[560,60],[875,135],[1134,67],[1412,94],[1825,163]];
const waves = [[36,.13,66],[294,.23,82],[520,.10,64],[753,.31,100],[1090,.20,77],
  [1200,.52,116],[1420,.12,76],[1688,.24,98],[1798,.44,68],[83,.61,133],[900,.69,137],[1508,.82,152]];

export const Sea: React.FC<Weather & {horizon?: number}> = ({time = 'day', frame, horizon = 430}) => {
  const c = palette[time];
  const span = 1080-horizon;
  return <g>
    <rect width="1920" height="1080" fill={c.sky}/>
    {time === 'day' && <path d={`M0 ${horizon*.76}Q390 ${horizon*.52} 860 ${horizon*.73}T1920 ${horizon*.65}V${horizon}H0Z`} fill={c.band}/>}
    {time === 'evening' && <>
      <rect width="1920" y={horizon*.52} height={horizon*.48} fill={c.band}/>
      <rect width="1920" y={horizon*.87} height={horizon*.13} fill={ink.hill}/>
      <circle cx="1575" cy={horizon-38} r="55" fill={ink.hair}/>
    </>}
    {time === 'night' && <>
      <rect width="1920" height={horizon*.30} fill={c.band}/>
      <circle cx="1566" cy={horizon*.45} r="51" fill={ink.silver}/>
      <path d={`M1581 ${horizon*.45-49}a51 51 0 0 1 -51 87q53 6 51-87Z`} fill={ink.silverShade}/>
      {stars.map(([sx, sy], i) => <circle key={sx} cx={sx} cy={sy*horizon/430} r={i%2 ? 2.5 : 3.5} fill={ink.silver}/>)}
    </>}
    <rect y={horizon} width="1920" height={span} fill={c.water}/>
    <path d={`M0 ${horizon+span*.46}Q457 ${horizon+span*.38} 865 ${horizon+span*.57}T1920 ${horizon+span*.48}V1080H0Z`} fill={c.swell}/>
    {time === 'night' && [36,65,46,112,86,146,103].map((w,i) =>
      <path key={i} d={`M${1566-w/2+(i%2 ? 15 : -12)} ${horizon+12+i*(.067*span)}h${w}`} stroke={i < 3 ? ink.silverShade : ink.blueGrey} strokeWidth={4+i/2} strokeLinecap="round"/>)}
    <g fill="none" stroke={c.foam} strokeWidth="4" strokeLinecap="round">
      {waves.map(([wx, ratio, width], i) => <path key={wx}
        transform={`translate(${wx+(frame === undefined ? 0 : 12*Math.sin(frame/43+i))} ${horizon+ratio*span})`}
        d={`M0 0q${width/2} -6 ${width} -1`}/>)}
    </g>
  </g>;
};

const Cliff: React.FC<{c: SetPalette; transform?: string}> = ({c, transform}) =>
  <g transform={transform} {...edge} strokeWidth={3}>
    <path d="M-45 618L-24 338L55 289L165 306L224 357L306 370L358 423L425 446L452 499L501 526L476 573L277 627Z" fill={c.rock}/>
    <path d="M165 306L224 357L306 370L287 413L322 453L300 499L371 551L348 606L476 573L501 526L452 499L425 446L358 423L306 370L224 357Z" fill={c.rockShade} stroke="none"/>
    <path d="M-36 351L55 289L165 306L224 357L153 352L106 326L49 333L-23 386ZM238 374L306 370L358 423L307 411ZM376 432L425 446L452 499L414 473Z" fill={c.scrub} stroke="none"/>
    <path d="M71 340L38 396L67 417L43 464M164 359L142 404L164 451M305 416L272 445L288 476M396 472L385 509L419 536" fill="none" stroke={c.rockShade}/>
  </g>;

const Tree: React.FC<{c: SetPalette; x: number; y: number; scale: number; pine?: boolean}> =
({c,x,y,scale,pine}) => <g transform={`translate(${x} ${y}) scale(${scale})`} {...edge} strokeWidth={3}>
  <path d="M-9 2L-4-69L-32-103L-24-108L3-91L23-124L31-119L12-76L11 0Z" fill={c.wood}/>
  {pine ? <>
    <path d="M-75-86Q-62-107-44-111Q-53-137-15-145Q-5-171 37-156Q72-155 73-132Q106-124 100-100Q62-76-75-86Z" fill={c.leaf}/>
    <path d="M55-148Q78-146 73-132Q106-124 100-100Q65-85 9-86Q60-109 55-148Z" fill={c.leafShade} stroke="none"/>
  </> : <>
    <path d="M-86-100Q-91-125-61-135Q-44-149-16-131Q-1-154 28-149Q52-156 64-136Q97-138 98-108Q86-86 45-94Q21-74-9-93Q-37-76-52-90Q-74-82-86-100Z" fill={c.scrub}/>
    <path d="M67-133Q98-136 98-108Q86-86 45-94Q21-74-9-93Q34-96 67-133Z" fill={c.leafShade} stroke="none"/>
  </>}
</g>;

const Tent: React.FC<{c: SetPalette; x: number; y: number; scale: number}> = ({c,x,y,scale}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="102" rx="118" ry="9" fill={c.sandShade}/>
    <g {...edge} strokeWidth={3}>
      <path d="M0 0L65-104L155-88L216 0Z" fill={c.clothShade}/>
      <path d="M0 0L65-104L126 0Z" fill={c.cloth}/>
      <path d="M47 0L66-65L93 0Z" fill={c.woodShade}/>
      <path d="M24-39L42-43L17 0H1ZM85-68L104-55L134 0H119Z" fill={c.trim} stroke="none"/>
      <path d="M65-104L111-67L155-88M155-88L221 3" fill="none" stroke={c.woodShade}/>
    </g>
  </g>;

const Net: React.FC<{c: SetPalette; transform: string}> = ({c, transform}) =>
  <g transform={transform} {...edge} strokeWidth={3}>
    <path d="M0 90V-9M147 90V-6M0 2Q76 20 147 4" fill="none" stroke={c.woodShade}/>
    <path d="M7 6Q70 22 142 8L121 69Q72 89 23 69Z" fill="none" stroke={c.woodShade}/>
    <path d="M12 26Q70 44 135 26M18 47Q70 64 129 48M31 12L44 75M57 16L64 79M83 16L83 79M110 13L102 75" fill="none" stroke={c.clothShade}/>
  </g>;

export const Beach: React.FC<Weather & {ship?: boolean; tents?: boolean}> =
({time = 'day', frame, ship, tents}) => {
  const c = palette[time];
  return <g>
    <Sea time={time} frame={frame} horizon={406}/>
    <Cliff c={c} transform="translate(1700 221) scale(.46)"/>
    {ship && <Ship x={1490} y={510} kind="pirate" scale={.53} frame={frame} time={time} lit={time === 'night'}/>}
    <path d="M0 623Q327 578 607 597Q886 622 1109 593Q1538 527 1920 565V1080H0Z" fill={c.sandShade}/>
    <path d="M0 618Q327 573 607 592Q886 617 1109 588Q1538 522 1920 560" fill="none" stroke={c.foam} strokeWidth="6"/>
    <path d="M0 639Q327 596 607 615Q886 640 1109 611Q1538 551 1920 582V1080H0Z" fill={c.sand}/>
    <path d="M0 884Q164 822 348 847Q165 862 0 925ZM1450 1001Q1685 930 1920 958V997Q1686 961 1450 1001Z" fill={c.sandShade}/>
    <Tree c={c} x={63} y={318} scale={.85} pine/>
    <Tree c={c} x={178} y={340} scale={.62}/>
    <Cliff c={c}/>
    <Tree c={c} x={305} y={397} scale={.64}/>
    <g {...edge}>
      <path d="M0 655V516L73 475L173 490L219 551L203 644Z" fill={c.woodShade}/>
      <path d="M7 642V533L66 510L104 540V642Z" fill={ink.nightShade} stroke="none"/>
      <path d="M114 641L107 533L183 523L206 641Z" fill={c.wood}/>
      <path d="M140 531L151 638M164 528L180 637" fill="none" stroke={c.woodShade} strokeWidth={3}/>
      <path d="M0 503L98 461L199 498L239 553Q122 519 0 555Z" fill={c.cloth}/>
      <path d="M98 461L199 498L239 553L168 534Z" fill={c.clothShade} stroke="none"/>
      <path d="M228 547L222 650" fill="none" stroke={c.woodShade}/>
    </g>
    {tents && <><Tent c={c} x={479} y={623} scale={.92}/><Tent c={c} x={694} y={632} scale={.70}/></>}
    <Net c={c} transform="translate(241 552) rotate(-4)"/>
    <g transform="translate(153 676) scale(.6)">
      <path {...edge} d="M-53-53Q-62-26-48-5Q0 8 48-5Q62-26 53-53Z" fill={c.wood}/>
      <ellipse {...edge} cy="-53" rx="53" ry="11" fill={c.woodShade}/>
      <path d="M-55-29Q0-15 55-29" fill="none" stroke={c.woodShade} strokeWidth={6}/>
    </g>
    {time === 'day' ? <Seat x={403} y={672} scale={.44} kind="crate"/> :
      <path {...edge} d="M359 640L370 631H439L451 639L445 669H359Z" fill={c.wood} strokeWidth={3}/>}
    <g transform="translate(1753 622)" {...edge} strokeWidth={3}>
      <path d="M-78 17L-63-56L-49 17M64 17L74-59L88 17M-60-27H77" fill="none" stroke={c.woodShade}/>
      <path d="M-95-30L63-51L86-61L113-64L117-51L86-43L65-45L-95-24ZM-91-15L60-22L88-30L118-30V-17L89-13L62-16L-91-9Z" fill={c.wood}/>
    </g>
    <path d="M35 748l27-14 31 6 8 11H43ZM1804 790l22-16 35 9 12 14h-54Z" fill={c.rockShade}/>
  </g>;
};

export const BeachClose: React.FC<Weather> = ({time = 'day', frame}) => {
  const c = palette[time];
  return <g>
    <Sea time={time} frame={frame} horizon={580}/>
    <Cliff c={c} transform="translate(1570 405) scale(.59)"/>
    <path d="M0 818Q347 770 686 803Q1070 842 1392 794Q1623 761 1920 786V1080H0Z" fill={c.sandShade}/>
    <path d="M0 812Q347 764 686 797Q1070 836 1392 788Q1623 755 1920 780" fill="none" stroke={c.foam} strokeWidth="6"/>
    <path d="M0 835Q347 787 686 820Q1070 859 1392 811Q1623 778 1920 803V1080H0Z" fill={c.sand}/>
    <path d="M0 991Q279 931 495 952Q226 970 0 1031ZM1473 1018Q1727 947 1920 967V1004Q1740 983 1473 1018Z" fill={c.sandShade}/>
    <path {...edge} d="M53 6L76 5L96 853L69 858Z" fill={c.wood}/>
    <path {...edge} d="M-20 0H818Q679 52 525 97Q234 144-20 228Z" fill={c.cloth}/>
    <path d="M-20 163Q300 111 525 97Q234 144-20 228Z" fill={c.clothShade}/>
    <path d="M0 105Q202 77 388 13" fill="none" stroke={c.clothShade} strokeWidth="5"/>
    <path d="M64 208L11 823" fill="none" stroke={c.woodShade} strokeWidth="4"/>
    <Net c={c} transform="translate(-45 718) scale(1.34)"/>
    <path {...edge} d="M1790 814l31-17 33 4 26 20-50 10Z" fill={c.rock} strokeWidth={3}/>
  </g>;
};

export const Deck: React.FC<Weather & {ship?: 'merchant' | 'pirate' | 'war'}> =
({time = 'day', frame, ship = 'merchant'}) => {
  const c = palette[time];
  return <g>
    <Sea time={time} frame={frame} horizon={473}/>
    <path {...edge} d="M0 745L1920 720V1080H0Z" fill={time === 'day' ? ink.hill : c.sand}/>
    <path d="M0 817L1920 789V819L0 847ZM0 1017L1920 983V998L0 1045Z" fill={c.sandShade}/>
    <path d="M0 810L1920 782M0 898L1920 867M0 1009L1920 972M264 809L288 890M1270 879L1297 983M705 996L745 1080M1524 788L1552 871" fill="none" stroke={c.woodShade} strokeWidth="3"/>
    <g {...edge}>
      <path d="M0 640L1920 613V738L0 774Z" fill={c.wood}/>
      <path d="M0 740L1920 711V738L0 774Z" fill={c.woodShade} stroke="none"/>
      <path d="M0 700L1920 673" fill="none" stroke={c.woodShade} strokeWidth={3}/>
      {[44,376,726,1080,1430,1800].map((x,i) => <path key={x} transform={`translate(${x} ${610-i*4})`} d="M-12-10H14L12 145H-14Z" fill={c.woodShade}/>)}
      <path d="M0 609L1920 583V614L0 641Z" fill={c.wood}/>
      <path d="M596 0H672L664 830Q624 850 582 831Z" fill={c.wood}/>
      <path d="M650 0H672L664 830L639 840Z" fill={c.woodShade} stroke="none"/>
      <path d="M0 0H1102Q970 103 735 132Q410 161 0 130Z" fill={ship === 'war' ? ink.crimson : ship === 'pirate' ? c.trim : c.cloth}/>
      <path d="M0 94Q373 146 735 132Q410 161 0 130Z" fill={ship === 'war' ? ink.crimsonShade : c.clothShade} stroke="none"/>
      <path d="M319 115L159 615M437 137L250 613M657 146L738 605" fill="none" stroke={c.woodShade} strokeWidth={4}/>
      <path d="M579 707Q659 724 669 707M578 718Q659 735 669 718M578 729Q659 746 669 729Q708 769 669 790Q638 803 653 826" fill="none" stroke={c.clothShade} strokeWidth={7}/>
      {ship === 'war' && [123,317,821,1015,1209,1403,1597,1791].map((sx,i) => <g key={sx} transform={`translate(${sx} ${684-i*3})`}>
        <circle r="49" fill={ink.bronzeShade}/><circle r="40" fill={ink.crimson}/>
        <path d="M-25 25Q12 28 27-28A40 40 0 0 1-25 25Z" fill={ink.crimsonShade} stroke="none"/>
        <circle r="13" fill={ink.bronze}/>
      </g>)}
      {ship === 'pirate' && <>
        <Net c={c} transform="translate(1514 627) scale(1.65 1.25)"/>
        {[118,207].map((jx,i) => <g key={jx} transform={`translate(${jx} 811) scale(${1-i*.22})`}>
          <path d="M-15-68Q-54-75-44-43L-27-36M14-68Q52-79 46-46L28-34" fill="none" stroke={c.woodShade}/>
          <path d="M-19-79H19L14-62Q43-41 31-14Q23 6 0 8Q-25 4-33-15Q-45-44-14-62Z" fill={c.trim}/>
          <path d="M10-61Q43-41 31-14Q23 6 0 8Q25-22 10-61Z" fill={c.woodShade} stroke="none"/>
          <ellipse cy="-79" rx="19" ry="5" fill={c.woodShade}/>
        </g>)}
      </>}
    </g>
  </g>;
};
