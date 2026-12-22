import React from 'react';
import {edge, ink} from './tokens';
import {Shadow, type Point} from './person';

export const Crate: React.FC<{x: number; y: number}> = ({x,y}) =>
  <g transform={`translate(${x} ${y})`}>
    <Shadow rx={153} ry={21}/>
    <path {...edge} fill={ink.wood} d="M-117-76L-90-95H105L124-76V-7L-96 3L-117-13Z"/>
    <path {...edge} fill={ink.woodShade} d="M-117-76L-94-63L-96 3L-117-13Z"/>
    <path {...edge} fill={ink.bronzeShade} d="M-117-76L-90-95H105L124-76L-94-63Z"/>
    <path {...edge} fill="none" d="M-74-44L101-52M-74-19L101-27"/>
  </g>;

export const Suitcase: React.FC<{x?: number; y?: number; scale?: number; handleLift?: number}> =
  ({x=0,y=0,scale=1,handleLift=1}) => <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <Shadow rx={71} ry={12}/>
    <g transform={`translate(0 ${48*(1-Math.max(0,Math.min(1,handleLift)))})`}>
    <path {...edge} fill={ink.tentShade} d="M-33-114V-164H-22V-114ZM22-114V-164H33V-114Z"/>
    <rect {...edge} x="-39" y="-173" width="78" height="15" rx="6" fill={ink.wood}/>
    </g>
    <rect {...edge} x="-57" y="-126" width="114" height="115" rx="20" fill={ink.yellow}/>
    <path fill={ink.yellowShade} d="M-53-105Q-51-118-40-120V-40Q-40-26 49-27Q47-14 31-14H-36Q-54-15-54-33Z"/>
    <path {...edge} fill="none" d="M-24-100V-41M0-102V-39M24-100V-41"/>
    <circle {...edge} cx="-35" cy="-10" r="12" fill={ink.woodShade}/>
    <circle {...edge} cx="35" cy="-10" r="12" fill={ink.woodShade}/>
  </g>;

const chartFeet: Point = [205, 565];

// Midpoint of the turning sheet's lower edge, in chart-local coordinates.
export const flipChartPageEdge = (flip: number, lean = 0): Point => {
  const y = 426 * Math.cos(Math.PI * flip);
  const angle = lean * Math.PI / 180;
  const dy = y - chartFeet[1];
  return [chartFeet[0] - dy * Math.sin(angle), chartFeet[1] + dy * Math.cos(angle)];
};

export const FlipChart: React.FC<{x: number; y: number; flip: number; arrow?: number; lean?: number; children?: React.ReactNode}> =
  ({x,y,flip,arrow=0,lean=0,children}) => {
    const arrowX = 90 + 340*arrow + 25*arrow*arrow;
    const arrowY = 226 - 150*arrow + 77*arrow*arrow;
    const arrowAngle = Math.atan2(-150+154*arrow,340+50*arrow)*180/Math.PI;
    return <g transform={`translate(${x} ${y})`}>
      <Shadow x={205} y={565} rx={265} ry={23}/>
      <g transform={`rotate(${lean} ${chartFeet.join(' ')})`}>
      <path {...edge} fill={ink.wood} d="M74 14H96L42 563H12ZM333 14H354L418 563H382Z"/>
      <path {...edge} fill={ink.woodShade} d="M209 320H229L268 541H245Z"/>
      <path {...edge} fill={ink.tent} d="M32 12H383L407 416H14Z"/>
      <path fill={ink.tentShade} d="M35 32H57L39 412H18Z"/>
      {children ?? <>
      <path {...edge} fill={ink.skyShade} d="M32 15H188C165 52 220 84 189 117S204 166 175 200S137 250 157 279S129 316 153 343S169 383 159 416H14Z"/>
      <path fill={ink.bank} d="M260 57q35 14 55-5l27 17-20 28-49 5-28-19ZM245 344q38-31 72-3l37-5-8 24-70 16Z"/>
      </>}
      <path {...edge} fill={ink.wood} d="M4 411H412V437H4Z"/>
      {children == null && arrow > 0 && <g stroke={ink.red} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M90 226 Q${90+170*arrow} ${226-75*arrow} ${arrowX} ${arrowY}`} fill="none" strokeWidth="23"/>
        <path d="M-27-26L7 0L-28 26L-18 0Z" fill={ink.red} strokeWidth="6"
          transform={`translate(${arrowX} ${arrowY}) rotate(${arrowAngle}) scale(${Math.min(1,arrow*5)})`}/>
      </g>}
      {flip < 1 && <g transform={`scale(1 ${Math.cos(Math.PI*flip)})`}>
        <path {...edge} fill={flip < .5 ? ink.tent : ink.tentShade} d="M32 12H384L405 414Q202 438 15 414Z"/>
        <path fill={ink.tentShade} d="M19 388Q215 411 401 388L403 411Q220 435 17 411Z"/>
      </g>}
      <rect {...edge} x="16" y="-9" width="383" height="38" rx="18" fill={ink.tent}/>
      <ellipse {...edge} cx="23" cy="10" rx="13" ry="19" fill={ink.wood}/>
      </g>
    </g>;
  };
