import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_APP_THEME, resolveInitialTheme, toggleAppTheme } from './themeLogic';

test('resolveInitialTheme defaults to dark mode and restores light mode when stored', () => {
  assert.equal(DEFAULT_APP_THEME, 'dark');
  assert.equal(resolveInitialTheme(null), 'dark');
  assert.equal(resolveInitialTheme(undefined), 'dark');
  assert.equal(resolveInitialTheme('invalid'), 'dark');
  assert.equal(resolveInitialTheme('dark'), 'dark');
  assert.equal(resolveInitialTheme('light'), 'light');
});

test('toggleAppTheme alternates cleanly between dark (Noche) and light (Día)', () => {
  assert.equal(toggleAppTheme('dark'), 'light');
  assert.equal(toggleAppTheme('light'), 'dark');
});
