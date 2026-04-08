import { Appearance } from 'react-native';
import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

type ThemeState = {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setMode: (mode: ThemeMode) => void;
  syncSystemTheme: () => void;
};

function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode === 'system') {
    return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
  }
  return mode;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'system',
  resolvedTheme: resolveTheme('system'),
  setMode: (mode) => set({ mode, resolvedTheme: resolveTheme(mode) }),
  syncSystemTheme: () =>
    set((state) => ({
      resolvedTheme: state.mode === 'system' ? resolveTheme('system') : state.resolvedTheme,
    })),
}));
