import type React from 'react';
import type {Take} from '../timing';

// All frame values use the composition timeline. End is exclusive.
export type Shot = React.FC<{timing: Take; frame: number; start: number; end: number}>;
export type Shots = Partial<Record<string, Shot>>;
