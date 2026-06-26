export interface Slice {
  id: string;
  label: string;
  color: string;
}

export type SpinStatus = 'idle' | 'spinning' | 'done';

export interface WheelState {
  slices: Slice[];
  rotation: number;
  spinStatus: SpinStatus;
  winnerIndex: number | null;
  showResult: boolean;
}

export type SliceAction =
  | { type: 'ADD_SLICE' }
  | { type: 'REMOVE_SLICE'; id: string }
  | { type: 'UPDATE_LABEL'; id: string; label: string }
  | { type: 'UPDATE_COLOR'; id: string; color: string }
  | { type: 'SET_SLICES'; slices: Slice[] };
