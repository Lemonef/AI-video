import React from 'react';
import {edge, ink, Shadow} from '../puppet';

type Placement = {x: number; y: number; scale?: number};

export const BossChair: React.FC<Placement & {part?: 'all' | 'back' | 'front'}> =
({x, y, scale = 1, part = 'all'}) => <g transform={`translate(${x} ${y}) scale(${scale})`}>
  {part !== 'front' && <>
    <Shadow rx={142} ry={13}/>
    <g {...edge}>
      <path d="M-109-6L-118-235L-98-246L-81-110H84L96-252L116-246L111-9L95-2L82-85H-81L-93-3Z" fill={ink.woodShade}/>
      <path d="M-74-262L-119-292L-107-251L-126-216L-72-231Q-6-193 69-223Q103-236 122-265Q83-305 39-307L11-329L-9-303Q-47-297-74-262Z" fill={ink.wood}/>
      <path d="M-72-249Q18-222 102-257L122-265Q92-223 49-217Q-21-201-72-231L-126-216Z" fill={ink.woodShade} stroke="none"/>
      <path d="M56-285Q36-266 54-242M-8-264Q9-271 22-265" fill="none" stroke={ink.woodShade} strokeWidth={4}/>
      <circle cx="82" cy="-271" r="6" fill={ink.outline} stroke="none"/>
      <path d="M-116-93L107-98L115-76L-113-69Z" fill={ink.wood}/>
      <path d="M-101-92Q-104-112-84-112L88-114Q102-113 106-92L102-84L-96-83Z" fill={ink.red}/>
      <path d="M-100-92L105-95L102-84L-96-83Z" fill={ink.redShade} stroke="none"/>
    </g>
  </>}
  {part !== 'back' && <g {...edge} fill={ink.wood}>
    <path d="M-110 0L-115-129H-97L-92-9ZM102-3L97-128H116L118 1Z"/>
    <path d="M-125-136H-70L-75-121L-119-119ZM70-136H125L120-120L75-122Z"/>
    <path d="M-119-124L-75-125M76-126L119-124" fill="none" stroke={ink.woodShade} strokeWidth={3}/>
  </g>}
</g>;

export const Seat: React.FC<Placement & {kind?: 'log' | 'crate' | 'barrel'}> =
({x, y, scale = 1, kind = 'log'}) => <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <Shadow rx={115} ry={12}/>
  <g {...edge}>
    {kind === 'log' && <>
      <path d="M-88-91L81-91L88-1L-83 2Q-112-12-111-48Q-109-76-88-91Z" fill={ink.woodShade}/>
      <path d="M-91-85L69-86L64-58L-108-49Q-108-74-91-85Z" fill={ink.wood} stroke="none"/>
      <ellipse cx="80" cy="-45" rx="28" ry="46" fill={ink.hill}/>
      <path d="M82-67Q98-57 88-36Q80-24 73-39Q69-51 78-55" fill="none" stroke={ink.hillShade} strokeWidth={3}/>
    </>}
    {kind === 'crate' && <>
      <path d="M-99-76L-80-91H101L114-70L102-1H-99Z" fill={ink.wood}/>
      <path d="M80-75L101-91L114-70L102-1H80Z" fill={ink.woodShade}/>
      <path d="M-98-73H80M-97-50H78M-97-25H78" fill="none" stroke={ink.woodShade} strokeWidth={3}/>
      <path d="M-79-73L-62-73L-61-3H-80ZM61-73H78V-3H60Z" fill={ink.hillShade} strokeWidth={3}/>
    </>}
    {kind === 'barrel' && <>
      <path d="M-83-77Q-103-40-78-7Q0 14 78-7Q103-40 83-77Z" fill={ink.wood}/>
      <path d="M44-78H83Q103-40 78-7L46 1Q60-43 44-78Z" fill={ink.woodShade} stroke="none"/>
      <path d="M-89-61Q0-39 89-61M-89-26Q0-4 89-26" fill="none" stroke={ink.bronzeShade} strokeWidth={8}/>
      <ellipse cy="-77" rx="83" ry="14" fill={ink.hillShade}/>
    </>}
  </g>
</g>;

