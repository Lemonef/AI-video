import type {Shot} from './kit';

// Cut v3, from docs/briefs/ink-ep05-shots-v3.plan.md on real word times. Each picture holds until the next cut.
export const MINUTE1: Shot[] = [
  [0, 's01-shield', [.5,.5,1], [.46,.46,1.14]],
  [1.60, 's10-skin', [.52,.36,1.55], [.52,.32,1.8]],           // you're dying of thirst
  [3.94, 's02-spill', [.5,.5,1.05], [.44,.62,1.35]],            // and Alexander just poured
  [6.46, 's28-stain', [.5,.5,1.25], [.5,.53,1.8]],              // into the sand
  [8.40, 'WHY?', [.5,.5,1]],
  [9.62, 's29-runners', [.5,.5,1], [.6,.56,1.3]],
  [12.04, 'Treasure', [.5,.5,1]],
  [14.92, 's04-thanks', [.5,.5,1], [.54,.46,1.14]],
  [16.50, 's02-spill', [.42,.7,1.7], [.5,.5,1.1]],              // and he tipped it out
  [19.57, 's43-they-see', [.5,.5,1], [.5,.4,1.07]],            // the faces, drained
  [21.96, 's05-faces', [.5,.5,1.02], [.46,.42,1.1]],            // they look better
  [24.56, 'ArrianWrites', [.5,.5,1]],
  [29.89, 's28-stain', [.5,.53,1.7], [.5,.5,1]],
  [32.58, 'EmptyFull', [.5,.5,1]],
  [37.84, 'makran-basin', [.5,.5,1]],
  [40.16, 's08-supper', [.5,.5,1], [.42,.5,1.1]],
  [44.10, 'HeatChart', [.5,.5,1]],
  [49.42, 'SideEye', [.5,.5,1]],
  [53.24, 's09-night', [.5,.5,1], [.5,.55,1.07]],
  [56.78, 'FarWater', [.5,.5,1]],
  [61.56, 'makran-dawn', [.5,.5,1], [.5,.5,1.1]],
];
