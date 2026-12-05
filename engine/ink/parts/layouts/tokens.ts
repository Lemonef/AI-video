export const LABEL = 70; // card label px
export const SMALL = LABEL * 0.7; // secondary text
export const CROSS_LABEL_GAP = LABEL * 0.6; // clear space between a red cross's round-capped ends and the label under it
export const CHAR_WIDTH = 0.55; // hand lettering width estimate, per px of font size
// Card flats derive from the existing warm PAPER plus InkProof's low-chroma plate palette; darks retain enough contrast for paper lettering.
export const CARD_TONES = {white: '#ffffff', cream: '#f5eedb', mustard: '#d9b85f', sage: '#a9b89a', sky: '#9dbdca', mint: '#a9c9b4', blush: '#d9aaa5', kraft: '#b99a72', berry: '#b97b88', slate: '#4f6470', night: '#263542', plum: '#5d405d', court: '#3f4b44'} as const;
