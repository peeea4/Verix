import { useMemo } from 'react';
import { useLocaleStore } from '../../../features/i18n/model/use-locale-store';
import { getTexts } from '../../config/texts';

export function useTexts() {
  const locale = useLocaleStore((state) => state.resolvedLocale);
  return useMemo(() => getTexts(locale), [locale]);
}
