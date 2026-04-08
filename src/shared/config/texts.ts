import { textsEn } from './i18n/texts.en';
import { textsRu } from './i18n/texts.ru';
import { AppLocale, AppTexts } from './i18n/types';

export const supportedLocales: AppLocale[] = ['ru', 'en'];
export const defaultLocale: AppLocale = 'ru';

function normalizeLocale(raw: string | null | undefined): AppLocale {
  const lower = (raw ?? '').toLowerCase();
  if (lower.startsWith('en')) {
    return 'en';
  }
  return 'ru';
}

export function getTexts(locale: AppLocale): AppTexts {
  return locale === 'en' ? textsEn : textsRu;
}

export function getDeviceLocale(): AppLocale {
  const fromIntl = Intl.DateTimeFormat().resolvedOptions().locale;
  return normalizeLocale(fromIntl);
}

export function resolveTexts(locale?: AppLocale): AppTexts {
  return getTexts(locale ?? getDeviceLocale());
}

let currentLocale: AppLocale = defaultLocale;

export function setCurrentLocale(locale: AppLocale) {
  currentLocale = locale;
}

export function getCurrentLocale(): AppLocale {
  return currentLocale;
}

export function getCurrentTexts(): AppTexts {
  return getTexts(currentLocale);
}

// Backward-compatible static fallback export.
export const texts: AppTexts = getTexts(defaultLocale);
