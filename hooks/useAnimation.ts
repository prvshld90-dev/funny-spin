'use client';

import { useRef } from 'react';
import { easeOutCubic } from '@/lib/physics';

export function useAnimation() {
  const rafRef = useRef<number>(0);

  function start(
    from: number,
    to: number,
    duration: number,
    onFrame: (angle: number) => void,
    onComplete: (finalAngle: number) => void,
  ) {
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const angle = from + (to - from) * easeOutCubic(t);
      onFrame(angle);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        onComplete(to);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
  }

  function cancel() {
    cancelAnimationFrame(rafRef.current);
  }

  return { start, cancel };
}
