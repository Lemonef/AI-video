import {random} from 'remotion';
import React from 'react';
import {edge, ink, Shadow} from '../../puppet';

const fine = {...edge, strokeWidth: 3};

export const Riverbank: React.FC<{frame: number; horizon: number; shore: number}> =
  ({frame, horizon, shore}) => <>
    <rect width="1920" height="1080" fill={ink.sky}/>
    <path fill={ink.skyShade} d={`M0 ${horizon-70}Q613 ${horizon-100} 1064 ${horizon-46}T1920 ${horizon-68}V1080H0Z`}/>
    <path fill={ink.bank} d={`M0 ${horizon-14}Q270 ${horizon-75} 670 ${horizon-32}T1420 ${horizon-45}Q1650 ${horizon-78} 1920 ${horizon-35}V1080H0Z`}/>
    <path fill={ink.bankShade} d={`M0 ${horizon+15}Q350 ${horizon-31} 740 ${horizon-4}T1450 ${horizon-14}Q1690 ${horizon-47} 1920 ${horizon-15}V1080H0Z`}/>
    <path fill={ink.river} d={`M0 ${horizon+41}Q345 ${horizon-8} 700 ${horizon+22}T1450 ${horizon+16}Q1720 ${horizon-15} 1920 ${horizon+10}V1080H0Z`}/>
    {Array.from({length: 11}, (_, index) => {
      const depth = .12 + .07 * index;
      const x = (index * 463 % 1780) - 100 + 24 * Math.sin(frame/23 + index);
      const y = horizon + (shore-horizon) * depth;
      return <path key={index} fill={ink.whiteShade} transform={`translate(${x} ${y}) scale(${.35+depth} ${.35+depth})`}
        d="M0 4Q185-13 425 1Q245 0 133 12Q65 14 0 4Z"/>;
    })}
    <path fill={ink.groundShade} d={`M0 ${shore}Q395 ${shore-75} 820 ${shore-18}T1500 ${shore-15}Q1720 ${shore-37} 1920 ${shore-66}V1080H0Z`}/>
    <path fill={ink.ground} d={`M0 ${shore+21}Q395 ${shore-54} 820 ${shore+4}T1500 ${shore+6}Q1720 ${shore-16} 1920 ${shore-43}V1080H0Z`}/>
  </>;

export const Crocodile: React.FC<{frame: number; blink: number}> = ({frame, blink}) =>
  <g transform={`translate(${1220 + 24*Math.sin(frame/39)} 584)`}>
    <path fill={ink.riverShade} d="M-250 20Q-45 5 130 18Q11 42-250 20Z"/>
    <path {...edge} fill={ink.green} d="M-219 12Q-223-28-184-24Q-163-24-153-11L-52-6Q-57-41-32-43Q-7-46 0-20Q13-51 35-44Q56-39 54-11Q85-7 99 12Q0 26-219 12Z"/>
    <path fill={ink.greenShade} d="M-212 11Q-5 2 91 11Q5 21-212 11Z"/>
    <ellipse cx="-203" cy="-7" rx="5" ry="6" fill={ink.outline}/>
    <ellipse cx="-180" cy="-7" rx="6" ry="7" fill={ink.outline}/>
    <path {...edge} stroke={ink.whiteShade} fill="none"
      d="M-288 14Q-260 6-226 11M-197 34Q-138 42-88 35M80 30Q119 31 163 19"/>
    {[-29, 28].map((x) => <g key={x} transform={`translate(${x} -23) scale(1 ${1-.9*blink})`}>
      <ellipse {...edge} cx="0" cy="0" rx="13" ry="13" fill={ink.yellow}/>
      <ellipse rx="4" ry="9" cx="-3" fill={ink.outline}/>
    </g>)}
  </g>;

