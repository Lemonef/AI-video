import React from 'react';

export type Time = 'day' | 'evening' | 'night';

/** Full-frame sky and open sea. horizon = screen y of the horizon, default 430. */
export const Sea: React.FC<{time?: Time; frame?: number; horizon?: number}> = () => null;
/** Full-frame pirate beach, wide view: sea behind, walkable sand from y 640 to 1080. ship shows the pirate ship at anchor. */
export const Beach: React.FC<{time?: Time; frame?: number; ship?: boolean; tents?: boolean}> = () => null;
/** The same beach seen closer for medium shots: sand from y 820, big blurred-free shapes, nothing busy behind heads (y 200 to 700). */
export const BeachClose: React.FC<{time?: Time; frame?: number}> = () => null;
/** Full-frame view along a ship's deck: planks from y 760, rail, mast, sea behind. */
export const Deck: React.FC<{time?: Time; frame?: number; ship?: 'merchant' | 'pirate' | 'war'}> = () => null;
/** A whole ship from the side, anchored at the waterline centre, about 900 px long at scale 1. lit = lanterns for night. sail 0..1. */
export const Ship: React.FC<{x: number; y: number; scale?: number; kind: 'merchant' | 'pirate' | 'war'; facing?: 1 | -1; frame?: number; lit?: boolean; sail?: number}> = () => null;
/** Small rowing boat, anchored at the waterline centre, about 300 px long; children sit inside, behind the front side. */
export const RowBoat: React.FC<{x: number; y: number; scale?: number; frame?: number; children?: React.ReactNode}> = () => null;
/** The boss's chair: big driftwood armchair with a red cushion. Anchored at the feet; the seat is at y = -91*scale so a Puppet in pose sit fits. part draws it behind or in front of the sitter. */
export const BossChair: React.FC<{x: number; y: number; scale?: number; part?: 'all' | 'back' | 'front'}> = () => null;
/** Campfire with logs, anchored at the ground centre, flames about 150 px high. */
export const Campfire: React.FC<{x: number; y: number; scale?: number; frame: number}> = () => null;
/** Iron-bound chest full of silver coins, anchored at the ground centre, about 210 px wide. open 0..1 lifts the lid. */
export const Chest: React.FC<{x: number; y: number; scale?: number; open?: number; full?: boolean}> = () => null;
/** Heap of silver coins and cups, anchored at the ground centre, about 320 px wide. */
export const Silver: React.FC<{x: number; y: number; scale?: number}> = () => null;
/** Log or crate to sit on; the top is at y = -91*scale. */
export const Seat: React.FC<{x: number; y: number; scale?: number; kind?: 'log' | 'crate' | 'barrel'}> = () => null;
/** Hand props drawn around the wrist origin, ready for leftHand / rightHand of a Puppet (grip at 0,0; +x along the forearm). */
export const Hold: React.FC<{item: 'cup' | 'knife' | 'scroll' | 'bread' | 'fish' | 'coin' | 'spoon' | 'tray' | 'lantern' | 'drumstick'}> = () => null;
