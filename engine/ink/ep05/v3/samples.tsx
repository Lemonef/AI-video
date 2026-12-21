import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {At, INK, Marker, RED, Svg, pop, ramp, shake, slam, t} from '../../compositions/BuildCardProof';
import voice from '../voice.json';
import {Ghost, Person, Sticker} from './people';

const MANY_START = t(3.10), MANY_END = t(6.30);
const lengths = [MANY_END - MANY_START + 18, Math.ceil(voice.b41.sec * 30) + 18, Math.ceil(voice.b47.sec * 30) + 18];
export const EP05_SAMPLES_FRAMES = lengths.reduce((a, b) => a + b, 0);
const Ground = ({y, x = -30, end = 1950}: {y: number; x?: number; end?: number}) => <Svg><path d={`M${x} ${y} Q960 ${y - 4} ${end} ${y}`} fill="none" stroke={INK} strokeWidth={5}/></Svg>;

export const ManyFew: React.FC = () => {
  const f = useCurrentFrame() + MANY_START;
  const left = t(5.32), zoom = ramp(f, left, left + 15, 1, 1.28);
  return <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `translateY(${430 * (zoom - 1)}px) scale(${zoom})`, transformOrigin: '50% 70%'}}>
      {f >= t(5.10) + 7 && <Ground y={760}/>}
      <Svg>{Array.from({length: 25}, (_, i) => {
        const row = Math.floor(i / 9), x = 205 + i % 9 * 186 + row * 63;
        const at = t(4.57) + Math.round(Math.floor(x / 320) * (t(5.10) - t(4.57)) / 5);
        return <g key={i} transform={`translate(${x} ${245 + row * 156})`} opacity={ramp(f, at, at + 7)} fill="none" stroke="#b9b3a8" strokeWidth={4} strokeDasharray="5 5">
          <circle cy={25} r={24}/><path d="M-15 50 L-35 114 H35 L15 50 Z M-12 114 V144 H-22 M12 114 V144 H22"/>
        </g>;
      })}</Svg>
      {Array.from({length: 5}, (_, row) => {
        const foot = 380 + row * 190, h = 230 + row * 95;
        return <React.Fragment key={row}>

          {Array.from({length: 12}, (_, col) => {
            const id = row * 12 + col;
            const target = row === 2 ? [340, 576, 879, 1170, 1570][[2, 4, 5, 7, 9].indexOf(col)] : undefined;
            const survivor = target !== undefined;
            const startX = -40 + col * 175 + (row % 2) * 87;
            const x = survivor ? ramp(f, left, left + 15, startX, target) : startX;
            const at = t(4.57) + Math.round(Math.min(5, Math.max(0, Math.floor(x / 320))) * (t(5.10) - t(4.57)) / 5);
            const fall = ramp(f, at, at + 7), gone = !survivor && fall >= 1;
            const step = f < left ? Math.abs(Math.sin(f * 0.36 + id * 1.7)) : 0;
            return gone ? null : <Person key={col} n={survivor && f >= left ? 'you_thirsty' : 'you_walk'} x={x + (f < left ? Math.sin(f * 0.18 + id) * 8 : 0)} foot={foot - step * 9} h={h} r={survivor ? 0 : fall * 88} s={survivor ? 1 : 1 - fall}/>;
          })}
        </React.Fragment>;
      })}
    </AbsoluteFill>
    {((f >= t(3.20) && f < t(4.57) + 7) || f >= left) && <div style={{position: 'absolute', left: 45, top: 10, transformOrigin: 'top left', transform: `translateY(${f >= left ? 0 : ramp(f, t(4.57), t(4.57) + 7, 0, 1100)}px) scale(${slam(f, f >= left ? left : t(3.20))})`, filter: 'drop-shadow(9px 0 0 white) drop-shadow(-9px 0 0 white) drop-shadow(0 9px 0 white) drop-shadow(0 -9px 0 white)'}}><Marker size={f >= left ? 210 : 270}>{f >= left ? 'FEW' : 'MANY'}</Marker></div>}
  </AbsoluteFill>;
};

const Cloud: React.FC<{children: React.ReactNode; alex?: boolean; scale?: number}> = ({children, alex, scale = 1}) => <div style={{position: 'absolute', left: alex ? 716 : 620, top: 20, width: 1330, height: 760, transform: `scale(${scale * (alex ? 0.64 : 1280 / 1330)}, ${scale * (alex ? 0.9 : 780 / 760)})`, transformOrigin: 'top left'}}>
  <svg width="1330" height="760" viewBox="0 0 1330 760" style={{position: 'absolute', inset: 0}}><path d="M130 615 C-35 560 5 410 58 365 C-30 225 90 100 235 120 C280 -12 445 0 500 60 C630 -20 790 0 850 65 C1020 -20 1170 60 1165 160 C1350 180 1360 350 1270 400 C1370 570 1220 690 1090 635 C900 740 720 680 650 670 C450 740 260 660 130 615 Z" fill="#fff" stroke={INK} strokeWidth="9"/><circle cx={alex ? 1100 : 80} cy="710" r="23" fill="#fff" stroke={INK} strokeWidth="7"/><circle cx={alex ? 1160 : 30} cy="750" r="12" fill="#fff" stroke={INK} strokeWidth="6"/></svg>
  {children}
