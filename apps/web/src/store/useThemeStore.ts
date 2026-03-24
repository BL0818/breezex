import { create } from 'zustand';
import { applyThemeToDocument, detectInitialTheme, persistTheme } from '@breezex/utils';
import type { ThemeMode, ThemeState } from '@breezex/types';

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: detectInitialTheme(),
  setMode: (mode: ThemeMode) => {
    applyThemeToDocument(mode);
    persistTheme(mode);
    set({ mode });
  },
  toggleMode: () => {
    const nextMode: ThemeMode = get().mode === 'dark' ? 'light' : 'dark';
    applyThemeToDocument(nextMode);
    persistTheme(nextMode);
    set({ mode: nextMode });
  },
}));
