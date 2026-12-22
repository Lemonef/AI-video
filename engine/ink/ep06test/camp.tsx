import React from 'react';
import {ink} from '../puppet';

const Elephant: React.FC<{x: number; y: number; scale: number}> = ({x,y,scale}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`} fill={ink.bankShade}>
    <path d="M-21 7Q-27-18-8-22Q8-26 20-15Q31-18 35-8Q37 7 43 3L43 10Q31 16 27 2L21 3L19 17H13V4L-10 4L-13 17H-19Z"/>
    <path fill={ink.hillShade} d="M17-12Q27-14 25-4Q23 2 17-2Z"/>
  </g>;

const Tent: React.FC<{x: number; y: number; scale: number; striped?: boolean}> =
  ({x,y,scale,striped}) => <g transform={`translate(${x} ${y}) scale(${scale})`}
    stroke={ink.woodShade} strokeWidth="3" strokeLinejoin="round">
    <ellipse cx="114" cy="2" rx="143" ry="12" fill={ink.groundShade} stroke="none"/>
    <path fill={ink.tentShade} d="M94-170L222-136L281 0H153Z"/>
    <path fill={ink.tent} d="M-13 0L13-95L94-170L172-91L193 0Z"/>
    {striped && <path fill={ink.red} stroke="none" d="M38-118L94-170L64-99L28 0H1ZM95-166L129-133L157-85L183 0H151L118-96Z"/>}
    <path fill={ink.woodShade} d="M67 0L95-89L126 0Z"/>
    <path fill={ink.tentShade} stroke="none" d="M67-1L95-86L86-1Z"/>
    <path fill="none" d="M13-95H172M94-170L191-71L249-24"/>
  </g>;

export const Camp: React.FC<{portrait?: boolean}> = ({portrait}) => <g>
  <rect width="1920" height="1080" fill={ink.sky}/>
  <path fill={ink.skyShade} d="M0 290Q280 269 616 310T1320 304T1920 270V1080H0Z"/>
  <g transform={portrait ? 'translate(0 405)' : undefined}>
    <path fill={ink.bank} d="M0 397Q206 349 450 379Q743 418 953 370Q1086 335 1294 377T1920 341V520H0Z"/>
    <path fill={ink.bankShade} d="M0 408Q229 380 450 404Q734 437 946 392Q1135 363 1294 399T1920 365V510H0Z"/>
    <Elephant x={104} y={385} scale={.69}/><Elephant x={160} y={383} scale={.81}/>
    <Elephant x={213} y={392} scale={.51}/>
    <path fill={ink.river} d="M0 420Q313 404 474 427Q692 460 935 418Q1148 392 1328 410L1920 388V668H0Z"/>
    <path fill={ink.riverShade} d="M0 447Q201 439 343 449Q190 455 0 458ZM31 499Q258 480 458 501Q241 494 31 510Z"/>
    <path fill={ink.hill} d="M0 570Q232 515 421 468Q628 401 831 425Q1100 446 1284 425Q1531 365 1920 421V724H0Z"/>
    <path fill={ink.hillShade} d="M0 582Q290 540 449 494Q666 444 795 458Q567 479 470 531Q276 595 0 616Z"/>
    <path fill={ink.ground} d="M0 608Q218 583 424 599Q633 620 878 577Q1386 509 1920 553V1080H0Z"/>
    <path fill={ink.groundShade} d="M0 785Q245 737 366 758Q227 784 0 845ZM1447 899Q1628 858 1920 871V904Q1640 883 1447 899Z"/>
    <Tent x={65} y={portrait ? 642 : 678} scale={.87} striped/>
    <Tent x={345} y={portrait ? 589 : 607} scale={.43}/>
    <Tent x={1450} y={607} scale={.64} striped/>
    <Tent x={1725} y={portrait ? 643 : 668} scale={.96}/>
    <g transform="translate(385 661)" stroke={ink.woodShade} strokeWidth="4" strokeLinejoin="round">
      <path d="M-36-21L5-111L45-21M-23-63H34" fill="none"/>
      <path d="M-26-32Q-25-11 4-10Q33-10 35-32Z" fill={ink.woodShade}/>
      <ellipse cx="4" cy="-32" rx="31" ry="5" fill={ink.wood}/>
      <path fill={ink.red} stroke="none" d="M-14 5Q-14-3-3-9Q-4 1 4 0Q11-4 10-8Q20-3 17 6Z"/>
    </g>
    <g transform="translate(1120 555)" stroke={ink.woodShade} strokeWidth="5">
      <path d="M0 0V-170" fill="none"/>
      <path fill={ink.red} d="M2-161Q37-171 69-161L60-111Q36-122 2-111Z"/>
      <path fill="none" d="M85 41L125-68M105 43L121-68M145 42L118-68"/>
      <path fill={ink.bronze} strokeWidth="3" d="M118-67L127-88L131-67ZM110-64L113-87L123-66ZM126-65L139-83L138-63Z"/>
    </g>
  </g>
</g>;
