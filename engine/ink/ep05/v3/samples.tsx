import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {At, Hand, INK, Marker, RED, Svg, pop, ramp, shake, slam, t} from '../../compositions/BuildCardProof';
import voice from '../voice.json';
import {Ghost, Person, Sticker} from './people';

const MANY_START = t(3.10), MANY_END = t(6.30);
const lengths = [MANY_END - MANY_START + 18, Math.ceil(voice.b41.sec * 30) + 18, Math.ceil(voice.b47.sec * 30) + 18];
export const EP05_SAMPLES_FRAMES = lengths.reduce((a, b) => a + b, 0);
const Ground = ({y, x = -30, end = 1950}: {y: number; x?: number; end?: number}) => <Svg><path d={`M${x} ${y} Q960 ${y - 4} ${end} ${y}`} fill="none" stroke={INK} strokeWidth={5}/></Svg>;

export const ManyFew: React.FC = () => {
  const f = useCurrentFrame() + MANY_START;
  const left = t(5.32), zoom = ramp(f, left, left + 15, 1, 1.16);
  return <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `translateY(${-100 * (zoom - 1)}px) scale(${zoom})`, transformOrigin: '50% 70%'}}>
      {Array.from({length: 5}, (_, row) => {
        const foot = 380 + row * 190, h = 230 + row * 95;
        return <React.Fragment key={row}>
          <Ground y={foot}/>
          {Array.from({length: 12}, (_, col) => {
            const id = row * 12 + col, survivor = row === 2 && [1, 3, 5, 8, 10].includes(col);
            const x = -40 + col * 175 + (row % 2) * 87;
            const at = t(4.57) + Math.round(Math.min(5, Math.max(0, Math.floor(x / 320))) * (t(5.10) - t(4.57)) / 5);
            const fall = ramp(f, at, at + 7), gone = !survivor && fall >= 1;
            const step = f < left ? Math.abs(Math.sin(f * 0.36 + id * 1.7)) : 0;
            return gone ? <Ghost key={col} id={`fallen-${id}`} n="you_walk" person x={x} foot={foot} w={h * 195 / 359} h={h} r={88}/> :
              <Person key={col} n={survivor && f >= left ? 'you_thirsty' : 'you_walk'} x={x + (f < left ? Math.sin(f * 0.18 + id) * 8 : 0)} foot={foot - step * 9} h={h} r={survivor ? 0 : fall * 88} s={survivor ? 1 : 1 - fall}/>;
          })}
        </React.Fragment>;
      })}
      {f >= left && <At x={1110} y={825} s={pop(f, left)}><Hand size={72}>FEW</Hand></At>}
    </AbsoluteFill>
    {f >= t(3.20) && f < t(4.57) + 7 && <div style={{position: 'absolute', left: 45, top: 10, transform: `translateY(${ramp(f, t(4.57), t(4.57) + 7, 0, 1100)}px) scale(${slam(f, t(3.20))})`, filter: 'drop-shadow(9px 0 0 white) drop-shadow(-9px 0 0 white) drop-shadow(0 9px 0 white) drop-shadow(0 -9px 0 white)'}}><Marker size={270}>MANY</Marker></div>}
  </AbsoluteFill>;
};

const Cloud: React.FC<{children: React.ReactNode; alex?: boolean; scale?: number}> = ({children, alex, scale = 1}) => <div style={{position: 'absolute', left: alex ? 600 : 500, top: 40, width: 1330, height: 700, transform: `scale(${scale})`, transformOrigin: '70% 70%'}}>
  <svg width="1330" height="760" viewBox="0 0 1330 760" style={{position: 'absolute', inset: 0}}><path d="M130 615 C-35 560 5 410 58 365 C-30 225 90 100 235 120 C280 -12 445 0 500 60 C630 -20 790 0 850 65 C1020 -20 1170 60 1165 160 C1350 180 1360 350 1270 400 C1370 570 1220 690 1090 635 C900 740 720 680 650 670 C450 740 260 660 130 615 Z" fill="#fff" stroke={INK} strokeWidth="9"/><circle cx={alex ? 1100 : 80} cy="710" r="23" fill="#fff" stroke={INK} strokeWidth="7"/><circle cx={alex ? 1160 : 30} cy="750" r="12" fill="#fff" stroke={INK} strokeWidth="6"/></svg>
  {children}
