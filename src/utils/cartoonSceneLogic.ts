import { CulturalMyth, LanguageCode } from '../types';

export type CartoonBackdropType =
  | 'quito-plaza'
  | 'coastal-river'
  | 'misty-alley'
  | 'volcano-peaks'
  | 'amazon-jungle'
  | 'sacred-lake'
  | 'cave-depths'
  | 'camelot-castle'
  | 'olympus-fire'
  | 'ocean-waves'
  | 'mesoamerica-temple';

export type CartoonHeroVariant =
  | 'stonemason'
  | 'cacique'
  | 'dama'
  | 'priest'
  | 'king'
  | 'volcano-spirit'
  | 'amazon-hero'
  | 'goddess'
  | 'explorer'
  | 'student'
  | 'titan';

export type CartoonCompanionVariant =
  | 'imp'
  | 'condor'
  | 'lantern-spirit'
  | 'giant-iwia'
  | 'macaw'
  | 'bull'
  | 'water-dragon'
  | 'flame-spark'
  | 'ant-corn'
  | 'duende-tintin';

export interface CartoonSceneConfig {
  sceneIndex: number;
  totalScenes: number;
  sceneTitle: string;
  backdrop: CartoonBackdropType;
  hero: CartoonHeroVariant;
  companion: CartoonCompanionVariant;
  skyTop: string;
  skyBottom: string;
  groundColor: string;
  accentColor: string;
  timeOfDay: 'day' | 'sunset' | 'night' | 'dawn';
  dialogueText: string;
}

/**
 * Computes which illustrated story chapter index corresponds to the current playback timestamp.
 */
export function getActiveCartoonSceneIndex(
  storyLength: number,
  currentTimeSec: number,
  durationSec: number
): number {
  if (storyLength <= 1) return 0;
  const safeDuration = Math.max(1, durationSec);
  const clampedTime = Math.max(0, Math.min(currentTimeSec, safeDuration - 0.001));
  const rawIdx = Math.floor((clampedTime / safeDuration) * storyLength);
  return Math.max(0, Math.min(rawIdx, storyLength - 1));
}

function getBackdropAndCast(mythId: string, region: CulturalMyth['region']): {
  backdrop: CartoonBackdropType;
  hero: CartoonHeroVariant;
  companion: CartoonCompanionVariant;
} {
  switch (mythId) {
    case 'myth-cantuna':
      return { backdrop: 'quito-plaza', hero: 'stonemason', companion: 'imp' };
    case 'leyenda-guayas-quil':
      return { backdrop: 'coastal-river', hero: 'cacique', companion: 'condor' };
    case 'myth-dama-tapada':
      return { backdrop: 'misty-alley', hero: 'dama', companion: 'lantern-spirit' };
    case 'leyenda-padre-almeida':
      return { backdrop: 'quito-plaza', hero: 'priest', companion: 'lantern-spirit' };
    case 'myth-excalibur':
      return { backdrop: 'camelot-castle', hero: 'king', companion: 'water-dragon' };
    case 'mito-chimborazo-tungurahua':
      return { backdrop: 'volcano-peaks', hero: 'volcano-spirit', companion: 'condor' };
    case 'myth-etsa-shuar':
      return { backdrop: 'amazon-jungle', hero: 'amazon-hero', companion: 'giant-iwia' };
    case 'mito-nunkui-shuar':
      return { backdrop: 'amazon-jungle', hero: 'goddess', companion: 'macaw' };
    case 'mito-cuicocha':
      return { backdrop: 'sacred-lake', hero: 'goddess', companion: 'condor' };
    case 'mito-prometeo':
      return { backdrop: 'olympus-fire', hero: 'titan', companion: 'flame-spark' };
    case 'leyenda-capa-estudiante':
      return { backdrop: 'misty-alley', hero: 'student', companion: 'lantern-spirit' };
    case 'leyenda-casa-1028':
      return { backdrop: 'quito-plaza', hero: 'student', companion: 'bull' };
    case 'leyenda-tintin':
      return { backdrop: 'coastal-river', hero: 'cacique', companion: 'duende-tintin' };
    case 'leyenda-cueva-tayos':
      return { backdrop: 'cave-depths', hero: 'explorer', companion: 'macaw' };
    case 'mito-guacamayas-canari':
      return { backdrop: 'volcano-peaks', hero: 'cacique', companion: 'macaw' };
    case 'mito-posorja-vidente':
      return { backdrop: 'ocean-waves', hero: 'goddess', companion: 'water-dragon' };
    case 'mito-tsunki-shuar':
      return { backdrop: 'amazon-jungle', hero: 'amazon-hero', companion: 'water-dragon' };
    case 'mito-quetzalcoatl-maiz':
      return { backdrop: 'mesoamerica-temple', hero: 'titan', companion: 'ant-corn' };
    default:
      if (region === 'ecuador-costa') {
        return { backdrop: 'coastal-river', hero: 'cacique', companion: 'condor' };
      }
      if (region === 'ecuador-oriente') {
        return { backdrop: 'amazon-jungle', hero: 'amazon-hero', companion: 'macaw' };
      }
      return { backdrop: 'volcano-peaks', hero: 'stonemason', companion: 'condor' };
  }
}

