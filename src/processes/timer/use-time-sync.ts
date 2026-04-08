import { useEffect } from 'react';
import { fetchTimeOffsetMs } from '../../shared/lib/time/time-sync';
import { useTimerStore } from '../../stores/useTimerStore';

export function useTimeSync() {
  const setOffsetMs = useTimerStore((state) => state.setOffsetMs);

  useEffect(() => {
    let cancelled = false;
    async function runSync() {
      const offset = await fetchTimeOffsetMs();
      if (!cancelled && Number.isFinite(offset) && offset !== 0) {
        await setOffsetMs(offset);
      }
    }
    void runSync();
    return () => {
      cancelled = true;
    };
  }, [setOffsetMs]);
}
