import React, {useId} from 'react';
import {IconElement, CountElement, SplitElement, HeroElement, CrossoutElement, ChecklistElement, QuoteElement, BignumElement} from './cards';
import {DocElement} from './layouts/doc';
import {MapElement} from './layouts/map';
import {TransformElement} from './layouts/transform';
import {ScaleElement} from './layouts/scale';
import {RingElement} from './layouts/ring';
import {GridElement} from './layouts/grid';
import {cancelRender, continueRender, delayRender, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Sprite, Tower, Words, Underline, useIn, INK, PAPER, ORANGE, RED, GREEN, TEAL, FONT, LINE} from '../compositions/InkProof';
import {HAND_RADIUS, scribbleEllipse} from './doodle';
import type {Color, El, SpriteEl, WordsEl, UnderlineEl, StampEl, TowerEl, CrossEl, DividerEl, ArrowEl, TicketEl, TagEl, PhotoEl, RedactEl, TickEl, CircleEl, TimelineEl, ChimneyEl, RadioEl, BarsEl, FlowEl, DocEl, TransformEl, GridEl, SlamEl} from './schema';
const progress = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const color = (c?: Color) => c ? ({orange: ORANGE, red: RED, green: GREEN, teal: TEAL, paper: PAPER}[c]) : INK;
export {color};
type Props<T> = {el: T; shotF0: number; shotF1: number};
const delay = (el: {at?: number}, f0: number) => (el.at ?? f0) - f0;
const Center: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', whiteSpace: 'nowrap'}}>{children}</div>;
const MARKER_FONT = 'Anton';
const MARKER_FONT_URL = new URL('../../shared/fonts/Anton-Regular.ttf', import.meta.url).href;
if (typeof FontFace !== 'undefined') {
  const markerFontHandle = delayRender('Ink marker font');
  new FontFace(MARKER_FONT, `url(${MARKER_FONT_URL})`, {weight: '400'}).load()
    .then((face) => { document.fonts.add(face); continueRender(markerFontHandle); })
    .catch((err) => cancelRender(err));
}
export const SpriteElement: React.FC<Props<SpriteEl>> = ({el, shotF0, shotF1}) => {
  const f = useCurrentFrame(); const d = delay(el, shotF0); const p = useIn(d);
  const moving = el.x2 !== undefined; const x = el.x + ((el.x2 ?? el.x) - el.x) * progress(f, d, shotF1 - shotF0);
  const bounce = moving && f >= d && f < shotF1 - shotF0 ? -Math.abs(Math.sin(f / 4)) * 10 : 0;
  return <g opacity={progress(f, d, d + 4)} transform={`translate(${x} ${el.y + bounce}) scale(${0.9 + 0.1 * p})`}><Sprite {...el} x={0} y={0}/></g>;
};
export const WordsElement: React.FC<Props<WordsEl>> = ({el, shotF0}) => <Center {...el}><Words text={el.text} size={el.size} color={color(el.color)} delay={delay(el, shotF0)} {...(el.font === 'marker' ? {fontFamily: MARKER_FONT, fontWeight: 400} : {})}/></Center>;
export const UnderlineElement: React.FC<Props<UnderlineEl>> = ({el, shotF0}) => <Center {...el}><Underline w={el.w} delay={delay(el, shotF0)}/></Center>;
export const StampElement: React.FC<Props<StampEl>> = ({el, shotF0}) => {
  const f = useCurrentFrame() - delay(el, shotF0); const p = useIn(delay(el, shotF0), 10);
  return <Center {...el}><div style={{border: `10px solid ${color(el.color)}`, borderRadius: HAND_RADIUS, fontFamily: FONT, fontWeight: 700, fontSize: 110, textTransform: 'uppercase', padding: '8px 28px', color: color(el.color), opacity: 0.92 * progress(f, 0, 4), transform: `translateX(${f >= 0 && f < 6 ? Math.sin(f * 4) * 6 : 0}px) rotate(${el.rot}deg) scale(${2.2 - 1.2 * p})`}}>{el.text}</div></Center>;
};
// Slam (cold open, Zen 2026-11-30 "make it impactful"): the word drops from SLAM_FROM x size to rest in SLAM_IN
// frames with an ease-in, so it lands hard instead of floating; it is fully opaque by mid-drop. Paper-white
// because it only ever sits on a dark shot. SLAM_IN is shared with the shot shake so both land on one frame.
export const SLAM_IN = 4; // frames at 30 fps ~ 0.13 s: faster than any Words entry, reads as a hit
const SLAM_FROM = 1.6;
export const SlamElement: React.FC<Props<SlamEl>> = ({el, shotF0}) => {
  const f = useCurrentFrame() - delay(el, shotF0); const p = progress(f, 0, SLAM_IN);
  return <Center {...el}><div style={{fontFamily: FONT, fontWeight: 700, fontSize: el.size, lineHeight: 1, textTransform: 'uppercase', color: PAPER, opacity: f < 0 ? 0 : progress(f, 0, SLAM_IN / 2), transform: `scale(${1 + (SLAM_FROM - 1) * (1 - p * p)})`}}>{el.text}</div></Center>;
};
export const TowerElement: React.FC<Props<TowerEl>> = ({el, shotF0}) => {
  const f = useCurrentFrame(); const id = useId().replace(/:/g, '');
  const build = el.build ? progress(f, el.build[0] - shotF0, el.build[1] - shotF0) : 1;
  const raw = el.cut ? progress(f, el.cut[1] - shotF0, el.cut[1] - shotF0 + 14) : 0; const cut = raw * raw * (3 - 2 * raw);
  const line = el.cut ? progress(f, el.cut[0] - shotF0, el.cut[0] - shotF0 + 8) : 0;
  return <g><defs><clipPath id={`${id}build`}><rect x={el.x - el.h} y={el.y - el.h * build - (build === 1 ? 20 : 0)} width={el.h * 2} height={el.h * build + (build === 1 ? 40 : 0)}/></clipPath>{[0, 1, 2].map(i => <clipPath key={i} id={`${id}s${i}`}><rect x={el.x - el.h} y={el.y - el.h * (i + 1) / 3 - (i === 2 ? 20 : 0)} width={el.h * 2} height={el.h / 3 + (i === 2 ? 20 : i === 0 ? 20 : 0)}/></clipPath>)}</defs><g clipPath={`url(#${id}build)`}>{[0, 1, 2].map(i => <g key={i} transform={i === 1 ? `translate(${30 * cut} 0)` : i === 2 ? `translate(0 ${-60 * cut}) rotate(${8 * cut} ${el.x} ${el.y - el.h * 2 / 3})` : undefined}><g clipPath={`url(#${id}s${i})`}><Tower x={el.x} y={el.y} k={el.h / 430}/></g></g>)}</g>{el.cut && [1, 2].map(i => <line key={i} x1={el.x - el.h * 0.35} x2={el.x + el.h * 0.35 * (2 * line - 1)} y1={el.y - el.h * i / 3} y2={el.y - el.h * i / 3} stroke={RED} strokeWidth={6} strokeDasharray="18 12" opacity={line > 0 ? 1 : 0}/>)}</g>;
};
// Scribbled X: each stroke bows a little and overshoots the box, the way a marker X is drawn fast.
const OVER = 1.08, BOW = 0.18;
export const CrossElement: React.FC<Props<CrossEl>> = ({el, shotF0}) => {
  const f = useCurrentFrame() - delay(el, shotF0); const rx = (el.w ?? el.size) / 2; const ry = (el.h ?? el.size) / 2;
  return <g transform={`translate(${el.x} ${el.y})`} stroke={RED} strokeWidth={22} strokeLinecap="round">{[0, 1].map(i => <path key={i} d={i ? `M${rx * OVER} ${-ry * OVER} Q${rx * BOW} ${ry * BOW} ${-rx} ${ry * OVER}` : `M${-rx * OVER} ${-ry} Q${-rx * BOW} ${ry * BOW * -1} ${rx * OVER} ${ry}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, i * 4, i * 4 + 7)} opacity={f > i * 4 ? 1 : 0}/>)}</g>;
};
// Eight-frame marker strokes match the existing hand-drawn cross and flow-arrow entrances.
export const DividerElement: React.FC<Props<DividerEl>> = ({el, shotF0}) => {const f = useCurrentFrame() - delay(el, shotF0); const p = progress(f, 0, 8); return <line x1={el.x} x2={el.x} y1={el.y1} y2={el.y1 + (el.y2 - el.y1) * p} stroke={color(el.color)} strokeWidth={LINE} strokeLinecap="round" strokeDasharray="18 14" opacity={f >= 0 ? 1 : 0}/>;};
export const ArrowElement: React.FC<Props<ArrowEl>> = ({el, shotF0}) => {const f = useCurrentFrame() - delay(el, shotF0); const p = progress(f, 0, 8); const x = el.x1 + (el.x2 - el.x1) * p; return <path d={`M${el.x1} ${el.y} L${x} ${el.y} m-22 -18 l22 18 l-22 18`} fill="none" stroke={color(el.color)} strokeWidth={LINE} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={f >= 0 ? 1 : 0}/>;};
export const TicketElement: React.FC<Props<TicketEl>> = ({el, shotF0}) => {
  const p = useIn(delay(el, shotF0)); const h = el.w * 0.38; const perf = el.w * 0.26;
  return <g transform={`translate(${el.x} ${el.y}) rotate(-3) scale(${p})`} opacity={p}><rect x={-el.w / 2} y={-h / 2} width={el.w} height={h} rx={18} fill={PAPER} stroke={INK} strokeWidth={LINE}/><line x1={perf} x2={perf} y1={-h / 2} y2={h / 2} stroke={INK} strokeWidth={4} strokeDasharray="12 10"/>{[-1, 1].map(s => <path key={s} d={`M${perf - 16} ${s * h / 2} a16 16 0 0 ${s === -1 ? 0 : 1} 32 0`} fill={PAPER} stroke={INK} strokeWidth={4}/>)}<text x={-el.w * 0.12} y={0} dominantBaseline="middle" textAnchor="middle" fontFamily={FONT} fontSize={el.w * 0.075} fill={INK}>{el.text}</text></g>;
};
const TAG_TILT = 2; // deg: hand-placed, never square to the frame
export const TagElement: React.FC<Props<TagEl>> = ({el, shotF0}) => {
  const p = useIn(delay(el, shotF0)); return <Center {...el}><div style={{background: PAPER, border: `${LINE}px solid ${INK}`, borderRadius: HAND_RADIUS, fontFamily: FONT, fontSize: 56, textTransform: 'uppercase', color: INK, padding: '10px 28px', opacity: p, transform: `rotate(${TAG_TILT}deg) scale(${0.8 + 0.2 * p})`}}>{el.text}</div></Center>;
};
export const PhotoElement: React.FC<Props<PhotoEl>> = ({el, shotF0}) => {
  const p = useIn(delay(el, shotF0)); return <Center {...el}><div style={{position: 'relative', background: '#ffffff', padding: '18px 18px 80px', boxShadow: `0 12px 28px ${INK}55`, opacity: p, transform: `translateY(${80 * (1 - p)}px) rotate(${el.rot}deg) scale(${0.9 + 0.1 * p})`}}><Img src={staticFile(el.src)} style={{display: 'block', width: el.w, height: 'auto'}}/><div style={{position: 'absolute', bottom: 18, left: 0, width: '100%', textAlign: 'center', fontFamily: FONT, fontSize: 40, color: INK}}>{el.label}</div><div style={{position: 'absolute', top: -20, left: '50%', width: 140, height: 40, background: PAPER, opacity: 0.7, transform: 'translateX(-50%) rotate(-8deg)'}}/></div></Center>;
};
export const RedactElement: React.FC<Props<RedactEl>> = ({el, shotF0}) => {const f = useCurrentFrame(); return <rect x={el.x} y={el.y} width={el.w * (el.at === undefined ? 1 : progress(f, delay(el, shotF0), delay(el, shotF0) + 8))} height={el.h} rx={6} fill={INK}/>;};
export const TickElement: React.FC<Props<TickEl>> = ({el, shotF0}) => {const f = useCurrentFrame() - delay(el, shotF0); return <path d={`M${el.x - 60} ${el.y} l40 40 l80 -80`} fill="none" stroke={GREEN} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, 0, 8)} opacity={f > 0 ? 1 : 0}/>;};
export const CircleElement: React.FC<Props<CircleEl>> = ({el, shotF0}) => {const f = useCurrentFrame() - delay(el, shotF0); const c = scribbleEllipse(el.w / 2, el.h / 2); return <path transform={`translate(${el.x} ${el.y}) rotate(${c.tilt})`} d={c.d} fill="none" stroke={RED} strokeWidth={LINE * 1.3} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, 0, 12)} opacity={f > 0 ? 1 : 0}/>;};
export const TimelineElement: React.FC<Props<TimelineEl>> = ({el, shotF0}) => {
  const f = useCurrentFrame(); const p = progress(f, el.at - shotF0, el.at - shotF0 + 15); const b = progress(f, el.bracketAt - shotF0, el.bracketAt - shotF0 + 12); const mid = (el.x1 + el.x2) / 2;
  // Paper halo under every label (paint-order stroke): timelines sit on photo plates as well as cards, so text must read on any background. Lines/path set their own stroke and are unaffected.
  return <g fontFamily={FONT} fontSize={70} textAnchor="middle" stroke={PAPER} strokeWidth={LINE * 2} strokeLinejoin="round" paintOrder="stroke"><line x1={el.x1} x2={el.x1 + (el.x2 - el.x1) * p} y1={el.y} y2={el.y} stroke={INK} strokeWidth={LINE}/><g opacity={p} fill={INK}>{[el.x1, el.x2].map(x => <line key={x} x1={x} x2={x} y1={el.y - 20} y2={el.y + 20} stroke={INK} strokeWidth={LINE}/>)}<text x={el.x1} y={el.y + 100}>{el.left}</text><text x={el.x2} y={el.y + 100}>{el.right}</text></g><path d={`M${el.x1} ${el.y - 70} Q${el.x1} ${el.y - 110} ${el.x1 + 50} ${el.y - 110} L${mid - 45} ${el.y - 110} Q${mid} ${el.y - 110} ${mid} ${el.y - 145} Q${mid} ${el.y - 110} ${mid + 45} ${el.y - 110} L${el.x2 - 50} ${el.y - 110} Q${el.x2} ${el.y - 110} ${el.x2} ${el.y - 70}`} fill="none" stroke={ORANGE} strokeWidth={LINE} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - b} opacity={b > 0 ? 1 : 0}/><text x={mid} y={el.y - 185} fill={ORANGE} opacity={b}>{el.bracket}</text></g>;
};
export const ChimneyElement: React.FC<Props<ChimneyEl>> = ({el, shotF0}) => {
  const f = useCurrentFrame(); const p = progress(f, el.at - shotF0, el.done - shotF0); const w = el.h * 0.16;
  return <g><g opacity={1 - p} transform={`translate(${el.x} ${el.y}) scale(${1 - p * 0.5} 1)`}><Tower x={0} y={0} k={el.h / 430}/></g><g opacity={p} transform={`translate(${el.x} ${el.y})`}><path d={`M${-w / 2} 0 L${-el.h * 0.055} ${-el.h} L${el.h * 0.055} ${-el.h} L${w / 2} 0 Z`} fill={INK}/><rect x={-el.h * 0.065} y={-el.h} width={el.h * 0.13} height={20} fill={INK}/>{Array.from({length: 12}, (_, i) => <path key={i} d={`M${-w * (0.34 + i * 0.01)} ${-el.h + (i + 1) * el.h / 13} h${w * (0.68 + i * 0.02)}`} stroke={PAPER} strokeWidth={2} opacity={0.18}/>)}</g>{f >= el.done - shotF0 && Array.from({length: 4}, (_, i) => {const age = ((f - (el.done - shotF0) + i * 20) % 80) / 80; return <circle key={i} cx={el.x + Math.sin(age * 5 + i) * 25} cy={el.y - el.h - age * 240} r={15 + age * 60} fill="#6b6b70" opacity={(1 - age) * 0.55}/>;})}</g>;
};
export const RadioElement: React.FC<Props<RadioEl>> = ({el, shotF0}) => {
  // Arcs rise r*RISE above the source; a source near the frame top (antenna tip) shrinks the growth to the
  // headroom so the outer wave never runs off-frame. Keep RISE in step with the 0.75 in the path below.
  const R0 = 35, GROW = 180, RISE = 0.75, STROKE = 10, PERIOD = 30;
  const span = Math.max(0, Math.min(GROW, (el.y - STROKE) / RISE - R0));
  const f = useCurrentFrame() - delay(el, shotF0); return <g fill="none" stroke={ORANGE} strokeWidth={STROKE} strokeLinecap="round">{f >= 0 && [0, 1, 2].flatMap(i => {const p = ((f + PERIOD - i * 10) % PERIOD) / PERIOD; const r = R0 + p * span; return [-1, 1].map(s => <path key={`${i}-${s}`} d={`M${el.x + s * r * 0.65} ${el.y - r * 0.75} Q${el.x + s * r * 1.3} ${el.y} ${el.x + s * r * 0.65} ${el.y + r * 0.75}`} opacity={1 - p}/>);})}</g>;
};
// Label text sizes derive from the stage's 70px timeline labels so every diagram reads at the same scale.
const LABEL = 70, SMALL = LABEL * 0.7;
const halo = {stroke: PAPER, strokeWidth: LINE * 2, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const};
export const BarsElement: React.FC<Props<BarsEl>> = ({el, shotF0}) => {
  const f = useCurrentFrame(); const max = Math.max(...el.items.map(i => i.value)); const slot = el.w / el.items.length; const bw = slot * 0.55;
  return <g fontFamily={FONT} textAnchor="middle"><line x1={el.x - el.w / 2} x2={el.x + el.w / 2} y1={el.y} y2={el.y} stroke={INK} strokeWidth={LINE}/>{el.items.map((it, i) => {
    const a = el.at - shotF0 + i * el.step; const p = progress(f, a, a + 18); const e = p * p * (3 - 2 * p); const bh = el.h * it.value / max * e; const cx = el.x - el.w / 2 + slot * (i + 0.5);
    return <g key={i}><rect x={cx - bw / 2} y={el.y - bh} width={bw} height={bh} fill={color(it.color ?? 'orange')} stroke={INK} strokeWidth={LINE}/><text x={cx} y={el.y + SMALL + 20} fontSize={SMALL} fill={INK} opacity={progress(f, a, a + 6)} {...halo}>{it.label}</text><text x={cx} y={el.y - bh - 24} fontSize={LABEL} fill={INK} opacity={progress(f, a + 12, a + 20)} {...halo}>{it.text}</text></g>;
  })}</g>;
};
export const FlowElement: React.FC<Props<FlowEl>> = ({el, shotF0}) => {
  const f = useCurrentFrame(); const n = el.items.length; const total = n * el.w + (n - 1) * el.gap; const h = el.w * 0.42;
  return <g fontFamily={FONT} textAnchor="middle">{el.items.map((txt, i) => {
    const a = el.at - shotF0 + i * el.step; const p = useInLike(f, a); const x0 = el.x - total / 2 + i * (el.w + el.gap);
    const arrow = i > 0 ? progress(f, a - 8, a) : 0;
    return <g key={i}>{i > 0 && <path d={`M${x0 - el.gap + 12} ${el.y} L${x0 - 18} ${el.y} m-22 -18 l22 18 l-22 18`} fill="none" stroke={INK} strokeWidth={LINE} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - arrow} opacity={arrow > 0 ? 1 : 0}/>}<g opacity={p} transform={`translate(${x0 + el.w / 2} ${el.y}) scale(${0.85 + 0.15 * p})`}><rect x={-el.w / 2} y={-h / 2} width={el.w} height={h} rx={20} fill={i === n - 1 && el.color ? color(el.color) : PAPER} stroke={INK} strokeWidth={LINE}/><text y={SMALL * 0.35} fontSize={SMALL} fill={INK}>{txt}</text></g></g>;
  })}</g>;
};
// Same 0..1 entrance as useIn, computed inline so it can run inside a map (hooks cannot).
const useInLike = (f: number, a: number) => {const p = progress(f, a, a + 10); return p * p * (3 - 2 * p);};
export const Element: React.FC<Props<El>> = props => {
  const el = props.el; const common = {shotF0: props.shotF0, shotF1: props.shotF1};
  switch (el.t) {
    case 'icon': return <IconElement {...common} el={el}/>;
    case 'count': return <CountElement {...common} el={el}/>;
    case 'split': return <SplitElement {...common} el={el}/>;
    case 'hero': return <HeroElement {...common} el={el}/>;
    case 'crossout': return <CrossoutElement {...common} el={el}/>;
    case 'checklist': return <ChecklistElement {...common} el={el}/>;
    case 'quote': return <QuoteElement {...common} el={el}/>;
    case 'bignum': return <BignumElement {...common} el={el}/>;
    case 'sprite': return <SpriteElement {...common} el={el}/>;
    case 'words': return <WordsElement {...common} el={el}/>;
    case 'underline': return <UnderlineElement {...common} el={el}/>;
    case 'stamp': return <StampElement {...common} el={el}/>;
    case 'tower': return <TowerElement {...common} el={el}/>;
    case 'cross': return <CrossElement {...common} el={el}/>;
    case 'divider': return <DividerElement {...common} el={el}/>;
    case 'arrow': return <ArrowElement {...common} el={el}/>;
    case 'ticket': return <TicketElement {...common} el={el}/>;
    case 'tag': return <TagElement {...common} el={el}/>;
    case 'photo': return <PhotoElement {...common} el={el}/>;
    case 'redact': return <RedactElement {...common} el={el}/>;
    case 'tick': return <TickElement {...common} el={el}/>;
    case 'circle': return <CircleElement {...common} el={el}/>;
    case 'timeline': return <TimelineElement {...common} el={el}/>;
    case 'chimney': return <ChimneyElement {...common} el={el}/>;
    case 'radio': return <RadioElement {...common} el={el}/>;
    case 'bars': return <BarsElement {...common} el={el}/>;
    case 'flow': return <FlowElement {...common} el={el}/>;
    case 'doc': return <DocElement {...common} el={el}/>;
    case 'map': return <MapElement {...common} el={el}/>;
    case 'transform': return <TransformElement {...common} el={el}/>;
    case 'scale': return <ScaleElement {...common} el={el}/>;
    case 'ring': return <RingElement {...common} el={el}/>;
    case 'grid': return <GridElement {...common} el={el}/>;
    case 'slam': return <SlamElement {...common} el={el}/>;
    default: throw new Error(`Unknown element type: ${(el as {t: string}).t}`);
  }
};
