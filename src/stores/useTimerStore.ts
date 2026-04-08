import { create } from 'zustand';
import { loadTimeOffset, saveTimeOffset } from '../shared/lib/storage/secure-storage';

type TimerState = {
  nowMs: number;
  offsetMs: number;
  init: () => Promise<void>;
  tick: () => void;
  setOffsetMs: (offsetMs: number) => Promise<void>;
};

export const useTimerStore = create<TimerState>((set, get) => ({
  nowMs: Date.now(),
  offsetMs: 0,
  init: async () => {
    const offsetMs = await loadTimeOffset();
    set({ offsetMs, nowMs: Date.now() + offsetMs });
  },
  tick: () => {
    const { offsetMs } = get();
    set({ nowMs: Date.now() + offsetMs });
  },
  setOffsetMs: async (offsetMs) => {
    set({ offsetMs, nowMs: Date.now() + offsetMs });
    await saveTimeOffset(offsetMs);
  },
}));
