// ep04 minute 3: b21-b30. Reasons 1 and 2 (doors 1 and 2 open), Pliny, then the day goes sideways.
import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, slam, soft, Svg, t} from '../compositions/BuildCardProof';
import {BayMap, Card, Door, DOOR_FOOT, doorX, MISENUM, PAPER, Person, Pin, POMPEII, Print, RED, Scene, Tag} from './kit';
import type {CardProps as P, CardRow, Hit, Part} from './episode';

const STANDING = -100; // a door that is already there
const inOut = Easing.inOut(Easing.cubic);
const Ground: React.FC<{y: number}> = ({y}) => <Svg><path d={`M-900 ${y} H2900`} stroke={INK} strokeWidth={9}/></Svg>;
const Bubble: React.FC<{x: number; y: number; w: number; h: number; s: number; children?: React.ReactNode}> = ({x, y, w, h, s, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `translate(-50%, -50%) scale(${s})`}}>
    <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}><path d={`M40 0 H${w - 40} Q${w} 0 ${w} 40 V${h - 40} Q${w} ${h} ${w - 40} ${h} H230 L120 ${h + 78} L140 ${h} H40 Q0 ${h} 0 ${h - 40} V40 Q0 0 40 0 Z`} fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round"/></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
  </div>
);

// b21: "Now the big question. Why would anyone stay? / Reason number one: you have no idea that hill is dangerous."
const B21: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), why = t(1.18), stay = t(2.54), doors = t(3.06), one = t(4.02), hill = t(5.64), danger = t(6.3);
  if (f < doors) return (
    <Card look={look} colour="#e8b7a0">
      <Ground y={1000}/>
      <Person n="you_think" x={430} foot={1004} h={780} s={pop(f, 1)}/>
      {f >= why && <At x={1230} y={370} s={slam(f, why)} r={-3}><Marker size={330} color={RED} line={28}>WHY</Marker></At>}
      {f >= stay && <At x={1250} y={740} s={slam(f, stay)} r={2}><Marker size={330} color="#ffd84d" line={28}>STAY?</Marker></At>}
    </Card>
  );
  if (f >= hill) return (
    <Card look={look} colour="#bfe0ea" keep>
      <At x={1180} y={590} s={0.55 + 0.45 * pop(f, hill)}><Pic n="green_hill" h={880}/></At>
      <Person n="you_adore" x={330} foot={1040} h={700} s={pop(f, hill + 2)}/>
      {f >= danger && <At x={1180} y={215} s={pop(f, danger) * (1 + 0.06 * Math.sin(f / 2.5))} r={-4}><Marker size={300} color={RED} line={26}>!</Marker></At>}
    </Card>
  );
  const near = ramp(f, one - 8, one + 8, 0, 1, inOut), open = ramp(f, one, one + 12, 0, 1, inOut);
  return (
    <Card look={look} colour="#f3e2b8">
      <AbsoluteFill style={{transformOrigin: `${doorX(0) - 320}px ${DOOR_FOOT - 170}px`, transform: `scale(${1 + 0.45 * near})`}}>
        <Ground y={DOOR_FOOT}/>
        {[0, 1, 2].map((i) => <Door key={i} i={i} f={f} at={STANDING} open={i === 0 ? open : 0}><div style={{position: 'absolute', left: -120, top: 80}}><Pic n="green_hill" h={420}/></div></Door>)}
      </AbsoluteFill>
    </Card>
  );
};

