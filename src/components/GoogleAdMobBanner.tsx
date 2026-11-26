import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { UserProfile } from '../types';
import { getActiveSponsoredAdCreative } from '../utils/adMonetizationLogic';
import {
  isNativeAndroidOrIos,
  showNativeAdMobBanner,
  hideNativeAdMobBanner,
  showNativeAdMobVideoAd,
} from '../utils/nativeAdMob';
import { Crown, ExternalLink, Tv, Play, CheckCircle2, Sparkles, X, Maximize2 } from 'lucide-react';

interface AdMobSdkBridge {
  showBanner?: (options: { adUnitId: string; appId: string; format: 'horizontal' | 'infeed' }) => void;
  showRewardedVideo?: (options: { adUnitId: string; appId: string }) => void;
}

declare global {
  interface Window {
    admob?: AdMobSdkBridge;
  }
}

interface GoogleAdMobBannerProps {
  user: UserProfile;
  slotName: string;
  adUnitId?: string;
  format?: 'horizontal' | 'infeed';
  onOpenFreemium: () => void;
}

export const GoogleAdMobBanner: React.FC<GoogleAdMobBannerProps> = ({
  user,
  slotName,
  adUnitId,
  format = 'horizontal',
  onOpenFreemium,
}) => {
  const admobAppId = (import.meta.env.VITE_ADMOB_APP_ID || '').trim();
  const configuredUnitId = (
    adUnitId ||
    import.meta.env.VITE_ADMOB_BANNER_UNIT_ID ||
    ''
  ).trim();
  const isLiveAdMobConfigured =
    admobAppId.startsWith('ca-app-pub-') && configuredUnitId.startsWith('ca-app-pub-');

  const [rotationIdx, setRotationIdx] = useState<number>(0);
  const [sponsorPreviewOpen, setSponsorPreviewOpen] = useState<boolean>(false);

  const creative = getActiveSponsoredAdCreative(slotName, rotationIdx);

  // Rotate sponsored AdMob creative gently every 28s while visible
  useEffect(() => {
    if (user.isPro) return;
    const interval = setInterval(() => {
      setRotationIdx(prev => prev + 1);
    }, 28000);
    return () => clearInterval(interval);
  }, [user.isPro]);

  // Initialize native Google AdMob SDK banner when running inside Capacitor Android/iOS APK
  useEffect(() => {
    if (user.isPro) {
      void hideNativeAdMobBanner();
      return;
    }

    if (isNativeAndroidOrIos()) {
      void showNativeAdMobBanner(configuredUnitId || undefined);
      return;
    }

    if (!isLiveAdMobConfigured) return;
    try {
      window.admob?.showBanner?.({
        appId: admobAppId,
        adUnitId: configuredUnitId,
        format,
      });
    } catch {
      // Fallback visual AdMob banner remains active
    }
  }, [user.isPro, isLiveAdMobConfigured, admobAppId, configuredUnitId, format]);

  if (user.isPro) {
    return null;
  }

  return (
    <aside
      aria-label={`Publicidad Google AdMob - ${slotName}`}
      data-testid={`admob-unit-${slotName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
      data-admob-format={format}
      data-admob-configured={isLiveAdMobConfigured ? 'live' : 'sponsored-fallback'}
      className="rounded-2xl bg-gradient-to-r from-slate-100 via-amber-50 to-sky-50 border border-amber-300/90 p-3 sm:p-3.5 shadow-lg text-slate-900"
    >
      {/* Top Disclosure & Remove-Ads Action */}
      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200/90 text-[10px]">
        <div className="flex items-center gap-1.5 text-slate-600 min-w-0">
          <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-black uppercase tracking-wider shrink-0">
            Anuncio
          </span>
          <span className="font-extrabold text-sky-700 shrink-0">Google AdMob</span>
          <span className="hidden sm:inline text-slate-500 truncate">· {slotName}</span>
        </div>

        <button
          type="button"
          onClick={onOpenFreemium}
          className="flex items-center gap-1 text-amber-800 hover:text-amber-950 bg-amber-200/70 hover:bg-amber-300/80 px-2 py-0.5 rounded-lg font-extrabold transition shrink-0"
          title="Eliminar anuncios y desbloquear todos los módulos por $1.25 USD"
        >
          <Crown className="w-3 h-3 shrink-0" />
          <span>Quitar anuncios ($1.25)</span>
        </button>
      </div>

      {/* High-Contrast Google AdMob Banner Unit */}
      <div className="rounded-xl bg-white border border-slate-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${creative.accentGradient} text-slate-950 font-black text-sm flex items-center justify-center shrink-0 shadow-sm`}
          >
            Ad
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold text-sky-700 truncate">
              {creative.badge} · {creative.advertiser}
            </div>
            <div className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
              {creative.headline}
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug line-clamp-2">
              {creative.body}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <button
            type="button"
            onClick={() => setSponsorPreviewOpen(prev => !prev)}
            className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition whitespace-nowrap"
          >
            <span>{sponsorPreviewOpen ? 'Ocultar detalle' : creative.ctaLabel}</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </button>
        </div>
      </div>

      {sponsorPreviewOpen && (
        <div className="mt-2 p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-[11px] text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            <strong>Patrocinador:</strong> {creative.advertiser}. Este bloque sostiene el acceso gratuito de Yachay &amp; Raíces mediante Google AdMob.
          </span>
          <a
            href={creative.targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-700 font-extrabold underline shrink-0"
          >
            Abrir recurso patrocinado
          </a>
        </div>
      )}
    </aside>
  );
};

interface PreRollVideoAdStageProps {
  mythTitle: string;
  secondsRemaining: number;
  totalSeconds: number;
  user: UserProfile;
  mode?: 'preroll' | 'rewarded';
  onSkipOrContinue?: () => void;
  onClose?: () => void;
  onOpenFreemium: () => void;
}

/**
 * Full-Screen Monetizable Google AdMob Video Ad Stage rendered before Video IA playback or for Rewarded Ad unlocks.
 */
export const PreRollVideoAdStage: React.FC<PreRollVideoAdStageProps> = ({
  mythTitle,
  secondsRemaining,
  totalSeconds,
  user,
  mode = 'preroll',
  onSkipOrContinue,
  onClose,
  onOpenFreemium,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canSkip = secondsRemaining <= 0;
  const elapsedPct = Math.min(100, Math.max(0, ((totalSeconds - secondsRemaining) / totalSeconds) * 100));
  const creative = getActiveSponsoredAdCreative(`${mode}-${mythTitle}`, 0);

  useEffect(() => {
    if (user.isPro) return;
    if (isNativeAndroidOrIos()) {
      void showNativeAdMobVideoAd(mode);
      return;
    }

    const admobAppId = (import.meta.env.VITE_ADMOB_APP_ID || '').trim();
    const rewardedUnitId = (import.meta.env.VITE_ADMOB_REWARDED_UNIT_ID || '').trim();
    if (admobAppId.startsWith('ca-app-pub-') && rewardedUnitId.startsWith('ca-app-pub-')) {
      try {
        window.admob?.showRewardedVideo?.({ appId: admobAppId, adUnitId: rewardedUnitId });
      } catch {
        // Fallback interactive AdMob full-screen stage remains active
      }
    }
  }, [user.isPro, mythTitle, mode]);

  const handleRequestNativeFullscreen = () => {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen?.();
      } else {
        stageRef.current?.requestFullscreen?.();
      }
    } catch {
      // Viewport fixed inset-0 fullscreen remains active
    }
  };

  const content = (
    <div
      ref={stageRef}
      role="dialog"
      aria-modal="true"
      aria-label="Anuncio de video Google AdMob a pantalla completa"
      data-testid="preroll-ad-stage"
      className="theme-keep-dark fixed inset-0 z-[90] w-screen h-[100dvh] overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-sky-950 flex flex-col justify-between p-4 sm:p-8 text-white"
    >
      {/* Top Full-Screen AdMob Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 z-10 max-w-5xl w-full mx-auto">
        <div className="flex items-center gap-2 bg-amber-400 text-slate-950 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider shadow-lg">
          <Tv className="w-4 h-4 shrink-0" />
          <span>Anuncio Google AdMob • Pantalla Completa</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRequestNativeFullscreen}
            title="Expandir a pantalla completa del dispositivo"
            aria-label="Pantalla completa del dispositivo"
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onOpenFreemium}
            className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-400/50 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Crown className="w-3.5 h-3.5" />
            <span>Quitar anuncios ($1.25)</span>
          </button>

          {onClose && (
            <button
              type="button"
              data-testid="close-fullscreen-ad-btn"
              onClick={onClose}
              aria-label="Cerrar anuncio de pantalla completa"
              className="shrink-0 h-9 px-3 rounded-xl bg-slate-800 hover:bg-red-600/90 border border-slate-600 text-white flex items-center justify-center gap-1.5 text-xs font-extrabold transition"
            >
              <X className="w-4 h-4 shrink-0" />
              <span>Cerrar</span>
            </button>
          )}
        </div>
      </div>

      {/* Center Full-Screen Sponsored Video Ad Showcase */}
      <div className="my-auto text-center space-y-4 max-w-2xl mx-auto z-10 px-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-bold text-sky-200 shadow">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{creative.badge} • {creative.advertiser}</span>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/75 border border-amber-400/40 shadow-2xl space-y-3">
          <h4 className="text-lg sm:text-3xl font-black text-white leading-tight">
            {creative.headline}
          </h4>
          <p className="text-xs sm:text-base text-slate-200 leading-relaxed max-w-xl mx-auto">
            {creative.body}
          </p>
          <div className="pt-2">
            <a
              href={creative.targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs sm:text-sm shadow-lg transition"
            >
              <span>{creative.ctaLabel}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Ad Progress & Skip/Continue Bar */}
      <div className="space-y-3 z-10 max-w-5xl w-full mx-auto">
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-sky-400 transition-all duration-1000"
            style={{ width: `${elapsedPct}%` }}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span className="text-xs sm:text-sm text-amber-200 font-semibold">
            {mode === 'rewarded'
              ? `Desbloqueando “${mythTitle}” al finalizar el anuncio (+15 XP)...`
              : `Tu video en caricatura de “${mythTitle}” iniciará enseguida (+5 XP)`}
          </span>

          {onSkipOrContinue ? (
            <button
              type="button"
              data-testid="preroll-continue-btn"
              disabled={!canSkip}
              onClick={onSkipOrContinue}
              className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition shrink-0 ${
                canSkip
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg'
                  : 'bg-slate-800 text-slate-300 border border-slate-700 cursor-wait'
              }`}
            >
              {canSkip ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{mode === 'rewarded' ? 'Desbloquear Ahora' : 'Ver Caricatura Ahora'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Anuncio: {secondsRemaining}s</span>
                </>
              )}
            </button>
          ) : (
            <div className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-2 shrink-0 self-end sm:self-auto">
              <Play className="w-3.5 h-3.5 text-amber-300" />
              <span>Recompensa en {secondsRemaining}s</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};
