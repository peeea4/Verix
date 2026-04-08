import { useEffect, useState } from 'react';
import { useAccountsStore } from '../../../entities/account/model/account.store';
import { generateTotp } from '../../../entities/totp/lib/generate-totp';
import { useTimerStore } from '../../../stores/useTimerStore';

export type AccountCode = {
  id: string;
  issuer: string | undefined;
  label: string;
  code: string;
};

export function useAccountCodes() {
  const accounts = useAccountsStore((state) => state.accounts);
  const getDecryptedSecret = useAccountsStore((state) => state.getDecryptedSecret);
  const nowMs = useTimerStore((state) => state.nowMs);
  const [codes, setCodes] = useState<AccountCode[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function buildCodes() {
      const next: Array<AccountCode | null> = await Promise.all(
        accounts.map(async (account) => {
          try {
            const secret = await getDecryptedSecret(account.id);
            const code = generateTotp({
              secret,
              nowMs,
              digits: account.digits,
              period: account.period,
              algorithm: account.algorithm,
            });
            return {
              id: account.id,
              issuer: account.issuer,
              label: account.label,
              code,
            };
          } catch {
            return null;
          }
        }),
      );
      if (isMounted) {
        setCodes(next.filter((item): item is AccountCode => item !== null));
      }
    }

    void buildCodes();

    return () => {
      isMounted = false;
    };
  }, [accounts, getDecryptedSecret, nowMs]);

  return codes;
}
