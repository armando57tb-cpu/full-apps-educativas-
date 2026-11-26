export type AppTheme = 'dark' | 'light';

export const DEFAULT_APP_THEME: AppTheme = 'dark';
export const THEME_STORAGE_KEY = 'yachay_app_theme_v1';

/**
 * Resolves the initial theme from stored preference, defaulting safely to night mode ('dark').
 */
export function resolveInitialTheme(storedValue?: string | null): AppTheme {
  return storedValue === 'light' ? 'light' : 'dark';
}

/**
 * Toggles cleanly between night mode ('dark') and day mode ('light').
 */
export function toggleAppTheme(currentTheme: AppTheme): AppTheme {
  return currentTheme === 'dark' ? 'light' : 'dark';
}

/**
 * Synchronizes root HTML attributes, classes, and mobile browser theme-color metadata.
 */
export function applyThemeToDocument(theme: AppTheme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle('dark', theme === 'dark');
  root.classList.toggle('light', theme === 'light');
  root.style.colorScheme = theme;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : '#0f172a');
  }
}
