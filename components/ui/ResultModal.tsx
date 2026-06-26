'use client';

import { Slice } from '@/types';
import { useEffect } from 'react';

interface Props {
  result: Slice;
  onClose: () => void;
}

export default function ResultModal({ result, onClose }: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-3xl p-10 flex flex-col items-center gap-6 shadow-2xl max-w-sm w-full mx-4 animate-bounce-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="w-28 h-28 rounded-full flex items-center justify-center text-4xl shadow-lg"
          style={{ backgroundColor: result.color }}
        >
          🎉
        </div>
        <div className="text-center">
          <p className="text-slate-400 text-sm mb-1">당첨!</p>
          <p className="text-white text-3xl font-bold">{result.label}</p>
        </div>
        <button
          onClick={onClose}
          className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold rounded-full transition-colors cursor-pointer"
        >
          확인
        </button>
      </div>
    </div>
  );
}
