import React from 'react';
import {edge, ink} from '../puppet';

type Furniture = {x: number; y: number; scale?: number};

/** Anchored at the feet, with the seat at y = -91 * scale. */
export const Throne: React.FC<Furniture> = ({x,y,scale=1}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cy="2" rx="151" ry="18" fill={ink.marbleShade}/>
    <path {...edge} fill={ink.bronzeShade} d="M-109-89H111L129-3H92L65-61H-65L-91-3H-129Z"/>
    <path {...edge} fill={ink.bronze} d="M-107-91V-354Q-107-378-83-378H83Q107-378 107-354V-91Z"/>
    <path {...edge} fill={ink.crimson} d="M-82-108V-346Q0-369 82-346V-108Z"/>
    <path fill={ink.crimsonShade} d="M58-353L82-346V-108H58Z"/>
    <path {...edge} fill={ink.bronze} d="M-128-159H-99V-96H99V-159H128V-72H-128Z"/>
    <path {...edge} fill={ink.crimson} d="M-101-91Q0-104 101-91V-75H-101Z"/>
    <circle {...edge} cx="-115" cy="-158" r="17" fill={ink.yellowShade}/>
    <circle {...edge} cx="115" cy="-158" r="17" fill={ink.yellowShade}/>
  </g>;

/** Anchored at the floor centre, 620 px wide with the top at y = -170 * scale. */
export const Desk: React.FC<Furniture> = ({x,y,scale=1}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cy="4" rx="301" ry="24" fill={ink.shadow}/>
    {[-251,251].map(leg => <g key={leg} transform={`translate(${leg} 0)`}>
      <path {...edge} fill={ink.woodShade} d="M-28-132H28L19-40Q35-24 27-6H-34Q-44-27-25-42Z"/>
      <path {...edge} fill={ink.bronze} d="M-33-6Q-40-24-22-24Q-15-37-4-24Q9-32 16-20Q32-20 27-6Z"/>
    </g>)}
    <path {...edge} fill={ink.wood} d="M-291-149H291V-57H-291Z"/>
    <path {...edge} fill={ink.woodShade} d="M-266-131H266V-77H-266Z"/>
    <path fill={ink.wood} d="M-252-123H243L227-86H-252Z"/>
    <circle {...edge} cy="-101" r="9" fill={ink.bronze}/>
    <path {...edge} fill={ink.wood} d="M-310-170H310V-147H-310Z"/>
    <path fill={ink.bronzeShade} d="M-302-166H300V-159H-302Z"/>
  </g>;

/** Anchored at the floor centre, with the seat at y = -91 * scale. */
export const Couch: React.FC<Furniture & {facing?: 1 | -1}> = ({x,y,scale=1,facing=1}) =>
  <g transform={`translate(${x} ${y}) scale(${scale*facing} ${scale})`}>
    <ellipse cy="4" rx="219" ry="18" fill={ink.shadow}/>
    <path {...edge} fill={ink.bronzeShade} d="M-188-75H184L170-1H145L136-53H-141L-154-1H-178Z"/>
    <path {...edge} fill={ink.wood} d="M-215-183Q-160-178-148-104H207V-63H-205Z"/>
    <path {...edge} fill={ink.crimson} d="M-195-156Q-172-162-157-115L-146-92H199V-76H-185Z"/>
    <path fill={ink.crimsonShade} d="M-185-84H199V-76H-185Z"/>
    <path fill="none" stroke={ink.yellowShade} strokeWidth="6" d="M-202-174Q-169-166-153-108H203"/>
  </g>;
