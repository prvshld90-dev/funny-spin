'use client';

interface Props {
  isSpinning: boolean;
  onSpin: () => void;
}

export default function SpinButton({ isSpinning, onSpin }: Props) {
  return (
    <button
      onClick={onSpin}
      disabled={isSpinning}
      aria-label="룰렛 돌리기"
      className={`
        px-10 py-4 rounded-full text-xl font-bold tracking-wide
        transition-all duration-200 shadow-lg
        ${isSpinning
          ? 'bg-slate-600 text-slate-400 cursor-not-allowed scale-95'
          : 'bg-yellow-400 hover:bg-yellow-300 text-slate-900 hover:scale-105 active:scale-95 cursor-pointer'
        }
      `}
    >
      {isSpinning ? '돌아가는 중...' : '돌리기!'}
    </button>
  );
}
