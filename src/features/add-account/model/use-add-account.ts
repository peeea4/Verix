import { useState } from 'react';
import { useAccountsStore } from '../../../entities/account/model/account.store';
import { getCurrentTexts } from '../../../shared/config/texts';

export function useAddAccount() {
  const addAccount = useAccountsStore((state) => state.addAccount);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(input: { issuer?: string; label: string; secret: string }) {
    setLoading(true);
    setError(null);
    try {
      if (!input.label.trim() || !input.secret.trim()) {
        throw new Error(getCurrentTexts().errors.addAccountValidation);
      }
      await addAccount(input);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add account');
      return false;
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, submit };
}