// b22: "that mountain is a green hill covered in vineyards. / Latin doesn't seem to have a proper word for volcano. / Nobody alive has ever seen this one erupt."
const B22: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), label = t(1.44), latin = t(3.35), word = t(5.16), volcano = t(5.72), nobody = t(6.9), seen = t(8.06);
  if (f < latin) return (
    <AbsoluteFill style={{overflow: 'hidden', background: INK}}>
      <Img src={staticFile('ink/photos/b22_bacchus_vesuvius.jpg')} style={{position: 'absolute', width: 1920, top: ramp(f, 0, latin, -760, -560, Easing.linear), transformOrigin: '50% 40%', transform: `scale(${ramp(f, 0, latin, 1, 1.07, Easing.linear)})`}}/>
      <At x={560} y={960} s={pop(f, label)} r={-2}><Tag size={60}>painted in Pompeii, before it erupted</Tag></At>
    </AbsoluteFill>
  );
  if (f < nobody) return (
    <Card look={look} colour="#e9d9a6">
      <Ground y={960}/>
      <At x={1400} y={690}><Pic n="green_hill" h={600}/></At>
      <Person n="roman_point" x={460} foot={966} h={580} s={pop(f, latin)}/>
      <Bubble x={760} y={215} w={760} h={230} s={pop(f, latin + 8)}>
        {f < word ? <Hand size={150}>{'...'.slice(0, 1 + Math.floor((f - latin) / 9) % 3)}</Hand> : <Hand size={120}>{f < volcano ? 'big... uh...' : 'fire hill?'}</Hand>}
      </Bubble>
      {f >= volcano && <At x={1480} y={215} s={slam(f, volcano)} r={4}><div style={{position: 'relative'}}><Marker size={150} color={RED} line={20}>VOLCANO</Marker></div></At>}
      <Svg><Draw d="M1200 250 L1760 190" p={ramp(f, volcano + 12, volcano + 18)} w={26}/></Svg>
    </Card>
  );
  return (
    <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
      <Img src={staticFile('ink/cards/ep04-vineyard-hill.png')} style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '20% 80%', transform: `translateX(-360px) scale(${ramp(f, nobody, t(10), 1.02, 1.12, Easing.linear)})`}}/>
      <At x={1500} y={430} s={slam(f, nobody)} r={-4}><Marker size={190} color={RED} line={22}>NOBODY</Marker></At>
      {f >= seen && <At x={1540} y={600} s={pop(f, seen)} r={-2}><Hand size={86}>has seen it erupt</Hand></At>}
    </AbsoluteFill>
  );
};

// b23: "Imagine living next to a mountain your whole life and one day it turns out it's a bomb. / That's not a plot twist. That's a lawsuit."
const B23: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), life = t(1.78), turns = t(3.58), bomb = t(4.26), plot = t(5.12), cross = t(5.9), law = t(6.6);
  if (f >= plot) return (
    <Card look={look} colour="#d7c3a5">
      {f < law ? <At x={960} y={540} s={slam(f, plot)} r={-3}><Marker size={300} color="#fff" line={28}>PLOT TWIST</Marker></At>
        : <AbsoluteFill style={{transform: shake(f, law + 4, 16)}}>
            <At x={1390} y={480} r={ramp(f, law - 2, law + 4, 55, 0, Easing.in(Easing.quad))}><Pic n="gavel" h={760}/></At>
            {f >= law + 4 && <At x={620} y={560} s={slam(f, law + 4)} r={-4}><Marker size={270} color={RED} line={28}>LAWSUIT.</Marker></At>}
          </AbsoluteFill>}
      {f < law && <Svg><Draw d="M280 640 L1660 450" p={ramp(f, cross, cross + 6)} w={44} c={RED}/></Svg>}
    </Card>
  );
  const day = (f - life) / 13, lit = f >= turns;
  return (
    <Card look={look} colour={lit ? '#f08a4b' : '#bfe0ea'} keep={lit}>
      <AbsoluteFill style={{transform: shake(f, bomb, 18)}}>
        {!lit && f >= life && <At x={960 - 1000 * Math.cos((day % 1) * Math.PI)} y={760 - 620 * Math.sin((day % 1) * Math.PI)}><Pic n="sun" h={190}/></At>}
        <Ground y={985}/>
        <At x={1230} y={lit ? 560 : 660} s={lit ? slam(f, turns, 1.25) : 1} r={lit ? Math.sin(f * 1.7) * 0.8 : 0}><Pic n={lit ? 'fused_hill' : 'green_hill'} h={lit ? 900 : 700}/></At>
        <Person n={lit ? 'you_flinch' : 'you_sit'} x={330} foot={990} h={lit ? 610 : 520}/>
        {f >= bomb && <At x={480} y={210} s={slam(f, bomb)} r={-5}><Marker size={290} color="#ffd84d" line={28}>BOMB.</Marker></At>}
      </AbsoluteFill>
    </Card>
  );
};

