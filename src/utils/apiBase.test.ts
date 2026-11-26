import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CLOUD_API_BASE, resolveApiUrl } from './apiBase';

test('resolveApiUrl keeps relative /api paths on standard web builds without override', () => {
  assert.equal(resolveApiUrl('/api/ai/search', '', false), '/api/ai/search');
  assert.equal(resolveApiUrl('api/web/read', '', false), '/api/web/read');
});

test('resolveApiUrl routes to Cloud Run HTTPS base URL inside native Capacitor APK', () => {
  assert.equal(
    resolveApiUrl('/api/ai/language-practice', '', true),
    `${DEFAULT_CLOUD_API_BASE}/api/ai/language-practice`
  );
  assert.equal(
    resolveApiUrl('/api/web/search', 'https://api.yachay.ec/', true),
    'https://api.yachay.ec/api/web/search'
  );
});
