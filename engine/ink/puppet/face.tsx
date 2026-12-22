import React from 'react';
import {random} from 'remotion';
import {edge, ink} from './tokens';

export type Mouth = 'closed' | 'narrow' | 'small' | 'wide' | 'round';
export type Extra = 'crest' | 'bandage' | 'beard' | 'scarf' | 'sleepy';
export type Face = 'proud' | 'eager' | 'tired' | 'question' | 'smug' | 'angry' | 'sad' | 'joy' | 'shock' | 'hopeful' | 'calm' | 'cold' | 'scared' | 'laugh';
export type ClosedEye = 'left' | 'right' | 'both';
export type Gaze = readonly [x: number, y: number];
const mouths: Record<Mouth, string> = {
  closed: 'M-10 25 Q0 26 11 24',
  narrow: 'M-12 24 Q0 18 12 23 Q4 31 -12 27Z',
  small: 'M-8 24 C-8 15 10 15 10 24 C10 34 -8 34 -8 24Z',
  wide: 'M-19 22 C-13 11 15 11 19 22 C20 37 -19 37 -19 22Z',
  round: 'M-11 24 C-11 6 12 6 12 24 C12 42 -11 42 -11 24Z',
};

export const Helmet: React.FC = () =>
  <g>
      <path {...edge} fill={ink.red} d="M-42-52Q-31-84 2-86Q25-87 41-68Q8-72 4-47Z"/>
      <path {...edge} fill={ink.bronze} d="M-62-23Q-58-64-9-68Q42-71 60-32L32-26L27-40L-28-36L-33-18Z"/>
      <path fill={ink.bronzeShade} d="M-59-25Q-46-47-25-51L-29-36L-34-21Z"/>
    </g>;

const expressions = {
  eager: {brows: ['M-10-18Q0-30 10-18','M-10-18Q0-30 10-18'], mouth: 'M-19 18Q0 42 19 18'},
  smug: {brows: ['M-9-11Q0-15 9-12','M-10-16Q0-24 9-16'], mouth: 'M-13 25Q3 33 14 20'},
  angry: {brows: ['M-10-20L10-11','M-10-11L10-20'], mouth: 'M-12 29Q0 17 12 29'},
  sad: {brows: ['M-10-10Q0-12 10-19','M-10-19Q0-12 10-10'], mouth: 'M-11 28Q0 18 11 28'},
  joy: {brows: ['M-9-16Q0-23 9-16','M-9-16Q0-23 9-16'], mouth: 'M-16 20Q0 38 16 20'},
  shock: {brows: ['M-11-19Q0-28 11-19','M-11-19Q0-28 11-19'], mouth: 'M-7 24a7 9 0 1 0 14 0a7 9 0 1 0-14 0'},
  calm: {brows: ['M-9-13H9','M-9-13H9'], mouth: 'M-7 24Q0 29 8 23'},
  cold: {brows: ['M-10-8H10','M-10-8H10'], mouth: 'M-11 25H11'},
  scared: {brows: ['M-10-16L9-24','M-9-24L10-16'], mouth: 'M-10 27Q-6 20-1 25T10 24'},
  laugh: {brows: ['M-9-15Q0-22 9-15','M-9-15Q0-22 9-15'], mouth: 'M-20 18Q0 24 20 17Q17 41 0 41Q-14 40-20 18Z'},
  hopeful: {brows: ['M-10-15Q0-23 9-17','M-9-17Q0-23 10-15'], mouth: 'M-10 23Q0 32 10 23'},
};
const isNewFace = (face: Face): face is keyof typeof expressions => face in expressions;
const clamp = (value: number) => Math.max(-1, Math.min(1, value));

