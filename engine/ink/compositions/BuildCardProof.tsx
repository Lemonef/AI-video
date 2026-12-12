// ep04 explain-card proof (Zen 2026-12-12): no card template. The whole card becomes the thing the sentence is about
// (quiz show, washing line, warning sign, scratched wall) and every piece lands on its spoken word.
// Word times come from Whisper on vo/b13, b16, b17, b19. Public dir = a slim folder with ink/stickers, vo, sfx.
import React from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';

const FPS = 30;
export const t = (sec: number) => Math.round(sec * FPS);
export const INK = '#1d1a18', PAPER = '#f5eedb', RED = '#c8372d', MAROON = '#7a1f1f', YELLOW = '#ffd84d';
const HAND = "'Ink Free','Segoe Print',cursive";
const MARKER = 'AntonBuildCard';
const W = 1920, H = 1080;

// card starts and lengths follow the voice files (b13 13.75 s, b16 9.75 s, b17 4.75 s, b19 8.44 s, 0.3 s gaps)
const A0 = 0, B0 = 421, C0 = 723, D0 = 875;
const OVERLAP = 12; // the old card stays underneath while the next one arrives
export const BUILD_CARD_PROOF_FRAMES = 1134;

if (typeof FontFace !== 'undefined') {
  const handle = delayRender('build card font');
  const url = new URL('../../shared/fonts/Anton-Regular.ttf', import.meta.url).href;
  new FontFace(MARKER, `url(${url})`).load()
    .then((face) => { document.fonts.add(face); continueRender(handle); })
    .catch((err) => cancelRender(err));
}

// ---------- motion ----------
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ramp = (f: number, a: number, b: number, from = 0, to = 1, easing = Easing.out(Easing.cubic)) => interpolate(f, [a, b], [from, to], {...clamp, easing});
export const pop = (f: number, at: number) => f < at ? 0 : spring({frame: f - at, fps: FPS, config: {damping: 11, stiffness: 190, mass: 0.7}});
export const soft = (f: number, at: number) => f < at ? 0 : spring({frame: f - at, fps: FPS, config: {damping: 16, stiffness: 120, mass: 0.8}});
/** Glide between values: [[frame, value], ...]; the first value holds before its frame. */
export const glide = (f: number, keys: [number, number][]) => keys.slice(1).reduce((v, [at, to], i) => v + soft(f, at) * (to - keys[i][1]), keys[0][1]);
export const slam = (f: number, at: number, from = 2) => ramp(f, at, at + 5, from, 1, Easing.in(Easing.quad));
export const shake = (f: number, at: number, px: number, len = 10) => {
  const k = f < at || f > at + len ? 0 : 1 - (f - at) / len;
  return `translate(${Math.sin(f * 2.4) * px * k}px, ${Math.cos(f * 3.1) * px * k}px)`;
};

