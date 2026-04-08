import * as SecureStore from 'expo-secure-store';
import { Buffer } from 'buffer';
import { STORAGE_AES_KEY_ALIAS } from '../../config/constants';
import { getCurrentTexts } from '../../config/texts';

function toBase64(value: string): string {
  return Buffer.from(value, 'utf8').toString('base64');
}

function fromBase64(value: string): string {
  return Buffer.from(value, 'base64').toString('utf8');
}

async function getOrCreateDeviceKey() {
  const existing = await SecureStore.getItemAsync(STORAGE_AES_KEY_ALIAS);
  if (existing) {
    return existing;
  }

  const key = [
    Date.now().toString(36),
    Math.random().toString(36).slice(2),
    Math.random().toString(36).slice(2),
  ].join('_');
  await SecureStore.setItemAsync(STORAGE_AES_KEY_ALIAS, key);
  return key;
}

export async function encryptSecret(rawSecret: string): Promise<string> {
  const deviceKey = await getOrCreateDeviceKey();
  return toBase64(`${deviceKey}:${rawSecret}`);
}

export async function decryptSecret(encryptedSecret: string): Promise<string> {
  const deviceKey = await getOrCreateDeviceKey();
  const payload = fromBase64(encryptedSecret);
  const prefix = `${deviceKey}:`;
  if (!payload.startsWith(prefix)) {
    throw new Error(getCurrentTexts().errors.decryptFailed);
  }
  return payload.slice(prefix.length);
}
