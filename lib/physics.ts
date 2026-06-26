import { MIN_FULL_SPINS, MAX_FULL_SPINS } from './constants';

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function computeTargetRotation(
  currentRotation: number,
  numSlices: number,
  winnerIndex: number,
): number {
  const sliceDeg = 360 / numSlices;
  // Center of winning slice in wheel-local coordinates (0° = top)
  const sliceCenter = winnerIndex * sliceDeg + sliceDeg / 2;
  // Degrees to rotate so that slice center aligns with the top pointer
  const toTop = (360 - sliceCenter % 360) % 360;
  const fullSpins =
    (MIN_FULL_SPINS + Math.floor(Math.random() * (MAX_FULL_SPINS - MIN_FULL_SPINS + 1))) * 360;
  // Small random jitter within ±40% of a slice for natural look
  const jitter = (Math.random() - 0.5) * sliceDeg * 0.8;
  return currentRotation + fullSpins + toTop + jitter;
}

export function deriveWinnerIndex(finalRotation: number, numSlices: number): number {
  const sliceDeg = 360 / numSlices;
  const normalized = (360 - (finalRotation % 360) + 360) % 360;
  return Math.floor(normalized / sliceDeg) % numSlices;
}
