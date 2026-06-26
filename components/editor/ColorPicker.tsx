'use client';

import { COLOR_PALETTE } from '@/lib/constants';

interface Props {
  current: string;
  onChange: (color: string) => void;
}

export default function ColorPicker({ current, onChange }: Props) {
  return (
    <div className="grid grid-cols-4 gap-1.5 p-2 bg-slate-700 rounded-xl mt-1">
      {COLOR_PALETTE.map((color) => (
        <button
          key={color}
          onClick={() => onChange(color)}
          className={`w-8 h-8 rounded-lg transition-transform hover:scale-110 cursor-pointer ${
            current === color ? 'ring-2 ring-white scale-110' : ''
          }`}
          style={{ backgroundColor: color }}
          aria-label={`색상 ${color}`}
        />
      ))}
    </div>
  );
}