// ---------- drawing helpers (not templates) ----------
/** Anything centred on a point. */
export const At: React.FC<{x: number; y: number; s?: number; sx?: number; r?: number; o?: number; children: React.ReactNode}> = ({x, y, s = 1, sx = 1, r = 0, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translate(-50%, -50%) rotate(${r}deg) scale(${s * sx}, ${s})`}}>{children}</div>
);
const DIE = [[6, 0], [-6, 0], [0, 6], [0, -6], [4, 4], [-4, 4], [4, -4], [-4, -4]].map(([x, y]) => `drop-shadow(${x}px ${y}px 0 #fff)`).join(' ') + ' drop-shadow(0 9px 0 rgba(0,0,0,.2))';
export const Pic: React.FC<{n: string; h: number; die?: boolean}> = ({n, h, die}) => (
  <Img src={staticFile(`ink/stickers/${n}.png`)} style={{height: h, display: 'block', filter: die ? DIE : undefined}}/>
);
export const Marker: React.FC<{size: number; color?: string; line?: number; children: React.ReactNode}> = ({size, color = INK, line = 0, children}) => (
  <div style={{fontFamily: MARKER, fontSize: size, lineHeight: 1.1, color, whiteSpace: 'nowrap', letterSpacing: size * 0.015, WebkitTextStroke: line ? `${line}px ${INK}` : undefined, paintOrder: 'stroke fill'}}>{children}</div>
);
export const Hand: React.FC<{size?: number; color?: string; children: React.ReactNode}> = ({size = 56, color = INK, children}) => (
  <div style={{fontFamily: HAND, fontWeight: 700, fontSize: size, lineHeight: 1.1, color, whiteSpace: 'nowrap'}}>{children}</div>
);
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>;
/** A stroke that draws itself; p = 0..1. */
export const Draw: React.FC<{d: string; p: number; w: number; c?: string}> = ({d, p, w, c = INK}) => p <= 0 ? null : (
  <path d={d} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - p} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/>
);

// ---------- A: QUIZ SHOW ----------
const CLUES: {n: string; label: string; at: number; h: number; photo?: string}[] = [
  {n: 'tap', label: 'running water', at: t(2.0), h: 230},
  {n: 'fountain', label: 'fountains', at: t(3.14), h: 290, photo: 'b13_fountain'},
  {n: 'bath_tub', label: '4+ public baths', at: t(5.06), h: 280, photo: 'b13_baths'},
  {n: 'food_counter', label: 'hot food', at: t(6.9), h: 270},
];
const TILE_SCALE = [1.35, 1.25, 1.12, 1]; // fewer tiles on screen = bigger tiles
const TILE_GAP = 430;
const tileX = (i: number, shown: number) => W / 2 + (i - (shown - 1) / 2) * TILE_GAP * TILE_SCALE[shown - 1];
const COUNTERS = 12;

const Town: React.FC<{x: number; y: number; w: number; p: number}> = ({x, y, w, p}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x - w / 2, top: y - w * 295 / 1555 + (1 - p) * 320, width: w}}><Img src={staticFile('ink/stickers/town_row.png')} style={{width: w, display: 'block'}}/></div>
);

