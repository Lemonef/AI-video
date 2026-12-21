import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const PRACTICAL = t(0.46), STAY = t(1.36), COAST = t(1.78);
const AND = t(2.02), GET = t(2.22), FOOD = t(2.40), TO = t(2.60), SHIPS = t(2.86);
const sea = '#78c8e7';
const phase = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
const arch = (u: number) => 4 * u * (1 - u);

export const FeedShips: React.FC = () => {
  const f = useCurrentFrame();
  const walk = phase(f, STAY, COAST);
  const shift = 56 * walk;
  const ship = 1480 + 40 * walk;
  const hit = f - SHIPS;
  const dip = 96 * ramp(hit, 0, 5) - 112 * ramp(hit, 5, 15) + 16 * ramp(hit, 15, 24);
  const keel = 930 + 7 * Math.sin(f * Math.PI / 22) + dip;
  // 393 x 340 source. Hull bottom at row 296, oar tips at 340.
  // The rail at columns 134 and 277 runs through rows 219 and 217.
  const unit = 640 / 340;
  const rail = (row: number) => keel - (296 - row) * unit;
  const cargo = ship + (134 - 196.5) * unit;
  const captain = ship + (277 - 196.5) * unit;
  const rise = 1.13 * ramp(hit, 0, 5) - 0.13 * ramp(hit, 5, 9);
  const hop = 52 * arch(phase(hit, 0, 10));

  // Gather the pile into a carry-sized bundle. Its sides meet the hands
  // (about 77 px from centre, 120 px above the soles).
  const lift = ramp(f, STAY, COAST);
  const h = 300 - 156 * lift;
  const catches = [COAST, AND, GET, FOOD];
  let x = 187 + (100 + shift - 187) * lift;
  let foot = 800 - 86 * lift;
  for (let i = 0; i < 3; i++) {
    const u = phase(f, catches[i], catches[i + 1]);
    x += 280 * u;
    foot -= 454 * arch(u);
  }
  const flight = phase(f, TO, SHIPS);
  x += (cargo - x) * flight;
  foot += (rail(219) - foot) * flight - 488 * arch(flight);

  const splash = phase(hit, 0, 16);
  const wave = Array.from({length: 12}, (_, i) =>
    `q18 ${(i % 2 ? -1 : 1) * (12 + 4 * Math.sin(f / 5 + i))} 36 0 t36 0`).join(' ');

  return <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
    <Svg>
      <path d="M0 1080V800H1056V1080" fill="#f6d59a" stroke={INK} strokeWidth={7}/>
    </Svg>
    <Sticker n="greek_ship" x={ship} foot={keel + 44 * unit} h={640}/>
    {hit > 0 && <Person n="nearchus" x={captain} foot={rail(217) - hop} h={260} s={rise}/>}
    <Sticker n="grain_sacks" x={x} foot={foot} h={h}/>
    {[240, 520, 800].map((origin, i) => {
      const step = Math.sin(walk * 4 * Math.PI);
      const lean = arch(phase(f, PRACTICAL + i * 5, PRACTICAL + i * 5 + 14));
      return <Person key={origin} n="you_stand" x={origin + shift} foot={800} h={480}
        r={3 * lean + 2 * step} />;
    })}
    <Svg>
      <path d={`M1056 860 ${wave} V1080 H1056Z`} fill={sea}/>
      <g stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none">
        <path d={`M1056 860 ${wave}`}/>
        {[1110, 1330, 1570, 1790].map((cx, i) =>
          <path key={cx} d={`M${cx + 14 * Math.sin(f / 7 + i)} ${940 + 58 * (i % 2)} q18 14 36 0 t36 0`}/>)}
        {splash > 0 && splash < 1 && [-1, 1].map(side =>
          <g key={side} transform={`translate(${ship + side * 286} 860) scale(${side} 1)`}>
            {[0, 1, 2].map(i =>
              <ellipse key={i} fill={sea} rx={10} ry={21}
                transform={`translate(${(24 + i * 27) * splash} ${-(172 - i * 42) * arch(splash)}) rotate(${14 + i * 19}) scale(${Math.sin(Math.PI * splash)})`}/>)}
          </g>)}
      </g>
    </Svg>
  </AbsoluteFill>;
};
