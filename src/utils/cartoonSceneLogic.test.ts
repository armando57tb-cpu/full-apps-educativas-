import test from 'node:test';
import assert from 'node:assert/strict';
import { CulturalMyth } from '../types';
import {
  getActiveCartoonSceneIndex,
  buildCartoonSceneConfig,
  seekVideoTimeByDelta,
  getSceneStartTimestamp,
  cyclePlaybackSpeed,
} from './cartoonSceneLogic';
import {
  getCartoonDialogueScript,
  getActiveCartoonDialogueLine,
  resolveDialogueLineText,
} from './cartoonDialogueLogic';

const ALL_NARRATIVE_SAMPLES: Array<{ id: string; region: CulturalMyth['region']; category: 'leyenda' | 'mito' }> = [
  { id: 'myth-cantuna', region: 'ecuador-sierra', category: 'leyenda' },
  { id: 'leyenda-guayas-quil', region: 'ecuador-costa', category: 'leyenda' },
  { id: 'myth-dama-tapada', region: 'ecuador-costa', category: 'leyenda' },
  { id: 'leyenda-padre-almeida', region: 'ecuador-sierra', category: 'leyenda' },
  { id: 'myth-excalibur', region: 'internacional', category: 'leyenda' },
  { id: 'mito-chimborazo-tungurahua', region: 'ecuador-sierra', category: 'mito' },
  { id: 'myth-etsa-shuar', region: 'ecuador-oriente', category: 'mito' },
  { id: 'mito-nunkui-shuar', region: 'ecuador-oriente', category: 'mito' },
  { id: 'mito-cuicocha', region: 'ecuador-sierra', category: 'mito' },
  { id: 'mito-prometeo', region: 'internacional', category: 'mito' },
  { id: 'leyenda-capa-estudiante', region: 'ecuador-sierra', category: 'leyenda' },
  { id: 'leyenda-casa-1028', region: 'ecuador-sierra', category: 'leyenda' },
  { id: 'leyenda-tintin', region: 'ecuador-costa', category: 'leyenda' },
  { id: 'leyenda-cueva-tayos', region: 'ecuador-oriente', category: 'leyenda' },
  { id: 'mito-guacamayas-canari', region: 'ecuador-sierra', category: 'mito' },
  { id: 'mito-posorja-vidente', region: 'ecuador-costa', category: 'mito' },
  { id: 'mito-tsunki-shuar', region: 'ecuador-oriente', category: 'mito' },
  { id: 'mito-quetzalcoatl-maiz', region: 'internacional', category: 'mito' },
];

function makeSampleMyth(spec: { id: string; region: CulturalMyth['region']; category: 'leyenda' | 'mito' }): CulturalMyth {
  return {
    id: spec.id,
    category: spec.category,
    title: `Relato ${spec.id}`,
    culturalOrigin: 'Ecuador',
    region: spec.region,
    coverImage: '🎨',
    readTimeMin: 6,
    summary: 'Resumen de prueba',
    illustratedStory: [
      {
        scene: 1,
        title: 'Capítulo I',
        text: 'Inicio',
        illustrationPrompt: 'Prompt 1',
        illustrationStyle: 'Caricatura',
        glossaryTerms: [],
      },
      {
        scene: 2,
        title: 'Capítulo II',
        text: 'Nudo',
        illustrationPrompt: 'Prompt 2',
        illustrationStyle: 'Caricatura',
        glossaryTerms: [],
      },
      {
        scene: 3,
        title: 'Capítulo III',
        text: 'Desenlace',
        illustrationPrompt: 'Prompt 3',
        illustrationStyle: 'Caricatura',
        glossaryTerms: [],
      },
    ],
    videoExperience: {
      videoTitle: `Caricatura ${spec.id}`,
      durationSec: 45,
      synopsis: 'Sinopsis de caricatura',
      subtitles: [
        { timestampSec: 0, es: 'Inicio del relato', kichwa: 'Kallari', en: 'Start' },
      ],
      triviaQuestion: {
        question: '¿Pregunta?',
        options: ['A', 'B'],
        correctIndex: 0,
        explanation: 'Explicación',
      },
    },
    isLockedForFree: false,
  };
}