export const MiniSoldier: React.FC<{phase: number; king?: boolean; fallen?: number}> =
  ({phase, king, fallen = 0}) => {
    const foot = (offset: number) => {
      const cycle = (phase+offset)%1;
      const step = (cycle%.5)*2;
      const swing = cycle >= .5;
      return {
        x: 12*(1-fallen)*(swing ? -Math.cos(Math.PI*step) : 1-2*step),
        y: swing ? -6*(1-fallen)*Math.sin(Math.PI*step) : 0,
      };
    };
    const left = king ? {x:0,y:0} : foot(0);
    const right = king ? {x:0,y:0} : foot(.5);
    const stride = Math.sin(phase*Math.PI*2)*12*(1-fallen);
    return <>
      <Shadow x={fallen*27} rx={27+fallen*32} ry={5}/>
      <g transform={`translate(0 ${-3*Math.abs(Math.sin(phase*Math.PI*2))*(1-fallen)}) rotate(${88*fallen} 0 -7)`}>
        {king && <path {...fine} fill={ink.red} d="M-11-71Q-25-50-26-25L12-29L11-70Z"/>}
        <path {...fine} fill="none" d={`M-6-33L${-6+left.x*.5} ${-16+left.y*.5}L${-9+left.x} ${left.y}h-5
          M7-33L${8+right.x*.5} ${-18+right.y*.5}L${11+right.x} ${right.y}h6`}/>
        <path {...fine} fill={king ? ink.bronze : ink.green} d="M-11-71Q0-76 11-69L16-31H-15Z"/>
        <path fill={king ? ink.bronzeShade : ink.greenShade} d="M-10-68L-2-71L-6-33H-13Z"/>
        <path {...fine} fill="none" d={`M9-64L${18+stride*.25} -54L${king ? 41 : 16+stride*.55} ${king ? -62 : -40}`}/>
        <circle cx={king ? 41 : 16+stride*.55} cy={king ? -62 : -40} r="3.5" fill={ink.outline}/>
        <circle {...fine} cx="5" cy="-85" r="18" fill={ink.white}/>
        <path fill={ink.whiteShade} d="M-11-86Q-6-68 17-75A17 17 0 0 1-11-86Z"/>
        {king && <path {...fine} fill={ink.hair} d="M-12-82Q-24-96-8-103Q6-111 20-96Q1-99-12-82Z"/>}
        <ellipse cx="14" cy="-84" rx="2.3" ry="1.5" fill={ink.outline}/>
      </g>
    </>;
  };

export const CalendarSheet: React.FC<{number: number; peel: number}> = ({number, peel}) =>
  <g transform={`translate(${1514 + peel*244} ${206 - peel*104 + peel*peel*175})
    rotate(${peel*46}) scale(${1-.48*peel} 1)`}>
    <path {...edge} fill={ink.white} d="M-157-67H155V136L119 163H-157Z"/>
    <path {...edge} fill={ink.whiteShade} d="M119 163V136H155Z"/>
    <path {...edge} fill={ink.red} d="M-157-67H155V-20H-157Z"/>
    <path fill={ink.redShade} d="M-154-32H152V-23H-154Z"/>
    <path {...edge} fill="none" d="M-86-80v25M87-80v25"/>
    <text y="109" textAnchor="middle" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive"
      fontWeight="900" fontSize="122" fill={ink.outline}>{number}</text>
  </g>;

const Coin: React.FC<{x: number; y: number; angle: number}> = ({x,y,angle}) =>
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path {...edge} fill={ink.yellowShade} d="M-29-3H29V6C29 22-29 22-29 6Z"/>
    <ellipse {...edge} cy="-3" rx="29" ry="11" fill={ink.yellow}/>
  </g>;

const Coins: React.FC = () => <>
  <ellipse cx="204" cy="326" rx="153" ry="19" fill={ink.tentShade}/>
  {Array.from({length: 6}, (_, row) => Array.from({length: 6-row}, (_, column) =>
    <Coin key={`${row}:${column}`} x={75+row*23+column*51} y={311-row*26+(column%2)*6}
      angle={(row*7+column*13)%23-11}/>))}
  <Coin x={297} y={317} angle={-16}/><Coin x={108} y={327} angle={13}/>
</>;

