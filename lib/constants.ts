import { Slice } from '@/types';

export const DEFAULT_SLICES: Slice[] = [
  { id: '1', label: '1원',       color: '#f87171' },
  { id: '2', label: '10원',      color: '#fb923c' },
  { id: '3', label: '100원',     color: '#facc15' },
  { id: '4', label: '1,000원',   color: '#4ade80' },
  { id: '5', label: '5,000원',   color: '#34d399' },
  { id: '6', label: '10,000원',  color: '#38bdf8' },
  { id: '7', label: '50,000원',  color: '#818cf8' },
  { id: '8', label: '100,000원', color: '#f472b6' },
];

export const COLOR_PALETTE = [
  '#f87171', '#fb923c', '#facc15', '#4ade80',
  '#34d399', '#38bdf8', '#818cf8', '#f472b6',
  '#e879f9', '#a78bfa', '#60a5fa', '#2dd4bf',
  '#86efac', '#fde68a', '#fca5a5', '#ffffff',
];

export const SPIN_DURATION_MS = 4500;
export const MIN_FULL_SPINS = 5;
export const MAX_FULL_SPINS = 8;
