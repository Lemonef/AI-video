import type {Shot} from './kit';

// Cut on the printed plan clock. Each picture holds until the next cut.
export const MINUTE1: Shot[] = [
  // Open wide with the whole soldier and the sun, then snap to the cracked lips on "you're dying" (Zen 12-21: first picture weird, not catchy).
  [0, 's01-shield', [.5,.5,1], [.54,.42,1.3]],
  [1.66, 's01-shield', [.36,.24,2.8], [.37,.26,3.5]],
  [3.6, 's02-spill', [.48,.30,1.72], [.42,.73,1.88]],
  [8.4, 'WHY?', [.5,.5,1]],
  [9.6, 's03-relay', [.24,.60,2.55]],
  [12.1, 's03-relay', [.53,.76,2.12], [.60,.60,2.12]],
  [14.9, 's04-thanks', [.50,.5,1], [.66,.37,1.53]],
  [17.2, 's02-spill', [.50,.27,2.04], [.49,.50,1]],
  [19.6, 's01-shield', [.40,.57,1.47], [.34,.41,1.95]],
  [22, 's05-faces', [.24,.23,2.26]],
  [23.5, 'arrian-card', [.5,.5,1]],
  [25.8, 's06-file', [.29,.70,1.77], [.71,.37,1.77]],
  [29.9, 's28-stain', [.49,.56,2.72]],
  [32.6, 's06-file', [.53,.52,1.12], [.81,.22,2.68]],
  [35.4, 'makran-basin', [.5,.5,1]],
  [40.2, 's08-supper', [.30,.49,1.72], [.72,.72,1.80]],
  [44.6, 'greek-bowl', [.5,.5,1], [.5,.46,1.64]],
  [49.4, 's08-supper', [.35,.40,1.97]],
  [53.2, 's09-night', [.29,.31,1.80], [.72,.28,1.80]],
  [56, 's10-skin', [.53,.48,1.09], [.56,.20,2.55]],
  [59, 'makran-dawn', [.5,.5,1]],
  [62.1, 's06-file', [.62,.46,1.56], [.73,.31,1.89]],
];
