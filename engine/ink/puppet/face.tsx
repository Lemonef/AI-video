import React from 'react';
import {random} from 'remotion';
import {edge, ink} from './tokens';

export type Mouth = 'closed' | 'narrow' | 'small' | 'wide' | 'round';
export type Extra = 'crest' | 'bandage' | 'beard' | 'scarf' | 'sleepy';
export type Face = 'proud' | 'eager' | 'tired' | 'question';
const mouths: Record<Mouth, string> = {
  closed: 'M-10 25 Q0 26 11 24',
  narrow: 'M-12 24 Q0 18 12 23 Q4 31 -12 27Z',
  small: 'M-8 24 C-8 15 10 15 10 24 C10 34 -8 34 -8 24Z',
  wide: 'M-19 22 C-13 11 15 11 19 22 C20 37 -19 37 -19 22Z',
  round: 'M-11 24 C-11 6 12 6 12 24 C12 42 -11 42 -11 24Z',
};

export const Head: React.FC<{
  king: boolean; extras: readonly Extra[]; face: Face; mouth: Mouth;
  brow: number; frame: number; seed: string;
}> = ({king, extras, face, mouth, brow, frame, seed}) => {
  const cycle = 92 + Math.floor(random(seed + ':interval') * 83);
  const blink = (frame + Math.floor(random(seed + ':offset') * cycle)) % cycle < 3;
  const sleepy = face === 'tired' || face === 'question' || extras.includes('sleepy');
  const shift = king ? 13 : -5;
  return <g>
    {king && <g>
      <path {...edge} fill={ink.hairShade} d="M-57 30Q-77 37-76 17Q-91 9-79-8Q-88-28-69-39Q-70-59-48-65Q-40-85-19-76Q-4-94 16-81Q38-86 48-65Q68-64 67-43L42-24Z"/>
      <path fill={ink.hair} d="M-72-17Q-76-30-65-38Q-66-58-46-60Q-37-81-19-70Q-4-88 15-76Q35-82 44-61Q62-60 62-44L-63-3Z"/>
    </g>}
    <circle r="59" fill={ink.white} {...edge}/>
    <path fill={ink.whiteShade} d="M-55-12Q-46 51 28 50A56 56 0 0 1-55-12Z"/>
    {king && <path {...edge} fill={ink.white} d="M-59-21Q-33-76 39-59Q51-55 53-44Q-14-63-56-9Q-61-11-59-21Z"/>}
    {extras.includes('scarf') && <path {...edge} fill={ink.redShade} d="M-58-13Q-55-60 0-61Q46-60 57-31Q14-41-19-30L-47-22L-58 16L-73 35L-78 24Z"/>}
    {extras.includes('bandage') && <path {...edge} fill={ink.tent} d="M-58-28Q-5-28 47-46L56-31Q4-9-59-12Z"/>}
    {extras.includes('crest') && <g>
      <path {...edge} fill={ink.red} d="M-42-52Q-31-84 2-86Q25-87 41-68Q8-72 4-47Z"/>
      <path {...edge} fill={ink.bronze} d="M-62-23Q-58-64-9-68Q42-71 60-32L32-26L27-40L-28-36L-33-18Z"/>
      <path fill={ink.bronzeShade} d="M-59-25Q-46-47-25-51L-29-36L-34-21Z"/>
    </g>}
    {extras.includes('beard') && <path {...edge} fill={ink.woodShade} d="M-54 13Q-34 47-18 37Q0 47 19 37Q39 46 54 13Q48 58 12 67Q-25 68-46 45Z"/>}
    <g transform={`translate(${shift} 0)`}>
      {[-17, 17].map((x, i) => <g key={x} transform={`translate(${x} 0)`}>
        <path {...edge} fill="none" d={i === 1 && face === 'question'
          ? `M-10 ${-12 - 12 * brow} Q0 ${-15 - 18 * brow} 11 ${-13 - 11 * brow}`
          : face === 'eager' ? `M-10 ${i ? -12 : -17} L10 ${i ? -17 : -12}`
          : sleepy ? 'M-10 -8 L10 -8' : 'M-8 -14 Q0 -19 8 -16'}/>
        {blink ? <path {...edge} fill="none" d="M-6 1H6"/>
          : <ellipse cy={sleepy ? 0 : -1} rx="5" ry={sleepy ? 4 : 6} fill={ink.outline}/>}
      </g>)}
      <path {...edge} fill={mouth === 'closed' ? 'none' : ink.outline} d={mouths[mouth]}
        transform={face === 'proud' ? 'rotate(-9 0 24)' : undefined}/>
    </g>
  </g>;
};
