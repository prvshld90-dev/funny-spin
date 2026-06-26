'use client';

import { useState } from 'react';
import { Slice, SliceAction } from '@/types';
import SliceRow from './SliceRow';

interface Props {
  slices: Slice[];
  dispatch: React.Dispatch<SliceAction>;
}

export default function SliceEditor({ slices, dispatch }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 bg-slate-700 hover:bg-slate-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        aria-label="편집 패널 열기"
      >
        ⚙️
      </button>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-slate-800 z-50 shadow-2xl
          flex flex-col transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h2 className="text-white font-bold text-lg">항목 편집</h2>
          <button
            onClick={() => setOpen(false)}
            className="text-slate-400 hover:text-white text-xl cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {slices.map((slice) => (
            <SliceRow
              key={slice.id}
              slice={slice}
              canRemove={slices.length > 2}
              dispatch={dispatch}
            />
          ))}
        </div>

        <div className="p-4 border-t border-slate-700">
          <button
            onClick={() => dispatch({ type: 'ADD_SLICE' })}
            className="w-full py-2.5 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold rounded-xl transition-colors cursor-pointer"
          >
            + 항목 추가
          </button>
        </div>
      </div>
    </>
  );
}
