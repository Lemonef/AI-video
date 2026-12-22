import {random} from 'remotion';
import type {Mouth} from '../puppet';

export type Word = {w: string; t: number; e: number};
export type Line = {id: string; who: 'N'|'A'|'S'|'C'; text: string; start: number; end: number; words: Word[]};
export type Take = {lines: Line[]};

export const fps = 30;
export const atFrame = (seconds: number) => Math.ceil(seconds * fps - 1e-7);
const token = (word: string) => word.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');

export const lineById = (take: Take, id: string): Line => {
  const line = take.lines.find((entry) => entry.id === id);
  if (!line) throw new Error(`Missing line ${id}`);
  return line;
};
export const cue = (take: Take, id: string, word: string, occurrence = 0): number => {
  const match = lineById(take,id).words.filter((entry) => token(entry.w) === token(word))[occurrence];
  if (!match) throw new Error(`Missing cue ${id}/${word} at occurrence ${occurrence}`);
  return atFrame(match.t);
};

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
