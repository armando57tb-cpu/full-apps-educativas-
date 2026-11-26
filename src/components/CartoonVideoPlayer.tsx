import React from 'react';
import { CulturalMyth, LanguageCode } from '../types';
import { buildCartoonSceneConfig, CartoonSceneConfig } from '../utils/cartoonSceneLogic';
import { CartoonSpeakerRole } from '../utils/cartoonDialogueLogic';

interface CartoonVideoPlayerProps {
  myth: CulturalMyth;
  currentTimeSec: number;
  isPlaying: boolean;
  aiStyle: string;
  aiCamera: string;
  subtitleText: string;
  subtitleLang: LanguageCode | 'es' | 'en';
  showComicOverlay?: boolean;
  hasTopControls?: boolean;
  activeSpeakerRole?: CartoonSpeakerRole;
  activeSpeakerName?: string;
}

const renderBackdrop = (config: CartoonSceneConfig, pausedClass: string) => {
  switch (config.backdrop) {
    case 'quito-plaza':
      return (
        <g>
          {/* Pichincha volcano silhouette */}
          <path
            d="M0 245 L110 135 L185 180 L285 105 L410 190 L520 130 L640 245 Z"
            fill="#312e81"
            stroke="#0f172a"
            strokeWidth="3"
          />
          <path d="M258 128 L285 105 L314 128 L296 135 L278 131 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
          {/* Colonial San Francisco Convent Arches */}
          <rect x="42" y="168" width="230" height="92" rx="6" fill="#fef3c7" stroke="#0f172a" strokeWidth="3" />
          <path d="M36 170 L157 128 L278 170 Z" fill="#b45309" stroke="#0f172a" strokeWidth="3" />
          <rect x="143" y="92" width="28" height="40" fill="#fde68a" stroke="#0f172a" strokeWidth="3" />
          <path d="M157 74 L157 92 M150 82 L164 82" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          {[70, 122, 174, 224].map(ax => (
            <path
              key={ax}
              d={`M${ax} 260 L${ax} 214 A14 14 0 0 1 ${ax + 28} 214 L${ax + 28} 260 Z`}
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth="3"
            />
          ))}
          {/* Cobblestone Atrio */}
          <rect x="0" y="258" width="640" height="102" fill="#475569" stroke="#0f172a" strokeWidth="3" />
          <path d="M20 280 H620 M0 308 H640 M40 335 H600" stroke="#334155" strokeWidth="2" strokeDasharray="18 14" />
        </g>
      );

    case 'coastal-river':
    case 'ocean-waves':
      return (
        <g>
          {/* Coastal hills & mangroves */}
          <path d="M0 230 Q140 160 280 225 T640 218 L640 265 L0 265 Z" fill="#15803d" stroke="#0f172a" strokeWidth="3" />
          {/* Palm trees */}
          <g transform="translate(72, 162)">
            <path d="M0 78 Q10 40 4 0" stroke="#78350f" strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M4 4 Q-26 -10 -38 14 Q-12 8 4 4 Z" fill="#22c55e" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M4 4 Q32 -14 44 10 Q18 6 4 4 Z" fill="#16a34a" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M4 4 Q-6 -28 24 -24 Q14 -6 4 4 Z" fill="#4ade80" stroke="#0f172a" strokeWidth="2.5" />
          </g>
          {/* Wide River / Ocean waves */}
          <rect x="0" y="252" width="640" height="108" fill="#0284c7" stroke="#0f172a" strokeWidth="3" />
          <path
            d="M15 278 Q55 266 95 278 T175 278 T255 278 T335 278 T415 278 T495 278 T575 278"
            fill="none"
            stroke="#bae6fd"
            strokeWidth="3.5"
            strokeLinecap="round"
            className={`cartoon-float ${pausedClass}`}
          />
          {/* Balsa raft silhouette */}
          <g transform="translate(380, 246)">
            <rect x="0" y="18" width="110" height="14" rx="5" fill="#d97706" stroke="#0f172a" strokeWidth="3" />
            <line x1="55" y1="18" x2="55" y2="-35" stroke="#78350f" strokeWidth="4" />
            <path d="M55 -32 L98 -10 L55 8 Z" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.5" />
          </g>
        </g>
      );

    case 'amazon-jungle':
      return (
        <g>
          {/* Mist canopy trees */}
          <path d="M0 260 L0 120 Q70 70 140 130 Q220 90 300 140 Q420 80 540 135 L640 110 L640 260 Z" fill="#166534" stroke="#0f172a" strokeWidth="3" />
          {/* Tall tropical trees & vines */}
          <rect x="44" y="90" width="24" height="180" fill="#78350f" stroke="#0f172a" strokeWidth="3" />
          <circle cx="56" cy="90" r="46" fill="#22c55e" stroke="#0f172a" strokeWidth="3" />
          <rect x="546" y="100" width="26" height="170" fill="#78350f" stroke="#0f172a" strokeWidth="3" />
          <circle cx="558" cy="96" r="48" fill="#16a34a" stroke="#0f172a" strokeWidth="3" />
          {/* Jungle floor + river */}
          <rect x="0" y="255" width="640" height="105" fill="#14532d" stroke="#0f172a" strokeWidth="3" />
          <path d="M0 305 Q180 282 320 310 T640 295 L640 360 L0 360 Z" fill="#0ea5e9" stroke="#0f172a" strokeWidth="3" />
        </g>
      );

    case 'volcano-peaks':
    case 'sacred-lake':
      return (
        <g>
          {/* Twin Volcanoes */}
          <path d="M10 260 L150 96 L285 260 Z" fill="#475569" stroke="#0f172a" strokeWidth="3" />
          <path d="M114 140 L150 96 L186 140 L166 150 L150 136 L132 148 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <path d="M340 260 L485 110 L630 260 Z" fill="#334155" stroke="#0f172a" strokeWidth="3" />
          <path d="M452 146 L485 110 L518 146 L496 155 L474 145 Z" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />
          {config.backdrop === 'volcano-peaks' && (
            <path d="M475 104 Q485 65 505 80 Q522 50 532 76" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" className={`cartoon-float ${pausedClass}`} />
          )}
          <rect
            x="0"
            y="256"
            width="640"
            height="104"
            fill={config.backdrop === 'sacred-lake' ? '#0369a1' : '#365314'}
            stroke="#0f172a"
            strokeWidth="3"
          />
          {config.backdrop === 'sacred-lake' && (
            <>
              <ellipse cx="260" cy="296" rx="48" ry="12" fill="#22c55e" stroke="#0f172a" strokeWidth="2.5" />
              <ellipse cx="420" cy="298" rx="38" ry="10" fill="#16a34a" stroke="#0f172a" strokeWidth="2.5" />
            </>
          )}
        </g>
      );

    case 'camelot-castle':
    case 'mesoamerica-temple':
    case 'olympus-fire':
      return (
        <g>
          {/* Monumental Temple or Castle */}
          {config.backdrop === 'camelot-castle' ? (
            <g>
              <rect x="65" y="130" width="90" height="130" fill="#94a3b8" stroke="#0f172a" strokeWidth="3" />
              <path d="M55 130 L110 72 L165 130 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />
              <rect x="470" y="140" width="95" height="120" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3" />
              <path d="M460 140 L517 85 L575 140 Z" fill="#2563eb" stroke="#0f172a" strokeWidth="3" />
            </g>
          ) : (
            <g>
              <rect x="380" y="210" width="210" height="50" fill="#d97706" stroke="#0f172a" strokeWidth="3" />
              <rect x="410" y="168" width="150" height="42" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />
              <rect x="442" y="128" width="86" height="40" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
            </g>
          )}
          <rect x="0" y="258" width="640" height="102" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        </g>
      );

    case 'cave-depths':
      return (
        <g>
          {[40, 120, 210, 340, 460, 560].map((x, idx) => (
            <polygon
              key={x}
              points={`${x},0 ${x + 36},0 ${x + 18},${58 + (idx % 3) * 22}`}
              fill="#3f3f46"
              stroke="#0f172a"
              strokeWidth="3"
            />
          ))}
          <rect x="0" y="256" width="640" height="104" fill="#27272a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="480,256 510,208 545,256" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
        </g>
      );

    case 'misty-alley':
    default:
      return (
        <g>
          {/* Historic Houses + Colonial Street Lamp */}
          <rect x="32" y="116" width="120" height="145" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3" />
          <path d="M24 118 L92 78 L160 118 Z" fill="#991b1b" stroke="#0f172a" strokeWidth="3" />
          <rect x="470" y="126" width="135" height="135" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3" />
          <path d="M460 128 L538 86 L615 128 Z" fill="#7f1d1d" stroke="#0f172a" strokeWidth="3" />
          {/* Street Lamp with warm glow */}
          <line x1="175" y1="258" x2="175" y2="140" stroke="#0f172a" strokeWidth="6" />
          <circle cx="175" cy="134" r="24" fill="#fde047" opacity="0.28" />
          <rect x="165" y="124" width="20" height="22" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <rect x="0" y="258" width="640" height="102" fill="#334155" stroke="#0f172a" strokeWidth="3" />
        </g>
      );
  }
};

