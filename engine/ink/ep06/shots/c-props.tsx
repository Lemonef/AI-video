import React from 'react';
import {edge, ink} from '../../puppet';

export const Shoes = () => <g {...edge} fill={ink.woodShade}>
  <path d="M-8-5L-15 23Q-41 43-21 50Q-3 48 4 26L4-8Z"/>
  <path d="M4-5L11 28Q4 51 23 52Q39 46 27 26L15-9Z"/>
  <path d="M-16 27l11 7m20-3l12-4" stroke={ink.hill} strokeWidth={3}/>
</g>;

export const Tent: React.FC<{open?: number}> = ({open = 0}) => <g transform="translate(1510 790)">
  <ellipse cx="17" cy="3" rx="271" ry="22" fill={ink.nightShade}/>
  <path {...edge} d="M-244-4L-133-268L93-301L259-14L72 0Z" fill={ink.blueGrey}/>
  <path {...edge} d="M-244-4L-133-268L72 0Z" fill={ink.tentShade}/>
  <path d="M-133-268L72 0L259-14L93-301Z" fill={ink.silverShade}/>
  <path {...edge} d="M-244-4L-133-268L93-301L259-14L72 0L-133-268" fill="none"/>
  <path {...edge} d="M-199-4L-130-200L4-2Z" fill={ink.nightShade}/>
  <path {...edge} d={`M-130-200L${4-125*open}-2L-199-4Q${-180-90*open} ${-85-45*open} -130-200Z`} fill={ink.tent}/>
  <path {...edge} d="M-136-269L-286-5M93-300L287-11M-291-18L-286 1M284-22L287-4" fill="none" strokeWidth={3}/>
</g>;

export const Bed = () => <g {...edge}>
  <path d="M-12-140H13V0H-12ZM245-89H269V0H245Z" fill={ink.woodShade}/>
  <path d="M0-61H257V-26H0Z" fill={ink.wood}/>
  <path d="M5-91Q30-105 86-91L109-62H5Z" fill={ink.marble}/>
</g>;
