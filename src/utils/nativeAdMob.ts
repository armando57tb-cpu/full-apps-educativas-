import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  BannerAdPosition,
  BannerAdSize,
} from '@capacitor-community/admob';

// Official Google AdMob Android Test Unit IDs (safe fallback when production env IDs are not set)
const GOOGLE_TEST_BANNER_UNIT_ID = 'ca-app-pub-3940256099942544/6300978111';
const GOOGLE_TEST_INTERSTITIAL_UNIT_ID = 'ca-app-pub-3940256099942544/1033173712';
const GOOGLE_TEST_REWARDED_UNIT_ID = 'ca-app-pub-3940256099942544/5224354917';

let adMobInitialized = false;

export function isNativeAndroidOrIos(): boolean {
  try {
    return typeof window !== 'undefined' && Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function ensureNativeAdMobInitialized(): Promise<boolean> {
  if (!isNativeAndroidOrIos()) return false;
  if (adMobInitialized) return true;
  try {
    await AdMob.initialize({
      initializeForTesting: !(import.meta.env.VITE_ADMOB_APP_ID || '').trim().startsWith('ca-app-pub-'),
    });
    adMobInitialized = true;
    return true;
  } catch {
    return false;
  }
}

export async function showNativeAdMobBanner(customUnitId?: string): Promise<void> {
  const ready = await ensureNativeAdMobInitialized();
  if (!ready) return;

  const envUnit = (import.meta.env.VITE_ADMOB_BANNER_UNIT_ID || '').trim();
  const adId =
    (customUnitId || envUnit).startsWith('ca-app-pub-')
      ? customUnitId || envUnit
      : GOOGLE_TEST_BANNER_UNIT_ID;

  try {
    await AdMob.showBanner({
      adId,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: adId === GOOGLE_TEST_BANNER_UNIT_ID,
    });
  } catch {
    // Web visual banner remains visible as safe fallback
  }
}

export async function hideNativeAdMobBanner(): Promise<void> {
  if (!isNativeAndroidOrIos()) return;
  try {
    await AdMob.hideBanner();
  } catch {
    // ignore
  }
}

export async function showNativeAdMobVideoAd(
  mode: 'preroll' | 'rewarded',
  customUnitId?: string
): Promise<boolean> {
  const ready = await ensureNativeAdMobInitialized();
  if (!ready) return false;

  const envRewarded = (import.meta.env.VITE_ADMOB_REWARDED_UNIT_ID || '').trim();
  const envInterstitial = (import.meta.env.VITE_ADMOB_INTERSTITIAL_UNIT_ID || '').trim();

  try {
    if (mode === 'rewarded') {
      const adId =
        (customUnitId || envRewarded).startsWith('ca-app-pub-')
          ? customUnitId || envRewarded
          : GOOGLE_TEST_REWARDED_UNIT_ID;
      await AdMob.prepareRewardVideoAd({
        adId,
        isTesting: adId === GOOGLE_TEST_REWARDED_UNIT_ID,
      });
      await AdMob.showRewardVideoAd();
      return true;
    }

    const adId =
      (customUnitId || envInterstitial || envRewarded).startsWith('ca-app-pub-')
        ? customUnitId || envInterstitial || envRewarded
        : GOOGLE_TEST_INTERSTITIAL_UNIT_ID;
    await AdMob.prepareInterstitial({
      adId,
      isTesting: adId === GOOGLE_TEST_INTERSTITIAL_UNIT_ID,
    });
    await AdMob.showInterstitial();
    return true;
  } catch {
    return false;
  }
}