const renderHeroCharacter = (
  config: CartoonSceneConfig,
  isTalking: boolean,
  pausedClass: string
) => {
  const skin = '#f5cfa0';
  let tunicColor = '#b45309';
  let cloakColor = '#dc2626';
  let hatType: 'none' | 'chullo' | 'crown' | 'veil' | 'feathers' | 'beret' = 'chullo';

  switch (config.hero) {
    case 'stonemason':
      tunicColor = '#92400e';
      cloakColor = '#d97706';
      hatType = 'chullo';
      break;
    case 'cacique':
      tunicColor = '#0284c7';
      cloakColor = '#f59e0b';
      hatType = 'feathers';
      break;
    case 'dama':
      tunicColor = '#1e1b4b';
      cloakColor = '#312e81';
      hatType = 'veil';
      break;
    case 'priest':
      tunicColor = '#451a03';
      cloakColor = '#78350f';
      hatType = 'none';
      break;
    case 'king':
      tunicColor = '#1d4ed8';
      cloakColor = '#dc2626';
      hatType = 'crown';
      break;
    case 'amazon-hero':
      tunicColor = '#15803d';
      cloakColor = '#eab308';
      hatType = 'feathers';
      break;
    case 'goddess':
      tunicColor = '#0ea5e9';
      cloakColor = '#f472b6';
      hatType = 'crown';
      break;
    case 'student':
      tunicColor = '#1e293b';
      cloakColor = '#b91c1c';
      hatType = 'beret';
      break;
    default:
      tunicColor = '#0f766e';
      cloakColor = '#f59e0b';
      hatType = 'feathers';
      break;
  }

  return (
    <g transform="translate(175, 165)">
      {isTalking && (
        <ellipse
          cx="40"
          cy="118"
          rx="52"
          ry="13"
          fill="#fbbf24"
          opacity="0.28"
        />
      )}
      <g className={`cartoon-bob ${pausedClass}`}>
      {/* Cartoon Shadow */}
      <ellipse cx="40" cy="118" rx="42" ry="9" fill="#0f172a" opacity="0.35" />

      {/* Flowing Cloak */}
      <path d="M12 48 Q-12 95 6 112 L74 112 Q92 95 68 48 Z" fill={cloakColor} stroke="#0f172a" strokeWidth="3.5" />

      {/* Torso / Tunic */}
      <rect x="16" y="46" width="48" height="58" rx="14" fill={tunicColor} stroke="#0f172a" strokeWidth="3.5" />

      {/* Arms + Prop */}
      <path d="M16 58 Q-2 72 8 86" stroke="#0f172a" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M16 58 Q-2 72 8 86" stroke={skin} strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M64 58 Q86 68 92 50" stroke="#0f172a" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M64 58 Q86 68 92 50" stroke={skin} strokeWidth="5.5" strokeLinecap="round" fill="none" />

      {/* Hero Prop based on story */}
      {config.hero === 'king' && (
        <g transform="translate(88, 12) rotate(12)">
          <rect x="-3" y="0" width="7" height="44" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="-11" y="34" width="23" height="6" rx="2" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}
      {config.hero === 'stonemason' && (
        <g transform="translate(82, 34)">
          <rect x="0" y="0" width="22" height="18" rx="4" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="6" y1="6" x2="16" y2="12" stroke="#f59e0b" strokeWidth="2.5" />
        </g>
      )}

      {/* Expressive Cartoon Head */}
      <circle cx="40" cy="24" r="28" fill={skin} stroke="#0f172a" strokeWidth="3.5" />

      {/* Rosy Cartoon Cheeks */}
      <ellipse cx="23" cy="31" rx="5" ry="3" fill="#fb7185" opacity="0.55" />
      <ellipse cx="57" cy="31" rx="5" ry="3" fill="#fb7185" opacity="0.55" />

      {/* Big Comic Eyes */}
      <ellipse cx="30" cy="21" rx="6" ry="7.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
      <ellipse cx="50" cy="21" rx="6" ry="7.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="31.5" cy="22" r="3" fill="#0f172a" />
      <circle cx="51.5" cy="22" r="3" fill="#0f172a" />
      <circle cx="32.5" cy="20" r="1.1" fill="#ffffff" />
      <circle cx="52.5" cy="20" r="1.1" fill="#ffffff" />

      {/* Eyebrows */}
      <path d="M23 11 Q30 8 36 12" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M44 12 Q50 8 57 11" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Mouth (animated talking strictly when this character is speaking) */}
      {isTalking ? (
        <ellipse
          cx="40"
          cy="38"
          rx="6.5"
          ry="4.5"
          fill="#7f1d1d"
          stroke="#0f172a"
          strokeWidth="2"
          className="cartoon-talk"
        />
      ) : (
        <path d="M33 37 Q40 42 47 37" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}

      {/* Distinct Hat / Crown / Veil */}
      {hatType === 'chullo' && (
        <g>
          <path d="M12 18 Q40 -18 68 18 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />
          <rect x="12" y="13" width="56" height="8" rx="3" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}
      {hatType === 'crown' && (
        <polygon
          points="16,8 22,-10 34,2 40,-14 46,2 58,-10 64,8"
          fill="#fbbf24"
          stroke="#0f172a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {hatType === 'feathers' && (
        <g>
          <path d="M22 2 L14 -20 L30 -4 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="2.5" />
          <path d="M38 0 L40 -26 L48 0 Z" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.5" />
          <path d="M52 2 L64 -18 L58 6 Z" fill="#0ea5e9" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="15" y="1" width="50" height="7" rx="3" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}
      {hatType === 'veil' && (
        <path d="M10 14 Q40 -14 70 14 L74 44 Q40 36 6 44 Z" fill="#1e1b4b" stroke="#0f172a" strokeWidth="3" opacity="0.88" />
      )}
      {hatType === 'beret' && (
        <ellipse cx="42" cy="3" rx="28" ry="10" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
      )}
      </g>
    </g>
  );
};

const renderCompanion = (
  config: CartoonSceneConfig,
  isTalking: boolean,
  pausedClass: string
) => {
  const speakingHalo = isTalking ? (
    <ellipse cx="34" cy="96" rx="40" ry="11" fill="#38bdf8" opacity="0.3" />
  ) : null;

  switch (config.companion) {
    case 'imp':
      return (
        <g transform="translate(420, 178)">
          {speakingHalo}
          <g className={`cartoon-float ${pausedClass}`}>
            <ellipse cx="34" cy="96" rx="30" ry="7" fill="#0f172a" opacity="0.35" />
            <path d="M14 46 L54 46 L60 90 L8 90 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />
            <circle cx="34" cy="28" r="21" fill="#ef4444" stroke="#0f172a" strokeWidth="3" />
            <polygon points="16,16 10,-2 25,11" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.5" />
            <polygon points="52,16 58,-2 43,11" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="27" cy="26" r="4.5" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <circle cx="41" cy="26" r="4.5" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <circle cx="27" cy="26" r="2" fill="#0f172a" />
            <circle cx="41" cy="26" r="2" fill="#0f172a" />
            {isTalking ? (
              <ellipse cx="34" cy="39" rx="6" ry="4" fill="#450a0a" stroke="#0f172a" strokeWidth="2" className="cartoon-talk" />
            ) : (
              <path d="M24 38 Q34 45 44 38" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}
            <rect x="-26" y="46" width="32" height="24" rx="4" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3" />
          </g>
        </g>
      );

    case 'macaw':
    case 'condor':
      return (
        <g transform="translate(425, 118)">
          {isTalking && <ellipse cx="27" cy="68" rx="34" ry="9" fill="#38bdf8" opacity="0.28" />}
          <g className={`cartoon-float ${pausedClass}`}>
            <path
              d="M10 38 Q-18 14 -34 32 Q-14 46 10 46 Z"
              fill={config.companion === 'macaw' ? '#ef4444' : '#334155'}
              stroke="#0f172a"
              strokeWidth="3"
            />
            <path
              d="M44 38 Q74 14 90 32 Q70 46 44 46 Z"
              fill={config.companion === 'macaw' ? '#0ea5e9' : '#334155'}
              stroke="#0f172a"
              strokeWidth="3"
            />
            <ellipse cx="27" cy="40" rx="18" ry="22" fill={config.companion === 'macaw' ? '#fbbf24' : '#1e293b'} stroke="#0f172a" strokeWidth="3" />
            <circle cx="27" cy="22" r="14" fill={config.companion === 'macaw' ? '#ef4444' : '#f8fafc'} stroke="#0f172a" strokeWidth="3" />
            <circle cx="22" cy="20" r="3" fill="#0f172a" />
            <circle cx="32" cy="20" r="3" fill="#0f172a" />
            <polygon
              points="23,26 31,26 27,36"
              fill="#f59e0b"
              stroke="#0f172a"
              strokeWidth="2"
              className={isTalking ? 'cartoon-talk' : ''}
            />
          </g>
        </g>
      );

    case 'bull':
    case 'giant-iwia':
      return (
        <g transform="translate(415, 165)">
          {isTalking && <ellipse cx="42" cy="102" rx="44" ry="11" fill="#38bdf8" opacity="0.28" />}
          <g className={`cartoon-float ${pausedClass}`}>
            <rect x="8" y="40" width="68" height="58" rx="16" fill={config.companion === 'bull' ? '#18181b' : '#581c87'} stroke="#0f172a" strokeWidth="3.5" />
            <circle cx="42" cy="24" r="24" fill={config.companion === 'bull' ? '#27272a' : '#7e22ce'} stroke="#0f172a" strokeWidth="3.5" />
            <path d="M18 14 Q4 -4 14 -14" stroke="#fef3c7" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M66 14 Q80 -4 70 -14" stroke="#fef3c7" strokeWidth="6" fill="none" strokeLinecap="round" />
            <circle cx="33" cy="22" r="4.5" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
            <circle cx="51" cy="22" r="4.5" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
            {isTalking ? (
              <ellipse cx="42" cy="36" rx="7" ry="4.5" fill="#7f1d1d" stroke="#0f172a" strokeWidth="2" className="cartoon-talk" />
            ) : (
              <path d="M33 36 Q42 40 51 36" stroke="#fef3c7" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}
          </g>
        </g>
      );

    case 'duende-tintin':
      return (
        <g transform="translate(425, 178)">
          {speakingHalo}
          <g className={`cartoon-float ${pausedClass}`}>
            <ellipse cx="34" cy="94" rx="28" ry="7" fill="#0f172a" opacity="0.35" />
            <rect x="16" y="44" width="36" height="44" rx="12" fill="#15803d" stroke="#0f172a" strokeWidth="3" />
            <circle cx="34" cy="28" r="19" fill="#fde68a" stroke="#0f172a" strokeWidth="3" />
            {/* Wide Paja Toquilla Hat */}
            <ellipse cx="34" cy="14" rx="34" ry="8" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M18 14 Q34 -4 50 14 Z" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="27" cy="27" r="3" fill="#0f172a" />
            <circle cx="41" cy="27" r="3" fill="#0f172a" />
            {isTalking ? (
              <ellipse cx="34" cy="37" rx="5.5" ry="3.8" fill="#7f1d1d" stroke="#0f172a" strokeWidth="2" className="cartoon-talk" />
            ) : (
              <path d="M27 36 Q34 41 41 36" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}
          </g>
        </g>
      );

    case 'ant-corn':
      return (
        <g transform="translate(425, 185)">
          {isTalking && <ellipse cx="34" cy="84" rx="32" ry="9" fill="#38bdf8" opacity="0.28" />}
          <g className={`cartoon-float ${pausedClass}`}>
            <ellipse cx="42" cy="64" rx="20" ry="14" fill="#b91c1c" stroke="#0f172a" strokeWidth="3" />
            <circle cx="24" cy="40" r="15" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />
            <path d="M18 26 Q10 10 4 14 M28 26 Q34 8 42 12" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="19" cy="38" r="3" fill="#ffffff" />
            <circle cx="29" cy="38" r="3" fill="#ffffff" />
            <circle cx="19" cy="38" r="1.5" fill="#0f172a" />
            <circle cx="29" cy="38" r="1.5" fill="#0f172a" />
            {isTalking ? (
              <ellipse cx="24" cy="47" rx="4.5" ry="3.2" fill="#450a0a" stroke="#0f172a" strokeWidth="1.8" className="cartoon-talk" />
            ) : (
              <path d="M19 47 Q24 50 29 47" stroke="#0f172a" strokeWidth="2" fill="none" strokeLinecap="round" />
            )}
            {/* Golden Corn Kernel */}
            <ellipse cx="50" cy="36" rx="10" ry="13" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          </g>
        </g>
      );

    case 'water-dragon':
      return (
        <g transform="translate(420, 152)">
          {isTalking && <ellipse cx="38" cy="96" rx="38" ry="10" fill="#38bdf8" opacity="0.3" />}
          <g className={`cartoon-float ${pausedClass}`}>
            <path d="M16 74 Q-6 58 14 38 Q36 22 58 40 Q74 62 50 82 Z" fill="#0284c7" stroke="#0f172a" strokeWidth="3" />
            <circle cx="38" cy="34" r="19" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
            <circle cx="31" cy="31" r="3.5" fill="#fef08a" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="45" cy="31" r="3.5" fill="#fef08a" stroke="#0f172a" strokeWidth="1.5" />
            {isTalking ? (
              <ellipse cx="38" cy="43" rx="6" ry="3.8" fill="#0f172a" className="cartoon-talk" />
            ) : (
              <path d="M30 43 Q38 48 46 43" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}
          </g>
        </g>
      );

    case 'flame-spark':
    case 'lantern-spirit':
    default:
      return (
        <g transform="translate(435, 148)">
          {isTalking && <circle cx="36" cy="42" r="42" fill="#fbbf24" opacity="0.28" />}
          <g className={`cartoon-float ${pausedClass}`}>
            <circle cx="36" cy="36" r="34" fill="#fbbf24" opacity="0.22" />
            <path
              d="M36 4 Q58 28 52 54 Q36 68 20 54 Q14 28 36 4 Z"
              fill="#f59e0b"
              stroke="#0f172a"
              strokeWidth="3"
            />
            <circle cx="30" cy="36" r="3.5" fill="#0f172a" />
            <circle cx="42" cy="36" r="3.5" fill="#0f172a" />
            {isTalking ? (
              <ellipse cx="36" cy="47" rx="5.5" ry="3.8" fill="#7f1d1d" stroke="#0f172a" strokeWidth="1.8" className="cartoon-talk" />
            ) : (
              <path d="M31 46 Q36 50 41 46" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}
          </g>
        </g>
      );
  }
};

export const CartoonVideoPlayer: React.FC<CartoonVideoPlayerProps> = ({
  myth,
  currentTimeSec,
  isPlaying,
  aiStyle,
  aiCamera,
  subtitleText,
  subtitleLang,
  showComicOverlay = true,
  hasTopControls = true,
  activeSpeakerRole = 'hero',
  activeSpeakerName,
}) => {
  const config = buildCartoonSceneConfig({
    myth,
    currentTimeSec,
    aiStyle,
    subtitleText,
    subtitleLang,
  });

  const pausedClass = isPlaying ? '' : 'cartoon-paused';
  const isHeroTalking = isPlaying && activeSpeakerRole === 'hero';
  const isCompanionTalking = isPlaying && activeSpeakerRole === 'companion';

  const svgViewBox =
    aiCamera === 'close-up'
      ? '70 30 500 281'
      : aiCamera === 'wide-angle'
      ? '0 0 640 360'
      : '24 12 592 333';

  const bubblePlacementClass =
    activeSpeakerRole === 'companion'
      ? hasTopControls
        ? 'top-10 right-2 sm:top-12 sm:right-3.5 max-w-[64%] sm:max-w-[44%]'
        : 'top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 max-w-[68%] sm:max-w-[46%]'
      : activeSpeakerRole === 'narrator'
      ? hasTopControls
        ? 'top-10 left-1/2 -translate-x-1/2 sm:top-12 w-[82%] sm:w-auto sm:max-w-[54%]'
        : 'top-2.5 left-1/2 -translate-x-1/2 max-w-[74%] sm:max-w-[54%]'
      : hasTopControls
      ? 'top-2.5 left-2 sm:top-3.5 sm:left-3.5 max-w-[48%] sm:max-w-[44%]'
      : 'top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 max-w-[68%] sm:max-w-[46%]';

  return (
    <div
      data-testid="cartoon-video-stage"
      data-scene-index={config.sceneIndex}
      data-speaker-role={activeSpeakerRole}
      className="theme-keep-dark absolute inset-0 overflow-hidden select-none bg-slate-950"
    >
      <svg
        viewBox={svgViewBox}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        role="img"
        aria-label={`Escena animada en caricatura: ${config.sceneTitle}`}
      >
        <defs>
          <linearGradient id={`sky-${myth.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={config.skyTop} />
            <stop offset="100%" stopColor={config.skyBottom} />
          </linearGradient>
        </defs>

        {/* Cartoon Sky */}
        <rect x="0" y="0" width="640" height="360" fill={`url(#sky-${myth.id})`} />

        {/* Cel-Shaded Sun or Moon */}
        {config.timeOfDay === 'night' ? (
          <g>
            <circle cx="545" cy="72" r="28" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
            {[
              [80, 52],
              [160, 38],
              [260, 62],
              [390, 44],
              [470, 82],
            ].map(([sx, sy], i) => (
              <circle key={i} cx={sx} cy={sy} r="3" fill="#ffffff" />
            ))}
          </g>
        ) : (
          <g className={`cartoon-float ${pausedClass}`}>
            <circle cx="535" cy="76" r="32" fill="#fde047" stroke="#0f172a" strokeWidth="3" />
            <circle cx="535" cy="76" r="44" fill="#fde047" opacity="0.2" />
          </g>
        )}

        {/* Cartoon Clouds */}
        <g className={`cartoon-float ${pausedClass}`} opacity="0.9">
          <path
            d="M80 68 Q94 48 118 58 Q138 46 154 64 Q168 66 164 80 L76 80 Q68 70 80 68 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
          <path
            d="M320 52 Q336 34 360 44 Q376 34 392 50 Q406 54 400 66 L318 66 Q310 56 320 52 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
        </g>

        {/* Scene Backdrop */}
        {renderBackdrop(config, pausedClass)}

        {/* Animated Cartoon Cast (each character speaks individually) */}
        {renderHeroCharacter(config, isHeroTalking, pausedClass)}
        {renderCompanion(config, isCompanionTalking, pausedClass)}
      </svg>

      {/* Optional Comic Book Speech Bubble ("Bocadillo de Caricatura") anchored cleanly to the active speaker */}
      {showComicOverlay && (
        <div
          data-testid="cartoon-speech-bubble"
          className={`pointer-events-none absolute ${bubblePlacementClass} z-[5] transition-all`}
        >
          <div
            className={`relative border-2 border-slate-950 rounded-xl sm:rounded-2xl px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-[2px_2px_0_#0f172a] ${
              activeSpeakerRole === 'companion'
                ? 'bg-sky-50 text-slate-950'
                : activeSpeakerRole === 'narrator'
                ? 'bg-amber-50 text-slate-900'
                : 'bg-white/95 text-slate-950'
            }`}
          >
            {activeSpeakerName && (
              <span
                className={`block text-[9px] font-black uppercase tracking-wider leading-none mb-0.5 ${
                  activeSpeakerRole === 'companion'
                    ? 'text-sky-700'
                    : activeSpeakerRole === 'narrator'
                    ? 'text-amber-700'
                    : 'text-amber-700'
                }`}
              >
                {activeSpeakerName}
              </span>
            )}
            <p className="text-[10px] sm:text-[11px] font-extrabold leading-snug line-clamp-2">
              “{config.dialogueText}”
            </p>
            {activeSpeakerRole !== 'narrator' && (
              <span
                aria-hidden="true"
                className={`hidden sm:block absolute -bottom-2 w-3 h-3 border-r-2 border-b-2 border-slate-950 rotate-45 ${
                  activeSpeakerRole === 'companion'
                    ? 'right-8 bg-sky-50'
                    : 'left-8 bg-white'
                }`}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