const Warriors: React.FC = () => <>
  <ellipse cx="215" cy="376" rx="150" ry="13" fill={ink.tentShade}/>
  <path {...edge} fill="none" d="M153 296L134 344L126 376h-15m96-80 19 48 9 32h17"/>
  <path {...edge} fill={ink.bronze} d="M150 250H210L225 305H135Z"/>
  <path {...edge} fill={ink.white}
    d="M147 159Q113 150 96 172Q79 191 83 234L71 255L91 268Q121 258 121 230L133 208L146 252Q173 268 215 250L228 208L247 225Q268 239 293 213L305 190L290 175L267 200L247 173Q232 149 209 158Z"/>
  <path fill={ink.whiteShade} d="M122 199L144 187L156 243Q169 253 210 246L214 250Q174 262 148 249L133 208L118 231Q113 253 92 263L78 255Q103 241 106 218Z"/>
  <path {...edge} fill="none" d="M147 185Q152 209 176 200Q194 210 214 187M174 202v23M299 128v226"/>
  <path {...edge} fill={ink.blueGrey} d="M287 130L299 71L313 130Z"/>
  <circle cx="299" cy="196" r="9" fill={ink.outline}/>
  <circle {...edge} cx="179" cy="127" r="32" fill={ink.white}/>
  <path fill={ink.whiteShade} d="M151 126Q157 155 201 146Q175 173 154 145Z"/>
  <path {...edge} fill={ink.bronze} d="M145 121Q146 89 177 88Q209 89 213 118L197 119L190 110L166 113L161 123Z"/>
  <path {...fine} fill="none" d="M167 129l7 3m18-4-8 4m-8 12q5-3 10-1"/>
  <g transform="translate(333 345)">
    <circle {...fine} cy="-31" r="13" fill={ink.white}/>
    <path {...fine} fill="none" d="M0-18V9L-7 27M0 9l8 18M0-12l-13 11m13-11L13-3"/>
    <circle cx="-13" cy="-1" r="2.4" fill={ink.outline}/>
    <circle cx="13" cy="-3" r="2.4" fill={ink.outline}/>
  </g>
</>;

const Elephant: React.FC<{x: number; y: number; scale: number; reverse?: boolean; overhang?: boolean; sway?: number}> =
  ({x,y,scale,reverse,overhang,sway=0}) => <g transform={`translate(${x} ${y}) scale(${reverse ? -scale : scale} ${scale})`}>
    <path {...edge} fill={ink.blueGrey} d={`M-59 11Q-76-38-45-53Q-11-76 26-49Q51-58 65-36
      Q76-23 71 0Q72 ${overhang ? 64+sway : 30} ${overhang ? 95 : 94} ${overhang ? 58+sway : 16}
      L${overhang ? 99 : 97} ${overhang ? 70+sway : 28}
      Q63 ${overhang ? 91+sway : 50} 58 12L46 12L40 38H24V14H-21L-27 38H-44V6Z`}/>
    <path fill={ink.blueGreyShade} d="M-60-26Q-50-4-23-1L26 0L24 11H-23L-29 35H-41V3Q-55 0-60-26Z"/>
    <path {...fine} fill={ink.blueGreyShade} d="M34-42Q9-56 10-24Q12 2 30-7Q42-15 34-42Z"/>
    <circle cx="54" cy="-27" r="3.5" fill={ink.outline}/>
    <path {...fine} fill="none" d="M-62-20Q-70 0-73 7"/>
  </g>;

export const ChartArt: React.FC<{page: number; herd: number; frame: number}> = ({page, herd, frame}) => {
  if (page < 0) return null;
  if (page === 0) return <Coins/>;
  if (page === 1) return <Warriors/>;
  if (herd === 1) return <Elephant x={182} y={234} scale={1.83}/>;
  if (herd === 2) return <><Elephant x={132} y={220} scale={1.14}/><Elephant x={272} y={282} scale={1.14}/></>;
  const positions = herd === 4
    ? [[90,116],[298,147],[142,292],[330,339]]
    : [[48,68],[169,88],[272,59],[379,104],[96,159],[209,174],[318,143],
       [30,225],[148,242],[251,221],[91,312],[217,306],[357,345],[36,390],[162,375],[282,399]];
  return <>
    {positions.map(([x,y],i) => {
      const seed = `herd:${herd}:${i}`;
      return <Elephant key={seed} x={x+26*(random(seed+'x')-.5)} y={y+34*(random(seed+'y')-.5)}
        reverse={random(seed+'dir') < .45} scale={(herd === 4 ? .9 : .53)+.29*random(seed+'size')}/>;
    })}
    {herd > 4 && <Elephant x={344} y={280} scale={1.04} overhang sway={6*Math.sin(frame/5)}/>}
  </>;
};
