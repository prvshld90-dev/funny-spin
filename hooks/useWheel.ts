'use client';

import { useState } from 'react';
import { SpinStatus } from '@/types';
import { SPIN_DURATION_MS } from '@/lib/constants';
import { computeTargetRotation, deriveWinnerIndex } from '@/lib/physics';
import { useSlices } from './useSlices';
import { useAnimation } from './useAnimation';

export function useWheel() {
  const { slices, dispatch: sliceDispatch } = useSlices();
  const { start, cancel } = useAnimation();
  const [rotation, setRotation] = useState(0);
  const [spinStatus, setSpinStatus] = useState<SpinStatus>('idle');
  const [winnerIndex, setWinnerIndex] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  function spin() {
    if (spinStatus === 'spinning') return;
    const pickedIndex = Math.floor(Math.random() * slices.length);
    const target = computeTargetRotation(rotation, slices.length, pickedIndex);
    setSpinStatus('spinning');

    start(
      rotation,
      target,
      SPIN_DURATION_MS,
      (angle) => setRotation(angle),
      (finalAngle) => {
        const winner = deriveWinnerIndex(finalAngle, slices.length);
        setWinnerIndex(winner);
        setSpinStatus('done');
        setShowResult(true);
      },
    );
  }

  function dismissResult() {
    setShowResult(false);
    setSpinStatus('idle');
  }

  return {
    slices,
    rotation,
    spinStatus,
    winnerIndex,
    showResult,
    spin,
    dismissResult,
    sliceDispatch,
    cancel,
  };
}