export const Campfire: React.FC<Placement & {frame: number}> =
({x, y, scale = 1, frame}) => {
  const flicker = Math.sin(frame / 4) * 11;
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse rx="107" ry="19" fill={ink.shadow}/>
    <g {...edge}>
      <path d="M-79-27L65-13L79-3L65 11L-83-7Z" fill={ink.woodShade}/>
      <path d="M-62 9L-72-10L64-40L77-21L-51 15Z" fill={ink.wood}/>
      <ellipse cx="-61" cy="3" rx="13" ry="11" fill={ink.hillShade}/>
      <ellipse cx="68" cy="0" rx="12" ry="11" fill={ink.hillShade}/>
      <path d={`M-51-24Q-77-54-39-96Q-45-65-21-66Q-22-101 ${6+flicker}-149Q2-112 25-95Q44-82 43-63Q55-70 59-88Q83-37 38-20Q-10-3-51-24Z`} fill={ink.fire}/>
      <path d={`M-25-23Q-47-40-20-64Q-10-49 0-59Q12-74 ${10+flicker/2}-94Q48-67 34-38Q23-16-25-23Z`} fill={ink.yellow} stroke="none"/>
    </g>
  </g>;
};

const Coin: React.FC<{x: number; y: number; angle?: number}> = ({x, y, angle = 0}) =>
  <g transform={`translate(${x} ${y}) rotate(${angle})`} {...edge} strokeWidth={2.5}>
    <ellipse cy="3" rx="15" ry="8" fill={ink.silverShade}/>
    <ellipse rx="15" ry="8" fill={ink.silver}/>
    <path d="M-8 0Q-3-5 5-4" stroke={ink.white} fill="none"/>
  </g>;

const Glint: React.FC<{x: number; y: number}> = ({x, y}) =>
  <path transform={`translate(${x} ${y})`} d="M-10 0H10M0-12V12" stroke={ink.white} strokeWidth={3} strokeLinecap="round"/>;

export const Chest: React.FC<Placement & {open?: number; full?: boolean}> =
({x, y, scale = 1, open = 0, full = true}) => {
  const lift = Math.max(0, Math.min(1, open));
  const top = -104-67*lift;
  const bottom = -63-48*lift;
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <Shadow rx={121} ry={13}/>
    <g {...edge}>
      <path d="M-105-59L-84-91H91L111-59L96-6L-105-7Z" fill={ink.woodShade}/>
      <path d={`M-105 ${bottom}Q-109 ${top} -83 ${top}H85Q109 ${top} 111 ${bottom}Z`} fill={ink.wood}/>
      <path d={`M-82 ${top}H-66L-68 ${bottom}H-86ZM64 ${top}H80L88 ${bottom}H69Z`} fill={ink.blueGrey}/>
      {lift > 0 && <path d={`M-88 ${bottom}H91L91-87L-84-87Z`} fill={ink.woodShade}/>}
      {lift > 0 && full && <g transform={`translate(0 ${18*(1-lift)})`}>
        {[-74,-50,-25,1,27,52,77,-34,-8,18,45].map((cx, i) => <Coin key={i} x={cx} y={i < 7 ? -70 : -86} angle={i%2 ? -19 : 17}/>)}
      </g>}
      <path d="M-105-59H111L96-6H-105Z" fill={ink.wood}/>
      <path d="M83-59H111L96-6H79Z" fill={ink.woodShade} stroke="none"/>
      <path d="M-104-30H99" stroke={ink.woodShade} strokeWidth={3}/>
      <path d="M-86-59H-68V-7H-86ZM68-59H85L81-6H64Z" fill={ink.blueGrey}/>
      <path d="M-13-65H14V-41H-13Z" fill={ink.bronze}/>
      <circle cx="0" cy="-52" r="3" fill={ink.outline} stroke="none"/>
    </g>
    {lift > .45 && full && <><Glint x={-38} y={-92}/><Glint x={59} y={-78}/></>}
  </g>;
};

const Cup: React.FC = () => <g {...edge}>
  <path d="M6-48Q-20-50-19-32Q-17-20 3-25M42-48Q68-50 65-34Q64-23 44-25" fill="none" stroke={ink.silverShade}/>
  <path d="M0-53H49Q46-27 30-20V-9L43-3V4H4V-3L19-9V-20Q3-26 0-53Z" fill={ink.silver}/>
  <path d="M34-49H46Q40-28 29-22L26-10L36-4H22L23-24Q35-35 34-49Z" fill={ink.silverShade} stroke="none"/>
  <ellipse cx="24.5" cy="-53" rx="24.5" ry="6" fill={ink.silverShade}/>
</g>;