// b24: "Reason number two: the shaking is normal. / 17 years ago a huge earthquake wrecked this town. / Some buildings still haven't been fixed. Since then, little tremors come and go."
const LINE_Y = 850;
const B24: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), two = t(0.7), normal = t(2.18), quake = t(2.75), hit = t(4.4), some = t(5.75), still = t(6.74), tremor = t(8.5);
  if (f < quake) {
    const near = ramp(f, two - 8, two + 8, 0, 1, inOut), open = ramp(f, two, two + 12, 0, 1, inOut);
    return (
      <Card look={look} colour="#f3e2b8">
        <AbsoluteFill style={{transformOrigin: `${doorX(1)}px ${DOOR_FOOT - 190}px`, transform: `${shake(f, t(1.5), 10, 30)} scale(${1 + 0.55 * near})`}}>
          <Ground y={DOOR_FOOT}/>
          {[0, 1, 2].map((i) => <Door key={i} i={i} f={f} at={STANDING} open={i === 1 ? open : i === 0 ? 1 : 0}>
            {i === 1 ? <At x={140} y={300} r={Math.sin(f * 1.3) * 5}><Pic n="rattling_cup" h={230}/></At> : <div style={{position: 'absolute', left: -120, top: 80}}><Pic n="green_hill" h={420}/></div>}
          </Door>)}
        </AbsoluteFill>
        {f >= normal && <At x={1530} y={300} s={slam(f, normal)} r={5}><Marker size={170} color="#63a84f" line={22}>NORMAL</Marker></At>}
      </Card>
    );
  }
  if (f < some) return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#0b0a0c'}}>
      <AbsoluteFill style={{transform: shake(f, hit, 22, 34)}}>
        <Img src={staticFile('ink/photos/b24_earthquake_relief.jpg')} style={{position: 'absolute', width: 2500, left: ramp(f, quake, some, -60, -420, Easing.linear), top: -420}}/>
      </AbsoluteFill>
      <At x={520} y={130} s={slam(f, quake)} r={-3}><Marker size={150} color="#ffd84d" line={20}>17 YEARS AGO</Marker></At>
      <At x={1310} y={950} s={pop(f, t(3.5))} r={-2}><Tag size={62}>a Roman carving of that earthquake</Tag></At>
    </AbsoluteFill>
  );
  const quakes = `M-20 ${LINE_Y} H700 l16 -34 l20 70 l20 -60 l16 24 H930 l14 -22 l18 44 l16 -22 H1180 l16 -46 l22 84 l20 -62 l16 24 H1940`;
  return (
    <Card look={look} colour="#cfd8c0">
      <At x={420} y={560} s={pop(f, some)}><Pic n="cracked_house" h={480}/></At>
      {f >= still && <At x={1500} y={560} s={pop(f, still)}><Pic n="cracked_house" h={480}/></At>}
      <AbsoluteFill style={{transform: [0, 14, 28].map((d) => shake(f, tremor + d, 7, 9)).join(' ')}}><Svg><Draw d={`M-20 ${LINE_Y} H1940`} p={ramp(f, some, still + 6)} w={13}/><Draw d={quakes} p={ramp(f, tremor - 4, t(10.1), 0, 1, Easing.linear)} w={13} c={RED}/></Svg></AbsoluteFill>
      <At x={420} y={960} s={pop(f, some + 4)}><Marker size={120}>62 AD</Marker></At>
      {f >= still && <At x={1500} y={960} s={pop(f, still + 2)}><Marker size={120}>79 AD</Marker></At>}
      {f >= t(7.0) && <At x={1480} y={215} s={slam(f, t(7.0))} r={4}><Marker size={130} color={RED} line={20}>STILL BROKEN</Marker></At>}
    </Card>
  );
};

