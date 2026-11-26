import { Capacitor } from '@capacitor/core';

export const DEFAULT_CLOUD_API_BASE =
  'https://ais-pre-nu5ss5wkcvtlwm3bf4h3tu-553059019437.us-east1.run.app';

/**
 * Resolves relative `/api/...` routes cleanly for both web hosting and native Capacitor APKs.
 * On web browsers it returns the relative path (`'' + path`) so localhost/Cloud Run work directly;
 * inside a packaged Android/iOS Capacitor shell it prefixes the configured HTTPS API backend URL.
 */
export function resolveApiUrl(
  path: string,
  envBaseUrl?: string,
  isNativeOverride?: boolean
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const isNative =
    typeof isNativeOverride === 'boolean'
      ? isNativeOverride
      : typeof window !== 'undefined' && Capacitor.isNativePlatform();

  const configuredBase = (envBaseUrl || '').trim().replace(/\/+$/, '');
  if (!isNative && !configuredBase) {
    return normalizedPath;
  }

  const targetBase = configuredBase || DEFAULT_CLOUD_API_BASE;
  return `${targetBase}${normalizedPath}`;
}

export function apiUrl(path: string): string {
  const envBase =
    typeof import.meta !== 'undefined'
      ? ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_API_BASE_URL || '')
      : '';
  return resolveApiUrl(path, envBase);
}
