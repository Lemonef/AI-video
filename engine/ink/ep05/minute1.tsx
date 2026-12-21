import type {Shot} from './kit';

// Cut v3, from docs/briefs/ink-ep05-shots-v3.plan.md on real word times. Each picture holds until the next cut.
export const MINUTE1: Shot[] = [
  [0.00, 's01-shield', [.5,.5,1], [.46,.46,1.14]],
  [2.04, 's10-skin', [.52,.36,1.55], [.52,.32,1.8]],           // you're dying of thirst
  [4.04, 's02-spill', [.5,.5,1.05], [.44,.62,1.35]],            // and Alexander just poured
  [6.02, 's28-stain', [.5,.5,1.25], [.5,.53,1.8]],              // into the sand
  [7.92, 'WHY?', [.5,.5,1]],
  [9.87, 's29-runners', [.5,.5,1], [.6,.56,1.3]],
  [11.86, 'Treasure', [.5,.5,1]],
  [14.63, 's04-thanks', [.5,.5,1], [.54,.46,1.14]],
  [16.42, 's02-spill', [.42,.7,1.7], [.5,.5,1.1]],              // and he tipped it out
  [20.60, 's43-they-see', [.5,.5,1], [.5,.4,1.07]],            // the faces, drained
  [22.97, 's05-faces', [.5,.5,1.02], [.46,.42,1.1]],            // they look better
  [25.44, 'ArrianWrites', [.5,.5,1]],
  [30.13, 's28-stain', [.5,.53,1.7], [.5,.5,1]],
  [33.23, 'EmptyFull', [.5,.5,1]],
  [36.78, 'makran-basin', [.5,.5,1]],
  [40.17, 's08-supper', [.5,.5,1], [.42,.5,1.1]],
  [43.20, 'HeatChart', [.5,.5,1]],
  [47.50, 'SideEye', [.5,.5,1]],
  [52.33, 's09-night', [.5,.5,1], [.5,.55,1.07]],
  [54.66, 'FarWater', [.5,.5,1]],
  [60.08, 'makran-dawn', [.5,.5,1], [.5,.5,1.1]],
];