// b25: "you don't have to take my word for it. A 17 year old called Pliny was staying about 30 km away, across the bay. / ...not particularly alarming, because they are frequent in Campania."
const B25: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), age = t(1.76), name = t(2.52), map = t(3.26), line = t(3.54), across = t(4.88), letter = t(6.32), tremors = t(7.2), not = t(8.56), alarming = t(9.5), because = t(9.96);
  if (f < map) return (
    <Card look={look} colour="#b7c3cf">
      <div style={{position: 'absolute', left: 170, top: 70, width: 760, height: 940, overflow: 'hidden', border: `10px solid ${INK}`, boxShadow: '0 16px 0 rgba(29,26,24,.22)', transform: `rotate(-2deg) scale(${slam(f, 0, 1.1)})`}}>
        <Img src={staticFile('ink/photos/p53_pliny_statue.jpg')} style={{position: 'absolute', width: 1500, left: -330, top: ramp(f, 0, map, -600, -640, Easing.linear)}}/>
      </div>
      {f >= age && <At x={1390} y={690} s={pop(f, age)} r={3}><Hand size={120}>17 years old</Hand></At>}
      {f >= name && <At x={1390} y={450} s={slam(f, name)} r={-4}><Marker size={300} color="#fff" line={28}>PLINY</Marker></At>}
    </Card>
  );
  if (f < letter) {
    const p = ramp(f, line, across, 0, 1, Easing.inOut(Easing.quad));
    return (
      <BayMap>
        <Svg>
          <clipPath id="dist"><rect x={MISENUM.x} y={0} width={(POMPEII.x - MISENUM.x) * p} height={1080}/></clipPath>
          <path d={`M${MISENUM.x} ${MISENUM.y} Q900 480 ${POMPEII.x} ${POMPEII.y}`} fill="none" stroke={RED} strokeWidth={14} strokeDasharray="34 24" clipPath="url(#dist)"/>
        </Svg>
        <Pin {...MISENUM} s={pop(f, map)} label="PLINY" dx={20} dy={-170}/>
        <Pin {...POMPEII} s={pop(f, map + 4)} label="POMPEII" dx={130}/>
        {f >= line && <At x={880} y={650} s={pop(f, line)} r={-3}><Marker size={190} color="#ffd84d" line={24}>{Math.round(30 * p)} KM</Marker></At>}
      </BayMap>
    );
  }
  return (
    <Card look={look} colour="#a8b79a" keep>
      <At x={960} y={540} s={0.9 + 0.1 * pop(f, letter)} sx={ramp(f, letter, letter + 9, 0.2, 1.22)}><Pic n="scroll" h={1080}/></At>
      {f >= tremors && <At x={960} y={300} s={pop(f, tremors)}><Hand size={84}>the tremors were</Hand></At>}
      {f >= not && <At x={960} y={445} s={pop(f, not)}><Hand size={122}>not particularly</Hand></At>}
      {f >= alarming && <At x={960} y={585} s={pop(f, alarming)}><Hand size={150}>alarming,</Hand></At>}
      <Svg><Draw d="M620 655 Q940 690 1290 648" p={ramp(f, alarming + 4, alarming + 12)} w={18} c={RED}/></Svg>
      {f >= because && <At x={960} y={765} s={pop(f, because)}><div style={{textAlign: 'center'}}><Hand size={72}>because they are</Hand><Hand size={72}>frequent in Campania</Hand></div></At>}
    </Card>
  );
};

// b26: "So you shrug. Same as everyone."
const B26: React.FC<P> = () => {
  const f = useCurrentFrame();
  return <Scene n="s51-door-shrug" f={f} keys={[[0, 0.34, 0.55, 1.5], [t(1.5), 0.36, 0.55, 1.4], [t(3.1), 0.5, 0.5, 1.04]]}/>;
};

// b27: "If your phone buzzed with an earthquake alert every single week, you'd stop reading them too. Don't lie."
const ALERT_H = 132, ALERTS = 8;
const B27: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), phone = t(0.94), buzz = t(1.48), more = t(2.78), swipe = t(4.3), lie = t(5.66);
  const at = (i: number) => i === 0 ? buzz : more + (i - 1) * 5;
  const buzzing = f >= buzz && f < swipe ? Math.sin(f * 2.9) * 5 * Math.max(0, 1 - ((f - buzz) % 13) / 13) : 0;
  return (
    <Card look={look} colour="#9fc6d6">
      <Person n="you_phone" x={430} foot={1040} h={840} s={pop(f, 1)}/>
      <div style={{position: 'absolute', left: 1010 + buzzing, top: 60 + (1 - soft(f, phone)) * 1100, width: 620, height: 1180, boxSizing: 'border-box', background: '#4a4648', border: `12px solid ${INK}`, borderRadius: 80, transform: 'rotate(3deg)'}}>
        <div style={{position: 'absolute', inset: 30, background: PAPER, border: `8px solid ${INK}`, borderRadius: 48, overflow: 'hidden'}}>
          {Array.from({length: ALERTS}, (_, i) => {
            if (f < at(i)) return null;
            const newest = Array.from({length: ALERTS}, (_, k) => k).filter((k) => f >= at(k)).length - 1;
            const out = ramp(f, swipe + i * 2, swipe + i * 2 + 7, 0, 720, Easing.in(Easing.quad));
            return <div key={i} style={{position: 'absolute', left: 18 + out, top: 24 + (newest - i) * (ALERT_H - 12), width: 472, height: ALERT_H - 26, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 18, boxSizing: 'border-box', transform: `scale(${pop(f, at(i))})`}}>
              <svg width={70} height={64}><path d="M35 6 L65 58 H5 Z" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round"/><path d="M35 24 V40 M35 48 V50" stroke="#fff" strokeWidth={7} strokeLinecap="round"/></svg><Hand size={52}>earthquake</Hand>
            </div>;
          })}
        </div>
      </div>
      {f >= swipe && f < lie && <Svg><g transform={`translate(${ramp(f, swipe, swipe + 12, 980, 1560)} 620) rotate(-24)`} stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M-50 40 C-62 -60 60 -62 54 40 L66 240 C80 330 80 520 60 700 H-190 V330 C-150 270 -60 260 -44 200 Z" fill="#fff"/></g></Svg>}
      {f >= lie && <At x={1150} y={540} s={slam(f, lie)} r={-5}><Marker size={300} color={RED} line={30}>{"DON'T LIE."}</Marker></At>}
    </Card>
  );
};

