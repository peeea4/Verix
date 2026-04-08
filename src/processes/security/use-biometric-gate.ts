import { useEffect, useState } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';

export function useBiometricGate() {
  const [unlocked, setUnlocked] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function unlock() {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const hasEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (!hasHardware || !hasEnrolled) {
        if (isMounted) {
          setSupported(false);
          setUnlocked(true);
        }
        return;
      }
      try {
        // Use default native prompt options to avoid platform-specific bridge mismatches.
        const result = await LocalAuthentication.authenticateAsync();
        if (isMounted) {
          setUnlocked(result.success);
        }
      } catch {
        if (isMounted) {
          setUnlocked(true);
        }
      }
    }
    void unlock();
    return () => {
      isMounted = false;
    };
  }, []);

  return { unlocked, supported };
}
