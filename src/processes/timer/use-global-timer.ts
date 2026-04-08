import { useEffect } from 'react';
import { useTimerStore } from '../../stores/useTimerStore';

export function useGlobalTimer() {
  const init = useTimerStore((state) => state.init);
  const tick = useTimerStore((state) => state.tick);

  useEffect(() => {
    void init();
    const timer = setInterval(() => {
      tick();
    }, 1000);

    return () => clearInterval(timer);
  }, [init, tick]);
}