</div>;

export const TwoBrains: React.FC = () => {
  const f = useCurrentFrame(), split = t(3.54), done = t(4.84), thinking = t(4.20);
  const pushed = ramp(f, split, split + 5);
  return <AbsoluteFill style={{background: f >= done ? '#536774' : '#9bb4c5', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${-600 * pushed}px)`}}>
      <Cloud>{f >= t(1.84) && <>
        <svg width="1330" height="700" style={{position: 'absolute'}}>{Array.from({length: 45}, (_, i) => {
          const row = Math.floor(i / 9), x = 100 + i % 9 * 130 + (row % 2) * 20, y = 200 + row * 82;
          return <path key={i} d={`M${x} ${y + 65} V${y + 24} a28 28 0 0 1 56 0 V${y + 65} Z`} fill="#c4c9cc" stroke={INK} strokeWidth={5}/>;
        })}</svg>
        {Array.from({length: 7}, (_, i) => <Person key={i} n="you_thirsty" x={210 + i * 145} foot={410 + i % 2 * 82} h={100} s={pop(f, t(2.12) + i * 2)}/>)}
        {f >= t(2.48) && <At x={670} y={600} s={slam(f, t(2.48))}><Marker size={130}>7 SURVIVORS</Marker></At>}
      </>}</Cloud>
      <Ground y={1080}/>
      <div style={{position: 'absolute', inset: 0, transform: shake(f, t(2.48), 25)}}><Person n={f >= done ? 'you_side_eye' : 'you_thirsty'} x={155 + 600 * pushed} foot={1140} h={620} r={f >= t(1.18) && f < t(1.18) + 10 ? Math.sin((f - t(1.18)) * 0.8) * 4 : 0} s={1 - ramp(f, t(2.48), t(2.48) + 8, 0, 0.12)}/></div>
    </div>
    {f >= split && <AbsoluteFill style={{transform: `translateX(${(1 - pushed) * 1900}px)`}}>
      <Svg><path d="M850 -30 H1950 V1110 H490 Z" fill="#ffd84d" stroke={INK} strokeWidth={16}/></Svg>
      <Cloud alex scale={pop(f, split)}>
        {f >= thinking && <>
          <svg width="1330" height="700" style={{position: 'absolute'}}><path d="M190 610 V510 H470 V420 H750 V330 H1080 V610 Z" fill="#e3ad37" stroke={INK} strokeWidth={9}/></svg>
          {Array.from({length: 7}, (_, i) => {
            const at = thinking + i * 2, foot = i < 2 ? 510 : i < 4 ? 420 : 330;
            const hop = f < at ? 0 : Math.abs(Math.sin((f - at) * 0.26)) * 17;
            return <Person key={i} n="you_stand" x={i < 4 ? 250 + i * 120 : 780 + (i - 4) * 120} foot={foot - hop} h={140} s={pop(f, at)}/>;
          })}
        </>}
      </Cloud>
      <Person n="alex_proud" x={1800} foot={1130} h={620}/>
    </AbsoluteFill>}
    {f >= done && <At x={1220} y={840} r={-8} s={slam(f, done)}><Marker size={158} color={RED} line={5}>IT CAN BE DONE</Marker></At>}
  </AbsoluteFill>;
};

export const WhoCarries: React.FC = () => {
  const f = useCurrentFrame(), floor = 864, broken = t(2.10), mules = t(2.74), eat = t(4.58), eaten = t(5.10), pot = t(5.48);
  const wagonX = ramp(f, t(0.74), t(1.50), -650, 900);
  const sag = ramp(f, t(1.66), t(1.66) + 6, 0, 24);
  const lift = ramp(f, mules, mules + 13, 0, -45);
  const fall = ramp(f, eat, eaten + 8, 0, 445);
  const litterFoot = 440 + sag + lift + fall;
  const step = f >= t(3.26) && f < eat ? Math.sin(ramp(f, t(3.26), t(3.26) + 18) * Math.PI) * 35 : 0;
  return <AbsoluteFill style={{background: '#efdcad', overflow: 'hidden'}}>
    <Ground y={floor}/>
    {f >= t(0.74) && f < broken && <Sticker n="wagon" x={wagonX} foot={floor + sag} h={460} w={960} r={Math.sin(f * 0.5) * (f < t(1.5) ? 2 : 0)}/>}
    {f >= broken && f < broken + 22 && <Sticker n="wagon_smashed" x={900 + ramp(f, broken + 4, broken + 22, 0, -1600)} foot={floor} h={ramp(f, broken, broken + 5, 400, 180)} w={960} r={-8}/>}
    {f >= mules && [0, 1].map((i) => {
      const at = i === 0 ? eat : eaten, x = 640 + i * 510 + step;
      return f >= at + 6 ? <Ghost key={i} id={`mule-${i}`} n="mule" x={x} foot={floor} w={360} h={340}/> :
        <div key={i} style={{position: 'absolute', inset: 0, clipPath: f >= at ? `inset(0 ${ramp(f, at, at + 6, 0, 100)}% 0 0)` : undefined}}><Sticker n="mule" x={ramp(f, mules + i * 3, mules + 12 + i * 3, -400 - i * 350, x)} foot={floor - (f < eat ? Math.abs(Math.sin(f * 0.35 + i)) * 6 : 0)} h={445}/></div>;
    })}
    {f >= t(0.74) && <div style={{position: 'absolute', inset: 0, transform: shake(f, eaten + 8, 12)}}>
      <Sticker n="litter" x={(f < broken ? wagonX : 900) + step} foot={litterFoot} h={130} w={950}/>
      {f >= t(1.66) && <Person n="you_asleep" x={900 + step} foot={litterFoot - 65 + ramp(f, t(1.66), t(1.66) + 7, -400, 0)} h={220}/>}
    </div>}
    {f >= eaten + 6 && <Svg><path d={`M400 872 q140 ${-ramp(f, eaten + 6, eaten + 14, 0, 35)} 250 0 M1020 874 q150 -30 320 0`} fill="none" stroke={INK} strokeWidth={5}/></Svg>}
    {f >= pot && <div style={{position: 'absolute', inset: 0, transform: `translateX(${ramp(f, pot, pot + 9, 750, 0)}px)`}}>
      {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 1580 + i * 120, top: 300, width: 300, height: 280, transform: `rotate(${i ? 12 : -12}deg)`}}><Img src={staticFile('ink/stickers/mule_dead.png')} style={{width: 460, height: 280, clipPath: 'inset(0 22% 52% 12%)'}}/></div>)}
      <Sticker n="cooking_pot" x={1855} foot={floor} h={480} w={650}/>
      <Person n="you_side_eye" x={1480} foot={floor} h={490} flip/>
    </div>}
  </AbsoluteFill>;
};

export const Ep05Samples: React.FC = () => <AbsoluteFill>
  <Sequence durationInFrames={lengths[0]}><ManyFew/><Sequence durationInFrames={MANY_END - MANY_START}><Audio src={staticFile('vo/b26.wav')} trimBefore={MANY_START} trimAfter={MANY_END}/></Sequence></Sequence>
  <Sequence from={lengths[0]} durationInFrames={lengths[1]}><TwoBrains/><Audio src={staticFile('vo/b41.wav')}/></Sequence>
  <Sequence from={lengths[0] + lengths[1]} durationInFrames={lengths[2]}><WhoCarries/><Audio src={staticFile('vo/b47.wav')}/></Sequence>
</AbsoluteFill>;
