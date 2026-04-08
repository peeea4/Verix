import { create } from 'zustand';
import { Account, NewAccountInput } from './account.types';
import { decryptSecret, encryptSecret } from '../../../shared/lib/crypto/secret-crypto';
import { loadAccounts, saveAccounts } from '../../../shared/lib/storage/secure-storage';
import { getCurrentTexts } from '../../../shared/config/texts';

type AccountsState = {
  accounts: Account[];
  isLoaded: boolean;
  load: () => Promise<void>;
  addAccount: (input: NewAccountInput) => Promise<void>;
  removeAccount: (id: string) => Promise<void>;
  getDecryptedSecret: (id: string) => Promise<string>;
};

function generateId() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export const useAccountsStore = create<AccountsState>((set, get) => ({
  accounts: [],
  isLoaded: false,
  load: async () => {
    const accounts = await loadAccounts();
    set({ accounts, isLoaded: true });
  },
  addAccount: async (input) => {
    const normalizedSecret = input.secret.trim().replace(/\s+/g, '').toUpperCase();
    const encryptedSecret = await encryptSecret(normalizedSecret);
    const next: Account = {
      id: generateId(),
      issuer: input.issuer,
      label: input.label.trim(),
      encryptedSecret,
      digits: input.digits ?? 6,
      period: input.period ?? 30,
      algorithm: input.algorithm ?? 'SHA1',
      createdAt: new Date().toISOString(),
    };
    const updated = [...get().accounts, next];
    set({ accounts: updated });
    await saveAccounts(updated);
  },
  removeAccount: async (id) => {
    const updated = get().accounts.filter((account) => account.id !== id);
    set({ accounts: updated });
    await saveAccounts(updated);
  },
  getDecryptedSecret: async (id) => {
    const target = get().accounts.find((account) => account.id === id);
    if (!target) {
      throw new Error(getCurrentTexts().errors.accountNotFound);
    }
    return decryptSecret(target.encryptedSecret);
  },
}));
