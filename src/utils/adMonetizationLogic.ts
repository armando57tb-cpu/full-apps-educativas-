export interface SponsoredAdCreative {
  id: string;
  advertiser: string;
  headline: string;
  body: string;
  ctaLabel: string;
  badge: string;
  targetUrl: string;
  accentGradient: string;
}

const SPONSORED_CREATIVES: SponsoredAdCreative[] = [
  {
    id: 'ad-becas-andes',
    advertiser: 'Red Universitaria Ecuador',
    headline: 'Becas de Lingüística e Historia Andina 2026',
    body: 'Postula gratis a cursos certificados de Kichwa, Shuar y patrimonio cultural latinoamericano.',
    ctaLabel: 'Explorar Becas',
    badge: 'Google AdMob • Educación',
    targetUrl: 'https://es.wikipedia.org/wiki/Lenguas_ind%C3%ADgenas_de_Am%C3%A9rica',
    accentGradient: 'from-amber-400 via-orange-400 to-amber-500',
  },
  {
    id: 'ad-libros-abiertos',
    advertiser: 'Biblioteca Digital Abierta',
    headline: 'Miles de Libros de Literatura Ecuatoriana Gratis',
    body: 'Lee crónicas coloniales, diccionarios bilingües y mitos ilustrados desde tu navegador.',
    ctaLabel: 'Abrir Catálogo',
    badge: 'Google AdMob • Libros',
    targetUrl: 'https://openlibrary.org/search?q=Ecuador+cultura',
    accentGradient: 'from-sky-400 via-cyan-400 to-indigo-500',
  },
  {
    id: 'ad-ajedrez-club',
    advertiser: 'Academia Andina de Ajedrez',
    headline: 'Mejora tu ELO con Aperturas Clásicas y Táctica',
    body: 'Entrenamiento guiado diario y torneos estudiantiles avalados para todos los niveles.',
    ctaLabel: 'Ver Programa',
    badge: 'Google AdMob • Estrategia',
    targetUrl: 'https://es.wikipedia.org/wiki/Ajedrez',
    accentGradient: 'from-emerald-400 via-teal-400 to-sky-500',
  },
];

/**
 * Determines whether a non-Pro user should be shown a monetizable pre-roll video ad
 * before playing an unlocked AI video in the current session.
 */
export function shouldTriggerPreRollAd(
  isPro: boolean | undefined,
  mythId: string,
  watchedPreRollIds: string[]
): boolean {
  if (isPro) return false;
  return !watchedPreRollIds.includes(mythId);
}

/**
 * Records a completed pre-roll ad view for a given myth ID without duplicates.
 */
export function markPreRollWatched(watchedIds: string[], mythId: string): string[] {
  if (watchedIds.includes(mythId)) return watchedIds;
  return [...watchedIds, mythId];
}

/**
 * Deterministically selects a high-contrast Google AdMob sponsored creative for a placement slot.
 */
export function getActiveSponsoredAdCreative(
  slotName: string,
  rotationOffset: number = 0
): SponsoredAdCreative {
  let hash = 0;
  for (let i = 0; i < slotName.length; i++) {
    hash = (hash * 31 + slotName.charCodeAt(i)) >>> 0;
  }
  const index = (hash + Math.max(0, rotationOffset)) % SPONSORED_CREATIVES.length;
  return SPONSORED_CREATIVES[index];
}
