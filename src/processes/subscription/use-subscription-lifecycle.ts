import { useEffect } from 'react';
import { AppState } from 'react-native';
import { useSubscriptionStore } from '../../features/subscription/model/use-subscription-store';

export function useSubscriptionLifecycle() {
  const init = useSubscriptionStore((state) => state.init);
  const refresh = useSubscriptionStore((state) => state.refresh);

  useEffect(() => {
    void init();

    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        void refresh();
      }
    });

    return () => subscription.remove();
  }, [init, refresh]);
}
