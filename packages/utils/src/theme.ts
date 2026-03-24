import type { ThemeMode } from '@breezex/types';

export const THEME_STORAGE_KEY = 'theme';

export function isThemeMode(value: string | null | undefined): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function getStoredTheme(storage: Storage | null = typeof window !== 'undefined' ? window.localStorage : null): ThemeMode | undefined {
  if (!storage) {
    return undefined;
  }

  const raw = storage.getItem(THEME_STORAGE_KEY);
  if (isThemeMode(raw)) {
    return raw;
  }

  return undefined;
}

export function detectPreferredTheme(media: MediaQueryList | null = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null): ThemeMode {
  if (!media) {
    return 'light';
  }

  return media.matches ? 'dark' : 'light';
}

export function detectInitialTheme(): ThemeMode {
  const storedTheme = getStoredTheme();
  if (storedTheme) {
    return storedTheme;
  }

  return detectPreferredTheme();
}

export function applyThemeToDocument(mode: ThemeMode, root: HTMLElement | null = typeof document !== 'undefined' ? document.documentElement : null): void {
  if (!root) {
    return;
  }

  root.setAttribute('data-theme', mode);
}

export function persistTheme(mode: ThemeMode, storage: Storage | null = typeof window !== 'undefined' ? window.localStorage : null): void {
  if (!storage) {
    return;
  }

  storage.setItem(THEME_STORAGE_KEY, mode);
}
