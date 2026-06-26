'use client';

import { useState } from 'react';
import { Slice, SliceAction } from '@/types';
import ColorPicker from './ColorPicker';

interface Props {
  slice: Slice;
  canRemove: boolean;
  dispatch: React.Dispatch<SliceAction>;
}

export default function SliceRow({ slice, canRemove, dispatch }: Props) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className="flex flex-col gap-1 py-2 border-b border-slate-700 last:border-0">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowPicker((v) => !v)}
          className="w-8 h-8 rounded-lg shrink-0 border-2 border-slate-600 hover:border-white transition-colors cursor-pointer"
          style={{ backgroundColor: slice.color }}
          aria-label="색상 선택"
        />
        <input
          type="text"
          value={slice.label}
          onChange={(e) =>
            dispatch({ type: 'UPDATE_LABEL', id: slice.id, label: e.target.value })
          }
          className="flex-1 bg-slate-700 text-white rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-yellow-400"
          maxLength={12}
        />
        <button
          onClick={() => dispatch({ type: 'REMOVE_SLICE', id: slice.id })}
          disabled={!canRemove}
          className={`text-lg transition-colors cursor-pointer ${
            canRemove ? 'text-slate-400 hover:text-red-400' : 'text-slate-700 cursor-not-allowed'
          }`}
          aria-label="삭제"
        >
          🗑
        </button>
      </div>
      {showPicker && (
        <ColorPicker
          current={slice.color}
          onChange={(color) => {
            dispatch({ type: 'UPDATE_COLOR', id: slice.id, color });
            setShowPicker(false);
          }}
        />
      )}
    </div>
  );
}
