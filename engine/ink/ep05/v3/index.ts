import type React from 'react';
import {ArrianWrites} from './ArrianWrites';
import {ClapCry} from './ClapCry';
import {Crickets} from './Crickets';
import {DontMove} from './DontMove';
import {EightYears} from './EightYears';
import {Elephants} from './Elephants';
import {EmptyFull} from './EmptyFull';
import {FarWater} from './FarWater';
import {Fork} from './Fork';
import {Gps} from './Gps';
import {GuiltTrip} from './GuiltTrip';
import {HeatChart} from './HeatChart';
import {Omen} from './Omen';
import {PersiaTent} from './PersiaTent';
import {QueenCyrus} from './QueenCyrus';
import {SameSame} from './SameSame';
import {Scoreboard} from './Scoreboard';
import {Seesaw} from './Seesaw';
import {SideEye} from './SideEye';
import {Staring} from './Staring';
import {ThreeDays} from './ThreeDays';
import {ThreeWays} from './ThreeWays';
import {Treasure} from './Treasure';
import {ManyFew, TwoBrains, WhoCarries} from './samples';

// Cut v3 cards by shot name; they win over the old cards of cut v2. Written by tools/ink/ep05_pull_builds.py.
export const v3cards: Record<string, React.FC> = {ArrianWrites, ClapCry, Crickets, DontMove, EightYears, Elephants, EmptyFull, FarWater, Fork, Gps, GuiltTrip, HeatChart, Omen, PersiaTent, QueenCyrus, SameSame, Scoreboard, Seesaw, SideEye, Staring, ThreeDays, ThreeWays, Treasure, ManyFew, TwoBrains, WhoCarries};
