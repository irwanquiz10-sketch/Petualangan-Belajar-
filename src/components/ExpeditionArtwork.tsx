import React from 'react';
import { CharacterId } from '../types/nusaquest';

export const CHARACTER_META: Record<
  CharacterId,
  { name: string; role: string; primary: string; secondary: string; hatColor: string }
> = {
  penjelajah: {
    name: 'Penjelajah',
    role: 'Perintis Jalur Rempah',
    primary: '#1B4332',
    secondary: '#F59E0B',
    hatColor: '#D97706',
  },
  ksatria: {
    name: 'Ksatria',
    role: 'Penjaga Benteng Nusantara',
    primary: '#7C2D12',
    secondary: '#FBBF24',
    hatColor: '#B45309',
  },
  navigator: {
    name: 'Navigator',
    role: 'Pelaut Angin Muson',
    primary: '#0F4C5C',
    secondary: '#38BDF8',
    hatColor: '#0369A1',
  },
  cendekia: {
    name: 'Cendekia',
    role: 'Pengurai Prasasti Kuno',
    primary: '#312E81',
    secondary: '#F59E0B',
    hatColor: '#4338CA',
  },
};

export const CharacterAvatarSvg: React.FC<{ character: CharacterId; className?: string }> = ({
  character,
  className = 'w-14 h-14',
}) => {
  const meta = CHARACTER_META[character];
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="38" fill="#FDF6E3" stroke={meta.primary} strokeWidth="2.5" />
      {/* Body / Tunic */}
      <path d="M22 68 C22 52 58 52 58 68 Z" fill={meta.primary} />
      <path d="M35 53 L40 62 L45 53 Z" fill={meta.secondary} />
      {/* Face */}
      <circle cx="40" cy="36" r="13" fill="#FCD5B5" stroke="#1B4332" strokeWidth="1.5" />
      {/* Eyes */}
      <circle cx="35.5" cy="35" r="2" fill="#1B4332" />
      <circle cx="44.5" cy="35" r="2" fill="#1B4332" />
      <path d="M36 41 Q40 44 44 41" fill="none" stroke="#1B4332" strokeWidth="1.6" strokeLinecap="round" />
      {/* Character-specific headgear */}
      {character === 'penjelajah' && (
        <g>
          <ellipse cx="40" cy="24" rx="18" ry="4.5" fill={meta.hatColor} stroke="#1B4332" strokeWidth="1.5" />
          <path d="M29 24 C29 14 51 14 51 24 Z" fill={meta.secondary} stroke="#1B4332" strokeWidth="1.5" />
        </g>
      )}
      {character === 'ksatria' && (
        <g>
          <path d="M26 28 C26 14 54 14 54 28 Z" fill={meta.hatColor} stroke="#1B4332" strokeWidth="1.5" />
          <path d="M40 10 L43 18 L37 18 Z" fill="#F59E0B" />
        </g>
      )}
      {character === 'navigator' && (
        <g>
          <path d="M26 26 L40 13 L54 26 Z" fill={meta.hatColor} stroke="#1B4332" strokeWidth="1.5" />
          <circle cx="40" cy="21" r="2.5" fill="#FDE68A" />
        </g>
      )}
      {character === 'cendekia' && (
        <g>
          <rect x="27" y="18" width="26" height="6" rx="2" fill={meta.hatColor} stroke="#1B4332" strokeWidth="1.5" />
          <path d="M31 18 L35 12 L45 12 L49 18 Z" fill={meta.secondary} stroke="#1B4332" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
};

export const HeroExpeditionSvg: React.FC = () => {
  return (
    <svg
      viewBox="0 0 560 400"
      className="w-full h-auto max-h-[420px] select-none"
      role="img"
      aria-label="Ilustrasi ekspedisi petualang NusaQuest TKA melompati bukit menuju kotak prasasti tanda tanya"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E9F5DB" />
          <stop offset="100%" stopColor="#FDF6E3" />
        </linearGradient>
        <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#52B788" />
          <stop offset="100%" stopColor="#2D6A4F" />
        </linearGradient>
        <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2D6A4F" />
          <stop offset="100%" stopColor="#1B4332" />
        </linearGradient>
        <linearGradient id="prasastiGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Expedition Backdrop Sky */}
      <rect x="0" y="0" width="560" height="400" rx="24" fill="url(#skyGrad)" stroke="#1B4332" strokeOpacity="0.12" strokeWidth="2" />

      {/* Warm Expedition Sun */}
      <circle cx="455" cy="82" r="38" fill="#FDE68A" />
      <circle cx="455" cy="82" r="26" fill="#F59E0B" />

      {/* Soft Clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="110" cy="76" rx="34" ry="14" />
        <ellipse cx="135" cy="70" rx="26" ry="14" />
        <ellipse cx="320" cy="58" rx="30" ry="12" />
        <ellipse cx="342" cy="54" rx="22" ry="11" />
      </g>

      {/* Distant Jungle Hills */}
      <path d="M0 280 Q110 190 240 250 T480 230 L560 255 L560 400 L0 400 Z" fill="url(#hillFar)" opacity="0.7" />
      <path d="M0 320 Q160 245 310 305 T560 285 L560 400 L0 400 Z" fill="url(#hillNear)" />

      {/* Ground Expedition Path */}
      <rect x="0" y="338" width="560" height="62" rx="0" fill="#1B4332" />
      <rect x="0" y="330" width="560" height="12" fill="#40916C" />

      {/* Floating Stone Platform */}
      <g transform="translate(275, 226)">
        <rect x="0" y="0" width="136" height="22" rx="6" fill="#2D6A4F" stroke="#1B4332" strokeWidth="2.5" />
        <rect x="6" y="4" width="124" height="6" rx="3" fill="#74C69D" />
      </g>

      {/* Kotak Prasasti (?) Glowing Block */}
      <g transform="translate(316, 118)">
        <rect x="-8" y="-8" width="70" height="70" rx="16" fill="#F59E0B" opacity="0.22" />
        <rect x="0" y="0" width="54" height="54" rx="10" fill="url(#prasastiGold)" stroke="#78350F" strokeWidth="3" />
        <rect x="6" y="6" width="42" height="42" rx="6" fill="none" stroke="#FEF3C7" strokeWidth="1.5" strokeDasharray="3 3" />
        <text
          x="27"
          y="39"
          textAnchor="middle"
          fontFamily="Fredoka, sans-serif"
          fontWeight="700"
          fontSize="34"
          fill="#1B4332"
        >
          ?
        </text>
      </g>

      {/* Sparkling Gem Collectible */}
      <g transform="translate(468, 196)">
        <polygon points="16,0 32,14 16,32 0,14" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        <polygon points="16,4 25,14 16,26 7,14" fill="#BAE6FD" />
      </g>

      {/* Finish Flag */}
      <g transform="translate(495, 250)">
        <rect x="0" y="0" width="5" height="82" rx="2.5" fill="#FDF6E3" stroke="#1B4332" strokeWidth="1.5" />
        <path d="M5 4 L44 17 L5 30 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
      </g>

      {/* Explorer Character Jumping/Stepping Toward Prasasti */}
      <g transform="translate(132, 186)">
        {/* Backpack */}
        <rect x="8" y="54" width="22" height="34" rx="7" fill="#92400E" stroke="#1B4332" strokeWidth="2" />
        {/* Legs */}
        <path d="M32 94 L20 124" stroke="#1B4332" strokeWidth="10" strokeLinecap="round" />
        <path d="M46 94 L62 118" stroke="#1B4332" strokeWidth="10" strokeLinecap="round" />
        {/* Boots */}
        <ellipse cx="18" cy="126" rx="9" ry="5" fill="#78350F" />
        <ellipse cx="64" cy="120" rx="9" ry="5" fill="#78350F" />
        {/* Torso */}
        <rect x="22" y="50" width="34" height="46" rx="12" fill="#1B4332" stroke="#081C15" strokeWidth="2" />
        <path d="M22 66 L56 66" stroke="#F59E0B" strokeWidth="5" />
        {/* Raised Arm */}
        <path d="M50 58 L76 34" stroke="#FCD5B5" strokeWidth="9" strokeLinecap="round" />
        {/* Head */}
        <circle cx="40" cy="30" r="19" fill="#FCD5B5" stroke="#1B4332" strokeWidth="2" />
        <circle cx="45" cy="28" r="2.5" fill="#1B4332" />
        <path d="M42 36 Q48 39 51 35" fill="none" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
        {/* Expedition Hat */}
        <ellipse cx="39" cy="15" rx="25" ry="6" fill="#D97706" stroke="#1B4332" strokeWidth="2" />
        <path d="M24 15 C24 2 54 2 54 15 Z" fill="#F59E0B" stroke="#1B4332" strokeWidth="2" />
      </g>

      {/* Ancient Jungle Vine & Ruins Silhouettes */}
      <g transform="translate(26, 250)">
        <rect x="0" y="20" width="36" height="60" rx="4" fill="#40916C" opacity="0.55" />
        <rect x="8" y="8" width="20" height="14" rx="2" fill="#52B788" opacity="0.65" />
      </g>
    </svg>
  );
};