// b28: "Two reasons down. But reason number three? / That's the one that gets people killed. / Hold on to it."
const B28: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), three = t(1.62), killed = t(3.82), hold = t(5.4);
  const near = ramp(f, t(1.1), three + 6, 0, 1, inOut), dark = ramp(f, killed, killed + 5);
  const knock = [three, three + 12, three + 24, killed, killed + 10].map((k) => shake(f, k, 9, 6)).join(' ');
  return (
    <Card look={look} colour="#f3e2b8">
      <AbsoluteFill style={{transformOrigin: `${doorX(2)}px ${DOOR_FOOT - 210}px`, transform: `${knock} scale(${1 + 0.5 * near}) translateX(${-330 * near}px)`}}>
        <Ground y={DOOR_FOOT}/>
        {[0, 1, 2].map((i) => <Door key={i} i={i} f={f} at={STANDING} open={i === 2 ? 0 : 1} mark={i === 2 ? undefined : 'good'} markAt={3 + i * 4}>
          {i === 0 ? <div style={{position: 'absolute', left: -120, top: 80}}><Pic n="green_hill" h={420}/></div> : <At x={140} y={300}><Pic n="rattling_cup" h={230}/></At>}
        </Door>)}
      </AbsoluteFill>
      {dark > 0 && <AbsoluteFill style={{background: `radial-gradient(ellipse 430px 620px at 51% 50%, rgba(20,8,10,0) 62%, rgba(20,8,10,${0.9 * dark}) 100%)`}}/>}
      {f >= hold && <At x={965} y={690} s={slam(f, hold, 1.6)} r={-7}><div style={{background: '#ffd84d', border: `9px solid ${INK}`, padding: '10px 40px'}}><Marker size={130}>LATER</Marker></div></At>}
    </Card>
  );
};

// b29: "And now here's where your day goes sideways."  The picture really tips over.
const B29: React.FC<P> = () => {
  const f = useCurrentFrame(), tip = ramp(f, t(2.2), t(3.3), 0, 1, Easing.inOut(Easing.quad));
  return <Scene n="s60-pulling-loaves" f={f} move={`rotate(${tip * 11}deg) scale(${1 + tip * 0.36})`} keys={[[0, 0.42, 0.5, 1.02], [t(3.8), 0.38, 0.5, 1.12]]}/>;
};