/**
 * Builds the full animated cartoon storyboard configuration for any narrative chapter and AI style.
 */
export function buildCartoonSceneConfig(params: {
  myth: CulturalMyth;
  currentTimeSec: number;
  aiStyle: string;
  subtitleText: string;
  subtitleLang?: LanguageCode | 'es' | 'en';
}): CartoonSceneConfig {
  const { myth, currentTimeSec, aiStyle, subtitleText } = params;
  const totalScenes = Math.max(1, myth.illustratedStory.length);
  const sceneIndex = getActiveCartoonSceneIndex(
    totalScenes,
    currentTimeSec,
    myth.videoExperience.durationSec
  );
  const currentChapter = myth.illustratedStory[sceneIndex];
  const { backdrop, hero, companion } = getBackdropAndCast(myth.id, myth.region);

  // Progress time-of-day mood naturally through scenes
  let timeOfDay: CartoonSceneConfig['timeOfDay'] = 'sunset';
  if (sceneIndex === 0) timeOfDay = 'sunset';
  else if (sceneIndex === totalScenes - 1) timeOfDay = 'dawn';
  else timeOfDay = 'night';

  if (backdrop === 'misty-alley' || backdrop === 'cave-depths') {
    timeOfDay = sceneIndex === totalScenes - 1 ? 'dawn' : 'night';
  }

  let skyTop = '#1e1b4b';
  let skyBottom = '#3b82f6';
  let groundColor = '#365314';
  let accentColor = '#fbbf24';

  if (timeOfDay === 'dawn') {
    skyTop = '#1d4ed8';
    skyBottom = '#fb923c';
    accentColor = '#fde047';
  } else if (timeOfDay === 'night') {
    skyTop = '#020617';
    skyBottom = '#312e81';
    accentColor = '#38bdf8';
  } else {
    skyTop = '#312e81';
    skyBottom = '#f97316';
    accentColor = '#fbbf24';
  }

  if (backdrop === 'amazon-jungle') {
    groundColor = '#14532d';
  } else if (backdrop === 'coastal-river' || backdrop === 'ocean-waves') {
    groundColor = '#0c4a6e';
  } else if (backdrop === 'quito-plaza' || backdrop === 'misty-alley') {
    groundColor = '#334155';
  } else if (backdrop === 'cave-depths') {
    groundColor = '#27272a';
  }

  // Apply AI Studio visual theme adjustments
  if (aiStyle === 'watercolor') {
    skyBottom = '#60a5fa';
    accentColor = '#f59e0b';
  } else if (aiStyle === 'baroque') {
    skyTop = '#291509';
    skyBottom = '#b45309';
    accentColor = '#fcd34d';
  } else if (aiStyle === 'amazon') {
    skyTop = '#052e16';
    skyBottom = '#0284c7';
    accentColor = '#4ade80';
  }

  const trimmedDialogue = (subtitleText || currentChapter?.title || myth.title).trim();

  return {
    sceneIndex,
    totalScenes,
    sceneTitle: currentChapter?.title || myth.title,
    backdrop,
    hero,
    companion,
    skyTop,
    skyBottom,
    groundColor,
    accentColor,
    timeOfDay,
    dialogueText: trimmedDialogue.length > 130 ? `${trimmedDialogue.slice(0, 127)}...` : trimmedDialogue,
  };
}

/**
 * Seeks video playback by a positive or negative delta, clamped within [0, durationSec].
 */
export function seekVideoTimeByDelta(
  currentSec: number,
  deltaSec: number,
  durationSec: number
): number {
  const safeDuration = Math.max(1, durationSec);
  return Math.max(0, Math.min(safeDuration, Math.round(currentSec + deltaSec)));
}

/**
 * Computes the start timestamp in seconds for a specific scene index (0-based).
 */
export function getSceneStartTimestamp(
  durationSec: number,
  totalScenes: number,
  targetSceneIndex: number
): number {
  const safeDuration = Math.max(1, durationSec);
  const safeScenes = Math.max(1, totalScenes);
  const clampedIdx = Math.max(0, Math.min(targetSceneIndex, safeScenes - 1));
  return Math.floor((clampedIdx / safeScenes) * safeDuration);
}

const PLAYBACK_SPEED_STEPS = [0.75, 1, 1.25, 1.5] as const;

/**
 * Cycles smoothly through supported video playback speeds (0.75x -> 1x -> 1.25x -> 1.5x).
 */
export function cyclePlaybackSpeed(currentSpeed: number): number {
  const idx = PLAYBACK_SPEED_STEPS.findIndex(s => s === currentSpeed);
  if (idx === -1) return 1;
  return PLAYBACK_SPEED_STEPS[(idx + 1) % PLAYBACK_SPEED_STEPS.length];
}