export const Silver: React.FC<Placement> = ({x, y, scale = 1}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <Shadow rx={163} ry={15}/>
    <path {...edge} d="M-155-6Q-129-37-97-34Q-77-61-45-51Q-11-73 17-50Q55-57 75-37Q119-48 153-10Q105 6-155-6Z" fill={ink.silverShade}/>
    <g transform="translate(43 -42) rotate(22) scale(1.25)"><Cup/></g>
    <g transform="translate(-114 -24) rotate(-34)"><Cup/></g>
    {[-130,-102,-70,-40,-8,25,55,82,112,138,-62,-36,-12,21,53,108,-44,-15,15].map((cx,i) =>
      <Coin key={i} x={cx} y={i < 10 ? -8-(i%3)*4 : i < 16 ? -28 : -47} angle={i%2 ? -18 : 21}/>)}
    <Glint x={-53} y={-47}/><Glint x={12} y={-29}/><Glint x={107} y={-42}/>
  </g>;

export const Hold: React.FC<{item: 'cup' | 'knife' | 'scroll' | 'bread' | 'fish' | 'coin' | 'spoon' | 'tray' | 'lantern' | 'drumstick'}> = ({item}) => {
  switch (item) {
    case 'cup': return <g transform="translate(17 30) rotate(-90)"><Cup/></g>;
    case 'knife': return <g {...edge}><path d="M17-7L94-13Q89 6 21 13L16 6Z" fill={ink.silver}/><path d="M23 6L86-5Q70 7 21 13Z" fill={ink.silverShade} stroke="none"/><rect x="-21" y="-7" width="43" height="14" rx="5" fill={ink.woodShade}/><path d="M21-14V16" stroke={ink.bronze}/></g>;
    case 'scroll': return <g {...edge}><path d="M-19-12Q26-24 64-15L67 24Q29 17-19 21Z" fill={ink.tent}/><path d="M-13 12Q30 6 65 15L67 24Q29 17-19 21Z" fill={ink.tentShade} stroke="none"/><ellipse cx="-18" cy="4" rx="8" ry="17" fill={ink.tentShade}/><path d="M12-16L16 18" stroke={ink.redShade}/></g>;
    case 'bread': return <g {...edge}><path d="M-14-4Q13-27 52-24Q81-21 71 3Q49 27-3 19Q-18 15-14-4Z" fill={ink.hill}/><path d="M-13 8Q37 18 71-2L71 3Q49 27-3 19Q-13 16-13 8Z" fill={ink.hillShade} stroke="none"/><path d="M15-15l9 11m12-18 9 13m11-13 8 11" stroke={ink.tent} strokeWidth={3}/></g>;
    case 'fish': return <g {...edge}><path d="M11 0L-22-19L-17 0L-22 17L11 8Q57 39 91 1Q57-36 11 0Z" fill={ink.sea}/><path d="M11 8Q51 19 91 1Q57 39 11 8Z" fill={ink.seaDeep} stroke="none"/><path d="M66-9Q61 1 68 11M36-3L48 4L34 10" fill="none" stroke={ink.seaDeep} strokeWidth={3}/><circle cx="77" cy="-3" r="3.5" fill={ink.outline} stroke="none"/></g>;
    case 'coin': return <><Coin x={14} y={0} angle={70}/><Glint x={26} y={-10}/></>;
    case 'spoon': return <g {...edge}><path d="M-20-4L51-5Q61-20 77-13Q95-5 81 10Q67 21 51 5L-20 5Z" fill={ink.wood}/><path d="M65-7Q77-12 82-5Q78 7 65 7Z" fill={ink.woodShade} stroke="none"/></g>;
    case 'tray': return <g {...edge}><ellipse cx="17" cy="2" rx="60" ry="15" fill={ink.bronzeShade}/><ellipse cx="17" cy="-4" rx="60" ry="13" fill={ink.bronze}/><path d="M-27-4Q16-13 58-6" stroke={ink.tentShade} strokeWidth={3} fill="none"/></g>;
    case 'lantern': return <g {...edge}><path d="M-16 23Q-16-12 0-9Q13-9 15 23" fill="none"/><path d="M-23 29L0 15L22 29Z" fill={ink.bronze}/><path d="M-17 29H17L13 61H-13Z" fill={ink.yellow}/><path d="M9 32L6 59H13L17 32Z" fill={ink.fire} stroke="none"/><path d="M-18 61H18" stroke={ink.bronzeShade}/></g>;
    case 'drumstick': return <g {...edge}><path d="M23-7L-11-5Q-24-18-29-5Q-33 2-24 4Q-29 15-18 17Q-12 16-10 8L25 6Z" fill={ink.marble}/><path d="M15-12Q28-11 35-23Q50-36 70-25Q89-13 82 7Q78 27 56 27Q40 26 32 15L16 9Z" fill={ink.bronze}/><path d="M17 2Q51 24 80 13Q74 30 55 27Q41 25 32 15L16 9Z" fill={ink.bronzeShade} stroke="none"/></g>;
  }
};
