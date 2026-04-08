import { create } from 'zustand';
import { AppLocale } from '../../../shared/config/i18n/types';
import { setCurrentLocale } from '../../../shared/config/texts';

export type LocaleMode = AppLocale | 'system';

type LocaleState = {
  mode: LocaleMode;
  resolvedLocale: AppLocale;
  setMode: (mode: LocaleMode) => void;
  syncSystemLocale: () => void;
};

function resolveLocale(mode: LocaleMode): AppLocale {
  if (mode === 'system') {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase();
    return locale.startsWith('en') ? 'en' : 'ru';
  }
  return mode;
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  mode: 'system',
  resolvedLocale: resolveLocale('system'),
  setMode: (mode) => {
    const resolvedLocale = resolveLocale(mode);
    setCurrentLocale(resolvedLocale);
    set({ mode, resolvedLocale });
  },
  syncSystemLocale: () => {
    const { mode } = get();
    if (mode !== 'system') {
      return;
    }
    const resolvedLocale = resolveLocale('system');
    setCurrentLocale(resolvedLocale);
    set({ resolvedLocale });
  },
}));

// Ensure initial locale is aligned.
setCurrentLocale(resolveLocale('system'));