test('getActiveCartoonSceneIndex maps playback seconds across chapters accurately', () => {
  assert.equal(getActiveCartoonSceneIndex(4, 0, 45), 0);
  assert.equal(getActiveCartoonSceneIndex(4, 14, 45), 1);
  assert.equal(getActiveCartoonSceneIndex(4, 29, 45), 2);
  assert.equal(getActiveCartoonSceneIndex(4, 45, 45), 3);
  assert.equal(getActiveCartoonSceneIndex(1, 20, 45), 0);
});

test('buildCartoonSceneConfig produces valid backdrop, cast, and dialogue for all 18 narratives', () => {
  for (const spec of ALL_NARRATIVE_SAMPLES) {
    const myth = makeSampleMyth(spec);
    const config = buildCartoonSceneConfig({
      myth,
      currentTimeSec: 16,
      aiStyle: 'cartoon',
      subtitleText: myth.videoExperience.subtitles[0]?.es || myth.summary,
    });

    assert.equal(config.sceneIndex, 1);
    assert.equal(config.totalScenes, 3);
    assert.ok(config.backdrop.length > 0);
    assert.ok(config.hero.length > 0);
    assert.ok(config.companion.length > 0);
    assert.ok(config.dialogueText.length > 0);
  }
});

test('buildCartoonSceneConfig adapts color palette to AI Studio visual styles', () => {
  const cantuna = makeSampleMyth(ALL_NARRATIVE_SAMPLES[0]);
  const cartoon = buildCartoonSceneConfig({
    myth: cantuna,
    currentTimeSec: 5,
    aiStyle: 'cartoon',
    subtitleText: 'Hola Quito',
  });
  const amazon = buildCartoonSceneConfig({
    myth: cantuna,
    currentTimeSec: 5,
    aiStyle: 'amazon',
    subtitleText: 'Hola Selva',
  });
  assert.notEqual(cartoon.accentColor, amazon.accentColor);
});

test('video playback helpers seek, jump to scenes, and cycle speeds cleanly', () => {
  assert.equal(seekVideoTimeByDelta(15, -10, 45), 5);
  assert.equal(seekVideoTimeByDelta(4, -10, 45), 0);
  assert.equal(seekVideoTimeByDelta(40, 10, 45), 45);

  assert.equal(getSceneStartTimestamp(45, 4, 0), 0);
  assert.equal(getSceneStartTimestamp(45, 4, 2), 22);
  assert.equal(getSceneStartTimestamp(45, 4, 99), 33);

  assert.equal(cyclePlaybackSpeed(0.75), 1);
  assert.equal(cyclePlaybackSpeed(1), 1.25);
  assert.equal(cyclePlaybackSpeed(1.25), 1.5);
  assert.equal(cyclePlaybackSpeed(1.5), 0.75);
});

test('character dialogue scripts keep narrator only at timestamp 0 and give characters distinct voices afterward', () => {
  for (const spec of ALL_NARRATIVE_SAMPLES) {
    const myth = makeSampleMyth(spec);
    const script = getCartoonDialogueScript(myth);
    assert.ok(script.length >= 3, `${spec.id} should have at least 3 spoken turns`);
    assert.equal(script[0].timestampSec, 0);

    for (let i = 1; i < script.length; i++) {
      assert.notEqual(
        script[i].speakerRole,
        'narrator',
        `${spec.id} line ${i} must be spoken by a character, never the narrator`
      );
      assert.ok(script[i].speakerName.length > 0);
    }

    const speakersAfterIntro = new Set(script.slice(1).map(l => l.speakerRole));
    assert.ok(
      speakersAfterIntro.has('hero') && speakersAfterIntro.has('companion'),
      `${spec.id} should feature both hero and companion speaking`
    );
  }

  const cantuna = makeSampleMyth(ALL_NARRATIVE_SAMPLES[0]);
  const introLine = getActiveCartoonDialogueLine(cantuna, 0);
  const heroLine = getActiveCartoonDialogueLine(cantuna, 9);
  const supayLine = getActiveCartoonDialogueLine(cantuna, 18);
  assert.equal(introLine.speakerRole, 'narrator');
  assert.equal(heroLine.speakerRole, 'hero');
  assert.equal(supayLine.speakerRole, 'companion');
  assert.notEqual(heroLine.voicePitch, supayLine.voicePitch);
  assert.ok(resolveDialogueLineText(heroLine, 'en').length > 0);
});


