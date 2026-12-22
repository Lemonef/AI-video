import {Easing, interpolate, random, spring} from 'remotion';
import type {Mouth} from '../puppet';

export type Word = {w: string; t: number; e: number};
export type Line = {id: string; who: 'N'|'A'|'S'|'C'; text: string; start: number; end: number; words: Word[]};
export type Take = {seconds: number; lines: Line[]};

export const fps = 30;
export const atFrame = (seconds: number) => Math.ceil(seconds * fps - 1e-7);
const token = (word: string) => word.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');

export const lineById = (take: Take, id: string): Line => {
  const line = take.lines.find((entry) => entry.id === id);
  if (!line) throw new Error(`Missing line ${id}`);
  return line;
};
const cueIndex = (words: Word[], id: string, word: string, occurrence: number) => {
  const normalized = token(word);
  const indices = words.flatMap((entry, index) => token(entry.w) === normalized ? [index] : []);
  const index = indices[occurrence];
  if (index === undefined) throw new Error(`Missing cue ${id}/${word} at occurrence ${occurrence}`);
  return index;
};

export const cue = (take: Take, id: string, word: string, occurrence = 0): number => {
  const {words} = lineById(take,id);
  return atFrame(words[cueIndex(words,id,word,occurrence)].t);
};

export const cueAfter = (take: Take, id: string, word: string, occurrence = 0): number => {
  const {words} = lineById(take,id);
  const next = words[cueIndex(words,id,word,occurrence) + 1];
  if (!next) throw new Error(`Missing word after cue ${id}/${word} at occurrence ${occurrence}`);
  return atFrame(next.t);
};

export const ease = (frame: number, start: number, end: number) =>
  interpolate(frame,[start,Math.max(start+1,end)],[0,1],{
    extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic),
  });
export const snap = (frame: number, start: number, durationInFrames: number) =>
  spring({frame:frame-start,fps,durationInFrames,config:{damping:11,stiffness:180,mass:.7}});

const shapes = ['narrow','small','wide','round'] as const;
export const speechMouth = (line: Line, frame: number, pictureEnd: number): Mouth => {
  if (line.who === 'N' || frame < atFrame(line.start) || frame >= pictureEnd) return 'closed';
  let active: {word: Word; index: number} | undefined;
  for (const [index, word] of line.words.entries()) {
    if (frame >= atFrame(word.t) && frame < atFrame(word.e) &&
      (!active || word.t >= active.word.t)) active = {word,index};
  }
  if (!active) return 'closed';

  const {word,index} = active;
  const start = Math.max(atFrame(word.t), atFrame(line.start));
  const end = Math.min(atFrame(word.e), pictureEnd);
  const continuous = line.words.some((other, i) => i !== index &&
    atFrame(other.t) < end && atFrame(other.e) >= end && atFrame(other.e) > frame);
  if (!continuous && frame > start && frame >= end - 2) return 'closed';

  const slot = Math.floor((frame-start)/3);
  const seed = `${line.id}:${index}:${token(word.w)}`;
  const order = [...shapes].sort((a,b) => random(seed+a) - random(seed+b));
  return order[slot % order.length];
};