export const Head: React.FC<{
  king?: boolean; extras?: readonly Extra[]; face?: Face; mouth?: Mouth;
  brow?: number; frame: number; seed: string; gaze?: Gaze; tears?: number;
  headBack?: React.ReactNode; headTop?: React.ReactNode; headFront?: React.ReactNode;
  eyeScale?: number; smugBrows?: readonly [string, string]; closedEye?: ClosedEye; fromBehind?: boolean; hideFace?: boolean;
  greyBeard?: boolean; helmet?: boolean; laurel?: boolean;
}> = ({king=false, extras=[], face='tired', mouth='closed', brow=0, frame, seed,
  gaze=[0,0], tears=0, greyBeard=false, helmet=false, laurel=false,headBack,headTop,headFront,eyeScale=1,smugBrows,closedEye,fromBehind=false,hideFace=false}) => {
  const cycle = 92 + Math.floor(random(seed + ':interval') * 83);
  const blink = (frame + Math.floor(random(seed + ':offset') * cycle)) % cycle < 3;
  const sleepy = face === 'tired' || face === 'question' || (!isNewFace(face) && extras.includes('sleepy'));
  const shift = king ? 13 : -5;
  const expression = isNewFace(face) ? expressions[face] : undefined;
  const brows = face === 'smug' && smugBrows ? smugBrows : expression?.brows;
  const tearLength = Math.min(1, tears);
  return <g>
    {headBack}
    {king && <g>
      <path {...edge} fill={ink.hairShade} d="M-57 30Q-77 37-76 17Q-91 9-79-8Q-88-28-69-39Q-70-59-48-65Q-40-85-19-76Q-4-94 16-81Q38-86 48-65Q68-64 67-43L42-24Z"/>
      <path fill={ink.hair} d="M-72-17Q-76-30-65-38Q-66-58-46-60Q-37-81-19-70Q-4-88 15-76Q35-82 44-61Q62-60 62-44L-63-3Z"/>
    </g>}
    <circle r="59" fill={ink.white} {...edge}/>
    <path fill={ink.whiteShade} d="M-55-12Q-46 51 28 50A56 56 0 0 1-55-12Z"/>
    {king && <path {...edge} fill={ink.white} d="M-59-21Q-33-76 39-59Q51-55 53-44Q-14-63-56-9Q-61-11-59-21Z"/>}
    {extras.includes('scarf') && <path {...edge} fill={ink.redShade} d="M-58-13Q-55-60 0-61Q46-60 57-31Q14-41-19-30L-47-22L-58 16L-73 35L-78 24Z"/>}
    {extras.includes('bandage') && <path {...edge} fill={ink.tent} d="M-58-28Q-5-28 47-46L56-31Q4-9-59-12Z"/>}
    {(helmet || extras.includes('crest')) && <Helmet/>}
    {laurel && <g>
      <path {...edge} fill={ink.greenShade} d="M-57-24Q-15-61 55-43L58-33Q-7-47-55-14Z"/>
      <path {...edge} fill={ink.green} d="M-33-33Q-46-43-40-51Q-27-51-23-37Q-32-52-19-59Q-7-55-11-41Q-14-54 1-61Q11-53 4-43Q10-58 25-55Q29-46 15-41Z"/>
    </g>}
    {!fromBehind && (greyBeard || extras.includes('beard')) && <path {...edge} fill={greyBeard ? ink.stoneShade : ink.woodShade} d="M-54 13Q-34 47-18 37Q0 47 19 37Q39 46 54 13Q48 58 12 67Q-25 68-46 45Z"/>}
    {headTop}
    {!fromBehind && !hideFace && <g transform={`translate(${shift + 9*clamp(gaze[0])} ${7*clamp(gaze[1])})`}>
      {[-17, 17].map((x, i) => <g key={x} transform={`translate(${x} 0)`}>
        <path {...edge} fill="none" d={brows?.[i] ?? (i === 1 && face === 'question'
          ? `M-10 ${-12 - 12 * brow} Q0 ${-15 - 18 * brow} 11 ${-13 - 11 * brow}`
          : sleepy ? 'M-10 -8 L10 -8' : 'M-8 -14 Q0 -19 8 -16')}/>
        {(closedEye === 'both' || closedEye === (i === 0 ? 'left' : 'right') || (blink && face !== 'laugh')) ? <path {...edge} fill="none" d="M-6 1H6"/>
          : (face === 'joy' || face === 'laugh') ? <path {...edge} fill="none" d="M-6 1Q0-8 6 1"/>
          : <ellipse cy={sleepy ? 0 : -1} rx={eyeScale * (face === 'shock' || face === 'scared' ? 7 : face === 'eager' ? 6 : 5)}
              ry={eyeScale * (face === 'shock' || face === 'scared' ? 9 : face === 'eager' ? 7.5 : face === 'cold' ? 2.5 : sleepy || face === 'smug' ? 4 : 6)} fill={ink.outline}/>}
        {tears > 0 && <path fill="none" stroke={ink.skyShade} strokeWidth="4"
          strokeLinecap="round" vectorEffect="non-scaling-stroke"
          d={`M0 7 Q${(i ? 1 : -1)*8*tearLength} ${7+10*tearLength} ${(i ? 1 : -1)*4*tearLength} ${7+26*tearLength}`}/>}
      </g>)}
      <path {...edge} fill={mouth === 'closed' && face !== 'shock' && face !== 'laugh' ? 'none' : ink.outline}
        d={(face === 'laugh' || mouth === 'closed') && expression ? expression.mouth : mouths[mouth]}
        transform={face === 'proud' ? 'rotate(-9 0 24)' : undefined}/>
    </g>}
    {!fromBehind && !hideFace && headFront}
  </g>;
};
