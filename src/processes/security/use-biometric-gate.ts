import { useEffect, useState } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import { useSubscriptionStore } from '../../features/subscription/model/use-subscription-store';
import { DEV_BYPASS_PREMIUM } from '../../shared/config/constants';

export function useBiometricGate() {
  const isPremium = useSubscriptionStore((state) => state.isPremium);
  const [unlocked, setUnlocked] = useState(false);
  const [supported, setSupported] = useState(true);
  const [reason, setReason] = useState<string | null>(null);

  function mapAuthError(error?: string, warning?: string) {
    if (warning) {
      return warning;
    }
    switch (error) {
      case 'not_enrolled':
        return 'Биометрия не настроена на устройстве';
      case 'not_available':
        return 'Биометрия недоступна на этом устройстве';
      case 'lockout':
        return 'Биометрия временно заблокирована после неудачных попыток';
      case 'user_cancel':
        return 'Аутентификация отменена пользователем';
      case 'system_cancel':
        return 'Аутентификация отменена системой';
      case 'passcode_not_set':
        return 'На устройстве не установлен код-пароль';
      case 'authentication_failed':
        return 'Биометрическая проверка не пройдена';
      default:
        return error ?? 'Не удалось выполнить биометрическую проверку';
    }
  }

  useEffect(() => {
    let isMounted = true;

    const shouldUseBiometric = isPremium || DEV_BYPASS_PREMIUM;

    if (!shouldUseBiometric) {
      setUnlocked(true);
      setReason(null);
      return () => {
        isMounted = false;
      };
    }

    setUnlocked(false);

    async function unlock() {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const hasEnrolled = await LocalAuthentication.isEnrolledAsync();
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
      const hasBiometricType =
        supportedTypes.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION) ||
        supportedTypes.includes(LocalAuthentication.AuthenticationType.FINGERPRINT) ||
        supportedTypes.includes(LocalAuthentication.AuthenticationType.IRIS);

      if (!hasHardware || !hasEnrolled) {
        if (isMounted) {
          setSupported(false);
          setReason('Биометрия недоступна или не настроена');
          setUnlocked(true);
        }
        return;
      }
      try {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Разблокировка приложения',
          cancelLabel: 'Отмена',
          disableDeviceFallback: hasBiometricType,
          biometricsSecurityLevel: 'strong',
        });
        if (isMounted) {
          setUnlocked(result.success);
          if (!result.success) {
            setReason(mapAuthError(result.error, result.warning));
          }
        }
      } catch {
        if (isMounted) {
          setUnlocked(true);
          setReason('Ошибка вызова биометрической проверки');
        }
      }
    }
    void unlock();
    return () => {
      isMounted = false;
    };
  }, [isPremium]);

  return { unlocked, supported, reason };
}
