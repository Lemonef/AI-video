import type React from 'react';
import {Treasure} from './Treasure';
import {ArrianWrites} from './ArrianWrites';
import {EmptyFull} from './EmptyFull';
import {HeatChart} from './HeatChart';
import {SideEye} from './SideEye';
import {FarWater} from './FarWater';

// Cut v3 cards by shot name; they win over the old cards of cut v2.
export const v3cards: Record<string, React.FC> = {Treasure, ArrianWrites, EmptyFull, HeatChart, SideEye, FarWater};
