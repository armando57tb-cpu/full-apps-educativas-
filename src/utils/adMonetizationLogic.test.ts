import test from 'node:test';
import assert from 'node:assert/strict';
import {
  shouldTriggerPreRollAd,
  markPreRollWatched,
  getActiveSponsoredAdCreative,
} from './adMonetizationLogic';

test('shouldTriggerPreRollAd triggers once per session for non-Pro users and skips for Pro', () => {
  assert.equal(shouldTriggerPreRollAd(false, 'myth-cantuna', []), true);
  const watched = markPreRollWatched([], 'myth-cantuna');
  assert.equal(shouldTriggerPreRollAd(false, 'myth-cantuna', watched), false);
  assert.equal(shouldTriggerPreRollAd(false, 'leyenda-guayas-quil', watched), true);
  assert.equal(shouldTriggerPreRollAd(true, 'leyenda-guayas-quil', []), false);
});

test('markPreRollWatched avoids duplicate myth entries', () => {
  const once = markPreRollWatched([], 'myth-cantuna');
  const twice = markPreRollWatched(once, 'myth-cantuna');
  assert.deepEqual(twice, ['myth-cantuna']);
});

test('getActiveSponsoredAdCreative returns complete non-empty Google AdMob creative metadata', () => {
  const c1 = getActiveSponsoredAdCreative('Catálogo de Leyendas y Mitos', 0);
  const c2 = getActiveSponsoredAdCreative('Catálogo de Leyendas y Mitos', 1);
  assert.ok(c1.headline.length > 5);
  assert.ok(c1.ctaLabel.length > 2);
  assert.ok(c1.badge.includes('Google AdMob'));
  assert.ok(c1.targetUrl.startsWith('https://'));
  assert.notEqual(c1.id, c2.id);
});