</div>;

export const TwoBrains: React.FC = () => {
  const f = useCurrentFrame(), split = t(3.54), done = t(4.84), thinking = t(4.20);
  const pushed = ramp(f, split, split + 5);
  return <AbsoluteFill style={{background: f >= done ? '#8199a8' : '#9bb4c5', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0}}>
      {/* after the split his cloud, words and body are re-placed one by one, so all stay big inside the left 36% */}
      <div style={{position: 'absolute', inset: 0, transform: `translate(${-312 * pushed}px, ${20 * pushed}px) scale(${1 - 0.48 * pushed})`, transformOrigin: 'top left'}}><Cloud>{f >= t(0.3) && <>
        <svg width="1330" height="700" style={{position: 'absolute'}}>{Array.from({length: 36}, (_, i) => {
          const row = Math.floor(i / 9), x = 153 + i % 9 * 118 + row % 2 * 30, y = 155 + row * 75;
          return f < t(0.3) + i * 1.3 ? null : <g key={i} stroke={INK} strokeWidth={3}>
            <path d={`M${x} ${y + 92} V${y + 28} a28 28 0 0 1 56 0 V${y + 92} Z`} fill="#c4c9cc"/>
            <path d={`M${x + 28} ${y + 22} m-14 8 h28 m-22 16 h16`}/>
          </g>;
        })}</svg>
        {[230, 353, 490, 720, 847, 980, 1100].map((x, i) => <Person key={i} n="you_thirsty" x={x} foot={588 + i % 2 * 28} h={185} s={pop(f, t(2.12) + i * 2)}/>)}
      </>}</Cloud></div>
      {f >= t(2.48) && <At x={1260 - 915 * pushed} y={930 - 420 * pushed} s={slam(f, t(2.48), 1.12) * (1 - 0.3 * pushed)}><Marker size={150}>7 SURVIVORS</Marker></At>}
      <div style={{position: 'absolute', inset: 0, transform: shake(f, t(2.48), 25)}}><Person n={f >= done ? 'you_side_eye' : 'you_thirsty'} x={90 + 240 * pushed} foot={1140 + 40 * pushed} h={900 - 290 * pushed} r={f >= t(1.18) && f < t(1.18) + 10 ? Math.sin((f - t(1.18)) * 0.8) * 4 : 0} s={1 - ramp(f, t(2.48), t(2.48) + 8, -0.08, 0)}/></div>
    </div>
    {f >= split && <AbsoluteFill style={{transform: `translateX(${(1 - pushed) * 1900}px)`}}>
      <Svg><path d="M691 -30 H1950 V1110 H691 Z" fill="#ffd84d" stroke={INK} strokeWidth={16}/></Svg>
      <Cloud alex scale={Math.min(1, pop(f, split))}>
        {f >= thinking && <>
          <svg width="1330" height="700" style={{position: 'absolute'}}><path d="M155 590 V510 H450 V440 H750 V375 H1165 V590 Z" fill="#e3ad37" stroke={INK} strokeWidth={12}/></svg>
          {Array.from({length: 7}, (_, i) => {
            const at = thinking + i * 2, foot = i < 2 ? 510 : i < 4 ? 440 : 375;
            const hop = f < at ? 0 : Math.abs(Math.sin((f - at) * 0.26)) * 17;
            return <Person key={i} n="you_stand" x={i < 4 ? 230 + i * 148 : 825 + (i - 4) * 132} foot={foot - hop} h={211} s={pop(f, at)}/>;
          })}
        </>}
      </Cloud>
      <Person n="alex_proud" x={1780} foot={1130} h={900}/>
    </AbsoluteFill>}
    {f >= done && <At x={1138} y={865} sx={0.76} s={slam(f, done, 1.06)}><Marker size={170} color={RED} line={5}>IT CAN BE DONE</Marker></At>}
  </AbsoluteFill>;
};

