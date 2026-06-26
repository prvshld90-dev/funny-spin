'use client';

import { useReducer, useEffect } from 'react';
import { Slice, SliceAction } from '@/types';
import { DEFAULT_SLICES, COLOR_PALETTE } from '@/lib/constants';

function slicesReducer(state: Slice[], action: SliceAction): Slice[] {
  switch (action.type) {
    case 'ADD_SLICE': {
      const color = COLOR_PALETTE[state.length % COLOR_PALETTE.length];
      return [...state, { id: crypto.randomUUID(), label: '새 항목', color }];
    }
    case 'REMOVE_SLICE':
      if (state.length <= 2) return state;
      return state.filter((s) => s.id !== action.id);
    case 'UPDATE_LABEL':
      return state.map((s) => s.id === action.id ? { ...s, label: action.label } : s);
    case 'UPDATE_COLOR':
      return state.map((s) => s.id === action.id ? { ...s, color: action.color } : s);
    case 'SET_SLICES':
      return action.slices;
    default:
      return state;
  }
}

const STORAGE_KEY = 'funny-spin-slices';

export function useSlices() {
  const [slices, dispatch] = useReducer(slicesReducer, DEFAULT_SLICES);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Slice[];
        if (Array.isArray(parsed) && parsed.length >= 2) {
          dispatch({ type: 'SET_SLICES', slices: parsed });
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slices));
    } catch {}
  }, [slices]);

  return { slices, dispatch };
}
