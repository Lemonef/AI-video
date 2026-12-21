import type {Shot} from './kit';

// Cut on the printed plan clock. Each picture holds until the next cut.
export const MINUTE1: Shot[] = [
  // Open wide with the whole soldier and the sun, then snap to the cracked lips on "you're dying" (Zen 12-21: first picture weird, not catchy).
  [0, 's01-shield', [.5,.5,1], [.54,.42,1.3]],
  [1.66, 's01-shield', [.36,.24,2.8], [.37,.26,3.5]],
  [3.6, 's02-spill', [.48,.30,1.72], [.42,.73,1.88]],
  [8.4, 'WHY?', [.5,.5,1]],
  [9.6, 's03-relay', [.24,.60,2.55]],
  [12.1, 'Treasure', [.5,.5,1]],
  [14.9, 's04-thanks', [0.5, 0.5, 1], [0.66, 0.37, 1.29]],
  [17.2, 's02-spill', [0.5, 0.27, 2.04]],
  [19.6, 's01-shield', [0.4, 0.57, 1.47], [0.34, 0.41, 1.896]],
  [22, 's05-faces', [.24,.23,2.26]],
  [23.5, 'arrian-card', [.5,.5,1]],
  [25.8, 's06-file', [.29,.70,1.77], [.71,.37,1.77]],
  [29.9, 's28-stain', [.49,.56,2.72]],
  [32.6, 's06-file', [0.53, 0.52, 1.12], [0.81, 0.22, 1.445]],
  [35.4, 'makran-basin', [.5,.5,1]],
  [40.2, 'Heat', [.5,.5,1]],
  [44.6, 'greek-bowl', [0.5, 0.5, 1], [0.5, 0.46, 1.29]],
  [49.4, 'Chart', [.5,.5,1]],
  [53.2, 's09-night', [0.72, 0.28, 1.8]],
  [56, 'Far', [.5,.5,1]],
  [59, 'makran-dawn', [.5,.5,1]],
  [62.1, 's06-file', [.62,.46,1.56], [.73,.31,1.89]],
];
