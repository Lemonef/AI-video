import React from 'react';

/** Sulla's audience hall: marble columns, dark red wall, floor from y 700. dim = threatening version with less light. */
export const Hall: React.FC<{dim?: boolean}> = () => null;
/** Sulla's throne, anchored at the feet, seat at y = -91*scale. */
export const Throne: React.FC<{x: number; y: number; scale?: number}> = () => null;
/** Narrow Roman street at night, floor from y 740, one shuttered window, one wooden door on the right at x about 1350. */
export const NightStreet: React.FC<{frame?: number; door?: number}> = () => null;
/** Small poor bedroom at night: bed, blanket, one oil lamp, wooden door at x about 1450. door 0..1 opens inwards and lets light in. */
export const HideRoom: React.FC<{frame?: number; door?: number}> = () => null;
/** Harbour of Miletus by day: quay floor from y 700, white houses, warehouses, masts. */
export const Harbour: React.FC<{frame?: number; ships?: number}> = () => null;
/** Governor's office: desk separate, shelves of scrolls, curtain, floor from y 760. */
export const Office: React.FC<{frame?: number}> = () => null;
/** Governor's desk, anchored at the floor centre, about 620 px wide, top at y = -170*scale. */
export const Desk: React.FC<{x: number; y: number; scale?: number}> = () => null;
/** Prison entrance in bare stone, evening light, barred door in the middle, floor from y 780. */
export const Prison: React.FC<{frame?: number}> = () => null;
/** Roman dining room for a party: three couches, wall painting, floor from y 740. */
export const DiningRoom: React.FC<{frame?: number}> = () => null;
/** Couch for a reclining or sitting guest, anchored at the floor centre, about 430 px wide, seat at y = -91*scale. */
export const Couch: React.FC<{x: number; y: number; scale?: number; facing?: 1 | -1}> = () => null;
/** Open Roman square with temple fronts, bright morning, floor from y 660. */
export const Forum: React.FC<{frame?: number}> = () => null;
/** Outside of the meeting hall of the senators: wide steps and ONE huge double door in the middle (about 420 px wide, 640 px high). open 0..1. */
export const SenateDoor: React.FC<{open?: number; frame?: number}> = () => null;
/** The same door from inside a dark hall: floor from y 780, light only through the door gap. */
export const SenateInside: React.FC<{open?: number; frame?: number}> = () => null;
/** An open book page or old scroll filling most of the frame, blank, for pictures of what the old books say. children are drawn on it. */
export const OldPage: React.FC<{children?: React.ReactNode}> = () => null;
