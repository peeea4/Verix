import * as SecureStore from 'expo-secure-store';
import { STORAGE_ACCOUNTS_KEY, STORAGE_TIME_OFFSET_KEY } from '../../config/constants';
import { Account } from '../../../entities/account/model/account.types';

export async function saveAccounts(accounts: Account[]) {
  await SecureStore.setItemAsync(STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
}

export async function loadAccounts(): Promise<Account[]> {
  const raw = await SecureStore.getItemAsync(STORAGE_ACCOUNTS_KEY);
  if (!raw) {
    return [];
  }
  try {
    return JSON.parse(raw) as Account[];
  } catch {
    return [];
  }
}

export async function saveTimeOffset(offsetMs: number) {
  await SecureStore.setItemAsync(STORAGE_TIME_OFFSET_KEY, `${offsetMs}`);
}

export async function loadTimeOffset(): Promise<number> {
  const raw = await SecureStore.getItemAsync(STORAGE_TIME_OFFSET_KEY);
  if (!raw) {
    return 0;
  }
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}
