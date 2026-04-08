import { useThemeStore } from '../../../features/theme/model/use-theme-store';

export function useThemePalette() {
  const theme = useThemeStore((state) => state.resolvedTheme);

  if (theme === 'light') {
    return {
      isDark: false,
      background: '#f8fafc',
      card: '#ffffff',
      border: '#cbd5e1',
      text: '#0f172a',
      mutedText: '#475569',
      primary: '#2563eb',
      danger: '#dc2626',
    };
  }

  return {
    isDark: true,
    background: '#020617',
    card: '#0f172a',
    border: '#334155',
    text: '#f8fafc',
    mutedText: '#94a3b8',
    primary: '#2563eb',
    danger: '#f87171',
  };
}