// b30: "You're pulling loaves out of the oven. / There's a sound like the sky cracking in half."  The screen itself breaks.
const CRACK: [number, number][] = [[0, 360], [210, 450], [330, 380], [560, 540], [700, 470], [930, 610], [1080, 520], [1300, 680], [1450, 590], [1690, 740], [1920, 660]];
const LINE = CRACK.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
const EDGE = CRACK.map(([x, y]) => `${x}px ${y}px`).join(', ');
const B30: React.FC<P> = () => {
  const f = useCurrentFrame(), loaves = t(1.54), sound = t(4.36), crack = t(4.9), half = t(5.46);
  const view = <Scene n="s60-pulling-loaves" f={Math.min(f, sound)} keys={[[0, 0.45, 0.5, 1.15], [loaves, 0.3, 0.55, 1.7], [sound, 0.27, 0.55, 2.0]]}/>;
  if (f < half) return <AbsoluteFill style={{transform: `${shake(f, sound, 9, 16)} ${shake(f, crack, 20, 18)}`, background: INK}}>{view}<Svg><Draw d={LINE} p={ramp(f, crack, crack + 7, 0, 1, Easing.linear)} w={22}/></Svg></AbsoluteFill>;
  const gap = ramp(f, half, half + 34, 10, 430, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{background: '#17151a', overflow: 'hidden'}}>
      {([[`0 0, 1920px 0, 1920px ${CRACK[10][1]}px, ${[...CRACK].reverse().map(([x, y]) => `${x}px ${y}px`).join(', ')}`, -1], [`${EDGE}, 1920px 1080px, 0 1080px`, 1]] as [string, number][]).map(([poly, dir]) => (
        <AbsoluteFill key={dir} style={{transform: `translate(${dir * gap * 0.12}px, ${dir * gap}px) rotate(${dir * gap * 0.006}deg)`}}><AbsoluteFill style={{clipPath: `polygon(${poly})`}}>{view}</AbsoluteFill><Svg><path d={LINE} fill="none" stroke={INK} strokeWidth={20} strokeLinejoin="round"/></Svg></AbsoluteFill>
      ))}
    </AbsoluteFill>
  );
};

const cards: CardRow[] = [
  ['b21', B21, 'b22'], ['b22', B22, 'b23'], ['b23', B23, 'b24'], ['b24', B24, 'b25'], ['b25', B25, 'b26'], ['b26', B26, 'b27'], ['b27', B27, 'b28'], ['b28', B28, 'b29'], ['b29', B29, 'b30'], ['b30', B30, 'b31'],
];
const hits: Hit[] = [
  ['b21', 'slam_thud', 0.45, 1.35, 2.7], ['b21', 'whoosh', 0.35, 3.8], ['b21', 'swish', 0.4, 4.05], ['b21', 'pop', 0.45, 5.64, 6.3],
  ['b22', 'pop', 0.35, 1.44, 3.4, 3.65], ['b22', 'slam_thud', 0.4, 5.88, 7.06], ['b22', 'swish', 0.4, 6.12], ['b22', 'pop', 0.35, 8.06],
  ['b23', 'swish', 0.25, 1.8, 2.3, 2.75], ['b23', 'slam_thud', 0.6, 3.75, 4.42], ['b23', 'slam_thud', 0.4, 5.28], ['b23', 'swish', 0.45, 5.9], ['b23', 'slam_thud', 0.8, 6.73],
  ['b24', 'swish', 0.4, 0.7], ['b24', 'tick', 0.4, 1.5, 1.65, 1.8, 1.95], ['b24', 'pop', 0.4, 2.18, 5.78, 6.74], ['b24', 'slam_thud', 0.4, 2.9, 7.16], ['b24', 'slam_thud', 0.7, 4.4], ['b24', 'tick', 0.45, 8.6, 9.0, 9.5],
  ['b25', 'slam_thud', 0.3, 0.1], ['b25', 'pop', 0.4, 1.76, 3.26, 3.54], ['b25', 'slam_thud', 0.4, 2.68], ['b25', 'swish', 0.4, 6.32, 9.65],
  ['b27', 'whoosh', 0.35, 0.94], ['b27', 'pop', 0.4, 1.48, 2.78, 2.95, 3.11, 3.28, 3.45, 3.61, 3.78], ['b27', 'swish', 0.5, 4.3], ['b27', 'slam_thud', 0.55, 5.82],
  ['b28', 'pop', 0.35, 0.1, 0.24], ['b28', 'whoosh', 0.3, 1.1], ['b28', 'slam_thud', 0.4, 1.62, 2.02, 2.42], ['b28', 'slam_thud', 0.6, 3.82, 4.15, 5.56],
  ['b29', 'whoosh', 0.35, 2.2], ['b30', 'slam_thud', 0.6, 4.36], ['b30', 'slam_thud', 0.7, 4.9], ['b30', 'whoosh', 0.5, 5.46],
];
export const MINUTE3: Part = {cards, hits};