/** photos = show the real place on a clue tile where we have one. */
export const QuizShow: React.FC<{photos?: boolean}> = ({photos}) => {
  const f = useCurrentFrame();
  const small = soft(f, t(1.6));
  const out = t(9.88), btn = t(10.1), pick = t(12.6);
  const drop = ramp(f, out, out + 8, 0, 1150, Easing.in(Easing.quad));
  const left = glide(f, [[0, -480], [btn, 490]]), right = glide(f, [[0, 2400], [btn, 1430]]);
  const lit = f >= pick ? Math.floor((f - pick) / 8) % 2 : -1;
  const button = (x: number, color: string, letter: string, on: boolean, children: React.ReactNode) => (
    <div style={{position: 'absolute', left: x - 410, top: 330, width: 820, height: 580, transform: `scale(${on ? 1.03 : 1})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 48, background: color, border: `12px solid ${INK}`, boxShadow: on ? `0 0 0 16px ${YELLOW}, 0 0 0 26px ${INK}` : `0 16px 0 ${INK}`, overflow: 'hidden'}}>{children}</div>
      <div style={{position: 'absolute', left: -30, top: -50, width: 130, height: 130, borderRadius: 65, background: on ? YELLOW : PAPER, border: `10px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Marker size={84}>{letter}</Marker></div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: '#2f5d8a', overflow: 'hidden'}}>
      <Svg>
        <g transform={`rotate(${f * 0.05} 960 540)`}>
          {Array.from({length: 12}, (_, i) => {
            const a = i * Math.PI / 6, b = a + Math.PI / 12;
            return <polygon key={i} points={`960,540 ${960 + 1500 * Math.cos(a)},${540 + 1500 * Math.sin(a)} ${960 + 1500 * Math.cos(b)},${540 + 1500 * Math.sin(b)}`} fill="#3f78ad"/>;
          })}
        </g>
        {[26, H - 26].map((y, r) => Array.from({length: 24}, (_, i) => (
          <circle key={`${r}-${i}`} cx={40 + i * 80} cy={y} r={14} stroke={INK} strokeWidth={5} fill={(i + r + Math.floor(f / 10)) % 2 ? YELLOW : '#a8842a'}/>
        )))}
      </Svg>

      <At x={960} y={interpolate(small, [0, 1], [440, 135])} s={pop(f, t(0.1)) * interpolate(small, [0, 1], [1, 0.46])} r={-3}><Marker size={270} color={YELLOW} line={26}>QUICK GUESS</Marker></At>

      <AbsoluteFill style={{transform: `translateY(${drop}px)`}}>
        {f < out + 9 && CLUES.map((c, i) => {
          if (f < c.at) return null;
          const later = CLUES.slice(i + 1);
          const x = glide(f, [[c.at, tileX(i, i + 1)], ...later.map((l, k): [number, number] => [l.at - 2, tileX(i, i + 2 + k)])]);
          const s = glide(f, [[c.at, TILE_SCALE[i]], ...later.map((l, k): [number, number] => [l.at - 2, TILE_SCALE[i + 1 + k]])]);
          return (
            <At key={c.n} x={x} y={545} s={s} sx={ramp(f, c.at, c.at + 6)} r={Math.sin(f / 22 + i * 1.7) * 0.8}>
              <div style={{width: 390, height: 470, boxSizing: 'border-box', borderRadius: 30, background: PAPER, border: `10px solid ${INK}`, boxShadow: `0 12px 0 ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '34px 0 22px'}}>
                <div style={{height: 310, display: 'flex', alignItems: 'center', transform: `scale(${pop(f, c.at + 3)}) rotate(${Math.sin(f / 14 + i) * 1.5}deg)`}}>{photos && c.photo ? <Img src={staticFile(`ink/photos/${c.photo}.jpg`)} style={{width: 344, height: 300, objectFit: 'cover', objectPosition: '45% 60%', border: `7px solid ${INK}`, borderRadius: 16}}/> : <Pic n={c.n} h={c.h} die/>}</div>
                <Hand size={52}>{c.label}</Hand>
              </div>
            </At>
          );
        })}
        {f < out + 9 && Array.from({length: COUNTERS}, (_, i) => {
          const at = t(7.1) + i * 3;
          return f < at ? null : <At key={i} x={150 + i * (W - 300) / (COUNTERS - 1)} y={ramp(f, at, at + 7, 620, 925, Easing.bounce)} s={pop(f, at)}><Pic n="food_counter" h={112} die/></At>;
        })}
      </AbsoluteFill>

      {f >= btn && button(left, '#e0653f', 'A', lit === 0, <>
        <Town x={398} y={400} w={560} p={soft(f, t(11.12) + 5)}/><Town x={398} y={485} w={690} p={soft(f, t(11.12) + 3)}/><Town x={398} y={574} w={830} p={soft(f, t(11.12) + 1)}/>
        {f >= t(11.12) && <At x={398} y={125} s={slam(f, t(11.12), 1.3)}><Marker size={150} color={PAPER} line={20}>BIG CITY?</Marker></At>}
      </>)}
      {f >= btn && button(right, '#4f9d69', 'B', lit === 1, <>
        <Town x={398} y={520} w={470} p={soft(f, t(12.06) + 1)}/>
        <div style={{position: 'absolute', left: 0, right: 0, top: 518, height: 60, background: '#3b7d52', borderTop: `8px solid ${INK}`}}/>
        {f >= t(12.06) && <At x={415} y={130} s={slam(f, t(12.06), 1.3)}><Marker size={124} color={PAPER} line={18}>SMALL TOWN?</Marker></At>}
      </>)}

      <At x={glide(f, [[0, 960], [t(1.6), 1730], [btn, 960]])} y={glide(f, [[0, 800], [t(1.6), 175], [btn, 600]])} s={pop(f, t(0.35)) * glide(f, [[0, 1], [t(1.6), 0.62], [btn, 0.72]])} r={f > t(1.6) ? (Math.floor(f / 15) % 2 ? 6 : -6) : Math.sin(f / 4) * 4}><Pic n="stopwatch" h={330} die/></At>
    </AbsoluteFill>
  );
};

// ---------- B: WASHING LINE ----------
const ropeY = (x: number, top = 190) => top + 46 * (1 - ((x - 960) / 960) ** 2);
/** Hangs its child from the rope with a peg and swings when it lands. */
const Hang: React.FC<{x: number; at: number; f: number; string?: number; jolt?: number; top?: number; children: React.ReactNode}> = ({x, at, f, string = 0, jolt = 1e9, top, children}) => {
  if (f < at) return null;
  const swing = (from: number, amp: number) => f < from ? 0 : amp * Math.exp(-(f - from) / 16) * Math.cos((f - from) / 4.2);
  const r = swing(at, 15) + swing(jolt, 11) + Math.sin(f / 19 + x) * 1.3;
  const fall = ramp(f, at, at + 5, -420, 0, Easing.in(Easing.quad));
  return (
    <div style={{position: 'absolute', left: x, top: ropeY(x, top), transform: `translateY(${fall}px) rotate(${r}deg)`, transformOrigin: '0 0', width: 0}}>
      {string > 0 && <div style={{position: 'absolute', left: -4, top: 0, width: 8, height: string + 110, background: INK}}/>}
      <div style={{position: 'absolute', top: string, transform: 'translateX(-50%)', left: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>{children}</div>
      <div style={{position: 'absolute', left: -13, top: -24, width: 26, height: 62, boxSizing: 'border-box', background: '#c99a5b', border: `5px solid ${INK}`, borderRadius: 7}}/>
    </div>
  );
};
const Cloth: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: PAPER, border: `9px solid ${INK}`, borderRadius: '6px 6px 20px 14px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
);
const TITLE = 'LAUNDRY'.split('');

export const WashingLine: React.FC = () => {
  const f = useCurrentFrame();
  const urine = t(4.38), pull = t(5.35);
  const arrive = ramp(f, 0, 9, -H, 0);
  const yellow = f >= urine;
  const pulled = ramp(f, pull, pull + 11, 0, -2300, Easing.in(Easing.cubic));
  const up = soft(f, t(2.02) - 3);
  const doorX = ramp(f, pull + 3, pull + 14, 2500, 1260);
  const walk = ramp(f, t(6.3), t(7.6), -200, 480, Easing.linear);
  const steps = f < t(7.6) && f > t(6.3);
  return (
    <AbsoluteFill style={{transform: `translateY(${arrive}px)`}}>
      <AbsoluteFill style={{overflow: 'hidden', background: yellow ? '#e2b93b' : '#d9aaa5', transform: shake(f, urine, 14)}}>
        <div style={{position: 'absolute', left: -40, right: -40, top: 880, bottom: -40, background: yellow ? '#c99a2a' : '#c58f8a', borderTop: `10px solid ${INK}`}}/>
        <Svg><path d={`M-40 ${ropeY(0)} Q960 ${ropeY(960) + 46} 1960 ${ropeY(W)}`} fill="none" stroke={INK} strokeWidth={10}/></Svg>

        <div style={{position: 'absolute', inset: 0, transform: `translateX(${pulled}px)`}}>
          <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 60px', transform: `translateY(${up * -118}px) scale(${1 - up * 0.42})`}}>
            {TITLE.map((l, i) => <Hang key={i} x={390 + i * 190} at={t(0.4) + i * 2} f={f} jolt={urine}><div style={{height: 14}}/><Cloth w={166} h={196}><Marker size={140}>{l}</Marker></Cloth></Hang>)}
          </div>
          <Hang x={290} at={t(2.02)} f={f} jolt={urine}><Pic n="toga" h={510} die/></Hang>
          <Hang x={740} at={t(2.72)} f={f} string={100} jolt={urine}>
            <svg width={248} height={318} viewBox="-105 -140 210 270" style={{filter: DIE, overflow: 'visible'}}><path d="M0 -128 C42 -62 88 -14 88 38 A88 88 0 0 1 -88 38 C-88 -14 -42 -62 0 -128 Z" fill="#6fa8c4" stroke={INK} strokeWidth={10}/><path d="M-48 36 A50 50 0 0 0 -8 84" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round"/></svg>
            <Hand size={72}>water</Hand>
          </Hang>
          <Hang x={1160} at={t(3.76)} f={f} string={100} jolt={urine}><Pic n="soda_box" h={340} die/><Hand size={72}>soda</Hand></Hang>
          <Hang x={1610} at={urine - 4} f={f} string={60}><Pic n="jar" h={440} die/></Hang>
          {f >= urine + 3 && <At x={1560} y={815} s={slam(f, urine + 3, 2.4)} r={-6}><Cloth w={590} h={220}><Marker size={185} color={MAROON}>URINE.</Marker></Cloth></At>}
        </div>

        {f >= pull && <At x={doorX} y={628}><Pic n="door_jars" h={640}/></At>}
        <Svg><Draw d="M1262 660 C1180 560 900 590 868 770 C840 960 1010 1010 1140 985 C1290 955 1320 790 1235 660" p={ramp(f, t(5.64) + 6, t(5.64) + 18)} w={18} c={RED}/></Svg>
        {f >= t(6.3) && <At x={walk} y={712 - (steps ? Math.abs(Math.sin(f / 3)) * 14 : 0)} r={steps ? Math.sin(f / 3) * 3 : -2 * soft(f, t(7.6))}><Pic n="walker_worried" h={505}/></At>}
        <Svg>
          <Draw d="M640 600 Q730 560 815 655" p={ramp(f, t(7.8), t(7.8) + 7)} w={15}/>
          <Draw d="M765 655 L820 662 L826 604" p={ramp(f, t(7.8) + 6, t(7.8) + 10)} w={15}/>
        </Svg>
        {f >= t(8.46) - 4 && <Hang x={480} at={t(8.46) - 4} f={f} string={4}><Cloth w={540} h={176}><Marker size={148}>DONATE.</Marker></Cloth></Hang>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- C: WARNING SIGN ----------
export const WarningSign: React.FC = () => {
  const f = useCurrentFrame();
  const again = t(2.4), hit = t(3.4);
  const inv = f >= again;
  const base = inv ? INK : '#f2c230', face = inv ? '#f2c230' : PAPER, text = inv ? '#f2c230' : INK;
  const flash = f >= hit && Math.floor((f - hit) / 5) % 2 === 0;
  const stripe = inv ? (flash ? '#f2c230' : RED) : INK;
  const jarKick = f >= t(1.24) ? Math.sin(f * 1.9) * 9 * Math.exp(-(f - t(1.24)) / 7) : 0;
  const tri = slam(f, 0, 2.2) * (inv ? 1.02 + 0.05 * Math.exp(-(f - again) / 4) : 1);
  const cross = f >= hit ? 1 + 0.3 * Math.exp(-(f - hit) / 5) : 1;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{background: f < 5 ? 'transparent' : `repeating-linear-gradient(135deg, ${stripe} 0 60px, ${inv ? INK : '#f2c230'} 60px 120px)`, backgroundPosition: `${f * 2}px 0`, transform: `${shake(f, 5, 12, 8)} ${shake(f, hit, 16)} scale(1.03)`}}>
        {f >= 5 && <div style={{position: 'absolute', inset: 74, background: base, border: `12px solid ${inv ? '#f2c230' : INK}`, borderRadius: 26}}/>}
        <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 660px', transform: `scale(${tri})`}}>
          <Svg><path d="M960 312 L1372 966 L548 966 Z" fill={face} stroke={INK} strokeWidth={46} strokeLinejoin="round"/>{inv && <path d="M960 312 L1372 966 L548 966 Z" fill={face} stroke="#f2c230" strokeWidth={14} strokeLinejoin="round"/>}</Svg>
          <At x={960} y={745} r={jarKick}><Pic n="jar" h={372}/></At>
        </div>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 730px', transform: `scale(${cross})`}}>
          <Svg>
            <Draw d="M775 555 L1145 905" p={ramp(f, t(1.24), t(1.24) + 4)} w={62} c={INK}/><Draw d="M1145 555 L775 905" p={ramp(f, t(1.24) + 4, t(1.24) + 8)} w={62} c={INK}/>
            <Draw d="M775 555 L1145 905" p={ramp(f, t(1.24), t(1.24) + 4)} w={42} c={RED}/><Draw d="M1145 555 L775 905" p={ramp(f, t(1.24) + 4, t(1.24) + 8)} w={42} c={RED}/>
          </Svg>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: inv ? 98 : 104, display: 'flex', justifyContent: 'center', gap: 44}}>
          {(inv ? [['DO', 2.4], ['NOT', 2.52], ['DRINK!', 2.78]] as [string, number][] : [['DO', 0.02], ['NOT', 0.22], ['DRINK', 0.54]] as [string, number][]).map(([w, at]) => (
            <div key={w} style={{opacity: f >= t(at) ? 1 : 0, transform: `scale(${slam(f, t(at), 1.3)})`}}><Marker size={inv ? 158 : 148} color={text}>{w}</Marker></div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- D: THE WALL ----------
const DOODLES: string[] = [ // scratched into the free edges, left to right
  'M110 190 C170 120 250 130 290 190 C250 250 170 255 110 190 M290 190 L340 150 L340 235 Z M155 180 L157 182', // fish
  'M1640 120 L1640 210 M1670 118 L1670 212 M1700 120 L1700 208 M1730 118 L1730 212 M1620 205 L1752 130', // tally
  'M190 400 A34 34 0 1 0 191 400 M190 468 L190 590 M190 590 L150 670 M190 590 L235 665 M190 500 L270 470 M270 400 L270 540 M190 505 L130 545 M105 500 A45 45 0 1 0 106 590', // gladiator
  'M1700 420 C1660 360 1600 420 1700 500 C1800 420 1740 360 1700 420', // heart
  'M1560 700 L1800 700 L1760 760 L1600 760 Z M1680 700 L1680 580 M1680 585 L1770 675 L1680 675', // boat
  'M110 760 C150 720 180 740 195 765 C215 735 250 725 280 760', // bird
  'M480 130 C480 100 530 100 530 135 C530 180 460 180 460 130 C460 70 560 70 560 140', // spiral
  'M1460 60 L1482 110 L1535 112 L1492 145 L1508 195 L1460 165 L1415 195 L1430 145 L1387 112 L1440 110 Z', // star
  'M330 880 L420 880 L408 980 L342 980 Z M420 900 C455 900 455 945 414 945', // cup
  'M1450 900 A46 46 0 1 0 1451 900 M1436 930 L1437 931 M1470 930 L1471 931 M1452 935 L1480 960 L1452 962 M1432 978 L1470 978', // big nose
];
const LINES: {size: number; words: [string, number][]}[] = [
  {size: 150, words: [['"O WALL,', 4.04]]},
  {size: 98, words: [['I', 4.52], ['WONDER', 4.82], ['YOU', 5.16], ["HAVEN'T", 5.32]]},
  {size: 172, words: [['COLLAPSED', 5.58]]},
  {size: 98, words: [['UNDER', 5.96], ['SO', 6.28], ['MUCH', 6.56]]},
  {size: 128, words: [['BORING', 6.88], ['GRAFFITI"', 7.3]]},
];
const CRACKS: [string, number][] = [
  ['M1920 60 L1790 130 L1810 230 L1650 290', 5.58], ['M1650 290 L1560 250 L1480 330 L1500 420 L1390 450', 5.96], ['M1650 290 L1610 420 L1660 540 L1560 620', 6.28],
  ['M1390 450 L1240 430 L1150 520 L980 500', 6.56], ['M1560 620 L1600 760 L1500 860 L1540 1080', 6.88], ['M980 500 L820 560 L700 520 L560 640 L600 800 L470 1080', 7.3], ['M980 500 L930 300 L1010 180 L960 0', 7.45],
];
const PIECES: [string, number, number][] = [ // polygon, delay, spin; together they cover the whole frame
  ['0 0, 960px 0, 1010px 180px, 930px 300px, 980px 500px, 820px 560px, 700px 520px, 560px 640px, 0 560px', 4, -14],
  ['960px 0, 1920px 0, 1920px 60px, 1790px 130px, 1810px 230px, 1650px 290px, 1560px 250px, 1480px 330px, 1500px 420px, 1390px 450px, 1240px 430px, 1150px 520px, 980px 500px, 930px 300px, 1010px 180px', 6, 9],
  ['1920px 60px, 1920px 1080px, 1540px 1080px, 1500px 860px, 1600px 760px, 1560px 620px, 1660px 540px, 1610px 420px, 1650px 290px, 1810px 230px, 1790px 130px', 2, 16],
  ['0 560px, 560px 640px, 600px 800px, 470px 1080px, 0 1080px', 0, -20],
  ['560px 640px, 700px 520px, 820px 560px, 980px 500px, 1000px 1080px, 470px 1080px, 600px 800px', 1, 12],
  ['980px 500px, 1150px 520px, 1240px 430px, 1390px 450px, 1500px 420px, 1480px 330px, 1560px 250px, 1650px 290px, 1610px 420px, 1660px 540px, 1560px 620px, 1600px 760px, 1500px 860px, 1540px 1080px, 1000px 1080px', 3, -11],
];
const Bricks: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}><path d="M-14 22 L24 -16 L96 -8 L176 -20 L206 30 L190 96 L110 112 L30 104 Z" fill="#b5643f" stroke={INK} strokeWidth={8} strokeLinejoin="round"/><path d="M2 42 L200 42 M18 84 L194 80 M62 -8 L62 42 M134 -10 L134 42 M98 42 L98 82 M160 42 L160 80 M66 84 L66 106" stroke={INK} strokeWidth={5}/></g>
);

const Plaster: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{background: '#cfa985'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 830, bottom: 0, background: '#9c4a3c', borderTop: `9px solid ${INK}`}}/>
    <Svg>
      <Bricks x={1010} y={-52}/><Bricks x={1100} y={925}/>
      <path d="M760 1080 L790 1010 L750 960 M0 330 L60 350 L90 320 M1230 0 L1210 50 L1240 80" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round"/>
      {DOODLES.map((d, i) => <Draw key={i} d={d} p={ramp(f, t(0.3) + i * 5, t(0.3) + i * 5 + 13, 0, 1, Easing.linear)} w={8} c={i === 8 || i === 9 ? '#5f241b' : '#7d5842'}/>)}
      {CRACKS.map(([d, at], i) => <Draw key={i} d={d} p={ramp(f, t(at), t(at) + 6)} w={13 - i}/>)}
    </Svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 60, height: 770, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
      {LINES.map((l, i) => {
        const broken = i === 2 ? soft(f, t(5.58) + 8) : 0;
        return (
          <div key={i} style={{display: 'flex', gap: l.size * 0.28, transform: `translateY(${broken * 10}px) rotate(${broken * 3}deg)`}}>
            {l.words.map(([w, at]) => <div key={w} style={{clipPath: `inset(-20% ${100 - ramp(f, t(at), t(at) + 5, 0, 104, Easing.linear)}% -20% -4%)`}}><Hand size={l.size} color="#3d2419">{w}</Hand></div>)}
          </div>
        );
      })}
    </div>
    {f >= t(2.42) && f < t(4.5) && <At x={glide(f, [[0, 2200], [t(2.42), 1690], [t(2.8), 200], [t(3.24), 520], [t(3.7), 960], [t(4.1), 2300]])} y={glide(f, [[0, 900], [t(2.42), 260], [t(2.8), 560], [t(3.24), 230], [t(3.7), 420], [t(4.1), 900]])} r={-8}><Pic n="magnifier" h={430} die/></At>}
    {LINES.flatMap((l, i) => l.words.map(([w, at], k) => [0, 1, 2, 3, 4].map((c) => {
      const g = f - t(at);
      return g < 0 || g > 16 ? null : <div key={`${w}${c}`} style={{position: 'absolute', left: 960 + (k - (l.words.length - 1) / 2) * 300 + (c - 2) * 46, top: 190 + i * 140 + g * g * 1.5 + (c * 37 % 5) * 24, width: 13 + c * 2, height: 12, background: '#8f6a4c', transform: `rotate(${g * 14 + c * 40}deg)`}}/>;
    })))}
  </AbsoluteFill>
);

export const TheWall: React.FC = () => {
  const f = useCurrentFrame();
  const fall = t(7.72);
  if (f < fall) return <AbsoluteFill style={{transform: shake(f, t(5.58), 8)}}><Plaster f={f}/></AbsoluteFill>;
  return (
    <AbsoluteFill style={{background: INK}}>
      {PIECES.map(([poly, delay, spin], i) => {
        const g = Math.max(0, f - fall - delay);
        return <AbsoluteFill key={i} style={{transform: `translateY(${g * g * 4.2}px) rotate(${spin * g / 14}deg)`}}><AbsoluteFill style={{clipPath: `polygon(${poly})`}}><Plaster f={f}/></AbsoluteFill></AbsoluteFill>;
      })}
    </AbsoluteFill>
  );
};

// ---------- sound: [second on the card, file, volume] ----------
const HITS: [number, [number, string, number][]][] = [
  [A0, [[0.1, 'slam_thud', 0.45], [0.35, 'pop', 0.5], [1.6, 'swish', 0.4], [2.0, 'pop', 0.6], [3.14, 'pop', 0.6], [5.06, 'pop', 0.6], [6.9, 'pop', 0.6], [7.1, 'tick', 0.4], [7.4, 'tick', 0.4], [7.7, 'tick', 0.4], [8.0, 'tick', 0.4], [9.88, 'whoosh', 0.4], [11.12, 'pop', 0.6], [12.06, 'pop', 0.6], [12.6, 'tick', 0.6], [12.87, 'tick', 0.6], [13.13, 'tick', 0.6], [13.4, 'tick', 0.6]]],
  [B0, [[0.02, 'whoosh', 0.4], [0.4, 'swish', 0.4], [2.02, 'pop', 0.5], [2.72, 'pop', 0.5], [3.76, 'pop', 0.5], [4.48, 'slam_thud', 0.8], [5.4, 'whoosh', 0.45], [7.8, 'swish', 0.35], [8.46, 'pop', 0.6]]],
  [C0, [[0.14, 'slam_thud', 0.8], [1.24, 'swish', 0.5], [2.4, 'slam_thud', 0.6], [3.4, 'slam_thud', 0.8]]],
  [D0, [[5.58, 'slam_thud', 0.35], [7.75, 'slam_thud', 0.9], [7.9, 'slam_thud', 0.6]]],
];

export const BuildCardProof: React.FC = () => (
  <AbsoluteFill style={{background: INK}}>
    <Sequence from={A0} durationInFrames={B0 - A0 + OVERLAP}><QuizShow/></Sequence>
    <Sequence from={B0} durationInFrames={C0 - B0 + OVERLAP}><WashingLine/></Sequence>
    <Sequence from={C0} durationInFrames={D0 - C0}><WarningSign/></Sequence>
    <Sequence from={D0}><TheWall/></Sequence>
    {([[A0, 'b13'], [B0, 'b16'], [C0, 'b17'], [D0, 'b19']] as [number, string][]).map(([at, b]) => <Sequence key={b} from={at}><Audio src={staticFile(`vo/${b}.wav`)}/></Sequence>)}
    {HITS.flatMap(([card, hits]) => hits.map(([s, n, v]) => <Sequence key={`${card}-${s}-${n}`} from={card + t(s)} durationInFrames={45}><Audio src={staticFile(`sfx/${n}.wav`)} volume={v}/></Sequence>))}
  </AbsoluteFill>
);