export const WhoCarries: React.FC = () => {
  const f = useCurrentFrame(), floor = 864, broken = t(2.10), mules = t(2.74), eat = t(4.58), eaten = t(5.10), pot = t(5.48);
  const wagonX = ramp(f, 0, t(0.74), 0, 240) + ramp(f, t(0.74), t(1.50), 0, 660);
  const sag = ramp(f, t(1.66), t(1.66) + 6, 0, 24);
  const fall = ramp(f, eat, eaten + 8, 0, 342);
  const litterFoot = 506 + sag + fall;
  const step = f >= t(3.26) && f < eat ? Math.sin(ramp(f, t(3.26), t(3.26) + 18) * Math.PI) * 35 : 0;
  const zoom = 1.3 - ramp(f, eat, pot, 0, 0.3); // close on the load, pull back for the pot
  return <AbsoluteFill style={{background: '#efdcad', overflow: 'hidden'}}><AbsoluteFill style={{transform: `translateY(40px) scale(${zoom})`, transformOrigin: '900px 700px'}}>
    <Ground y={floor}/>
    {f < broken && <Sticker n="wagon" x={wagonX} foot={floor + sag} h={395} w={960}/>}
    {f >= broken && f < broken + 32 && <Sticker n="wagon_smashed" x={900 + ramp(f, broken + 18, broken + 32, 0, -1600)} foot={floor} h={ramp(f, broken, broken + 5, 400, 180)} w={960} r={0}/>}
    {f >= mules && [0, 1].map((i) => {
      const at = i === 0 ? eat : eaten, x = 615 + i * 680 + step;
      return f >= at + 6 ? <Ghost key={i} id={`mule-${i}`} n="mule" x={x} foot={floor} w={455} h={430}/> :
        <div key={i} style={{position: 'absolute', inset: 0, clipPath: f >= at ? `inset(0 ${ramp(f, at, at + 6, 0, 100)}% 0 0)` : undefined}}><Sticker n="mule" x={ramp(f, mules + i * 2, mules + 9, -400 - i * 350, x)} foot={floor} h={430}/></div>;
    })}
    <div style={{position: 'absolute', inset: 0, transform: shake(f, eaten + 8, 12)}}>
      <Sticker n="litter" x={(f < broken ? wagonX : 900) + step} foot={litterFoot} h={130} w={950}/>
      {f >= t(1.66) && <Person n="you_asleep" x={900 + step} foot={litterFoot - 24 + ramp(f, t(1.66), t(1.66) + 7, -400, 0)} h={220}/>}
    </div>
    {f >= eaten + 6 && <Svg><path d={`M400 872 q140 ${-ramp(f, eaten + 6, eaten + 14, 0, 35)} 250 0 M1020 874 q150 -30 320 0`} fill="none" stroke={INK} strokeWidth={5}/></Svg>}
    {f >= pot && <div style={{position: 'absolute', inset: 0, transform: `translateX(${ramp(f, pot, pot + 9, 750, -150)}px)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g stroke={INK} strokeWidth={10} fill="#594b41">
          <ellipse cx={1760} cy={550} rx={220} ry={35}/>
          <ellipse cx={1530} cy={635} rx={45} ry={52} fill="none"/>
          <ellipse cx={1990} cy={635} rx={45} ry={52} fill="none"/>
        </g>
      </svg>
      {[-16, -5, 9, 18].map((angle, i) => (
        <div key={angle} style={{position: 'absolute', left: 1580 + i * 92, top: 322, width: 92, height: 242, overflow: 'hidden', transformOrigin: 'bottom center', transform: `rotate(${angle}deg)`}}>
          {/* Isolate the leftmost upright hoof, following its tapered shin. */}
          <Img src={staticFile('ink/stickers/mule_dead.png')} style={{position: 'absolute', left: -166, top: -14, width: 1082.5, height: 650, clipPath: 'polygon(16% 0, 24% 0, 23% 14%, 24% 40%, 18% 40%, 19% 14%)'}}/>
        </div>
      ))}
      <Svg><g fill="#594b41" stroke={INK} strokeWidth={10}>
        <path d="M1560 560 C1470 728 1580 859 1710 859 H1810 C1940 859 2050 728 1960 560 Z"/>
        <rect x={1530} y={545} width={460} height={48} rx={20}/>
      </g></Svg>
    </div>}
    {f >= pot && <Person n="you_side_eye" x={ramp(f, pot, pot + 9, -120, 285)} foot={floor} h={640} flip/>}
  </AbsoluteFill></AbsoluteFill>;
};

export const Ep05Samples: React.FC = () => <AbsoluteFill>
  <Sequence durationInFrames={lengths[0]}><ManyFew/><Sequence durationInFrames={MANY_END - MANY_START}><Audio src={staticFile('vo/b26.wav')} trimBefore={MANY_START} trimAfter={MANY_END}/></Sequence></Sequence>
  <Sequence from={lengths[0]} durationInFrames={lengths[1]}><TwoBrains/><Audio src={staticFile('vo/b41.wav')}/></Sequence>
  <Sequence from={lengths[0] + lengths[1]} durationInFrames={lengths[2]}><WhoCarries/><Audio src={staticFile('vo/b47.wav')}/></Sequence>
</AbsoluteFill>;
