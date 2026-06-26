'use client';

import { useWheel } from '@/hooks/useWheel';
import WheelCanvas from '@/components/wheel/WheelCanvas';
import WheelPointer from '@/components/wheel/WheelPointer';
import SpinButton from '@/components/ui/SpinButton';
import ResultModal from '@/components/ui/ResultModal';
import SliceEditor from '@/components/editor/SliceEditor';

export default function Home() {
  const {
    slices,
    rotation,
    spinStatus,
    winnerIndex,
    showResult,
    spin,
    dismissResult,
    sliceDispatch,
  } = useWheel();

  return (
    <main className="min-h-screen bg-slate-900 flex flex-col items-center justify-center gap-8 px-4 py-12">
      <h1 className="text-4xl font-bold text-white tracking-tight">
        🎡 Funny Spin
      </h1>

      <div className="relative">
        <WheelPointer />
        <WheelCanvas slices={slices} rotation={rotation} />
      </div>

      <SpinButton isSpinning={spinStatus === 'spinning'} onSpin={spin} />

      <SliceEditor slices={slices} dispatch={sliceDispatch} />

      {showResult && winnerIndex !== null && (
        <ResultModal result={slices[winnerIndex]} onClose={dismissResult} />
      )}
    </main>
  );
}
