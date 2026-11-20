import React from 'react';
import * as LucideIcons from 'lucide-react';
import type { TierId } from '../types';

export const GarantiClover: React.FC<{ className?: string; light?: boolean }> = ({
  className = 'w-7 h-7',
  light = false,
}) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    {/* 4-leaf stylized clover inspired by Garanti BBVA */}
    <path
      d="M20 19C20 12 13 6 9 10C5 14 11 20 19 20"
      fill={light ? '#FFFFFF' : '#008C50'}
    />
    <path
      d="M21 19C21 12 28 6 32 10C36 14 30 20 21 20"
      fill={light ? '#D1FAE5' : '#00A859'}
    />
    <path
      d="M20 21C20 28 13 34 9 30C5 26 11 20 19 20"
      fill={light ? '#A7F3D0' : '#006B3D'}
    />
    <path
      d="M21 21C21 28 28 34 32 30C36 26 30 20 21 20"
      fill={light ? '#FFFFFF' : '#008C50'}
    />
    <circle cx="20" cy="20" r="2.2" fill={light ? '#005A38' : '#FFFFFF'} />
  </svg>
);

export const BrandLogo: React.FC<{ light?: boolean; compact?: boolean }> = ({
  light = false,
  compact = false,
}) => (
  <div className="inline-flex items-center gap-2 select-none">
    <GarantiClover className={compact ? 'w-6 h-6' : 'w-7 h-7'} light={light} />
    <div className="flex items-baseline gap-1 font-bold tracking-tight">
      <span className={`${compact ? 'text-base' : 'text-lg'} ${light ? 'text-white' : 'text-[#112342]'}`}>
        Garanti
      </span>
      <span
        className={`${compact ? 'text-base' : 'text-lg'} font-extrabold tracking-wide ${
          light ? 'text-white/95' : 'text-[#004481]'
        }`}
      >
        BBVA
      </span>
    </div>
  </div>
);

/**
 * Loyalty Tier Medal / Badge SVG (strictly medal/badge, NEVER a credit/debit card!)
 */
export const TierMedal: React.FC<{
  tier: TierId;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  locked?: boolean;
}> = ({ tier, size = 'md', locked = false }) => {
  const dim = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  }[size];

  const palette = {
    baslangic: { outer: '#008C50', inner: '#00A859', ring: '#B7E8CE', icon: '#FFFFFF' },
    altin: { outer: '#C98F25', inner: '#EAB949', ring: '#FCE8B2', icon: '#FFFDF7' },
    platinum: { outer: '#6E7D91', inner: '#9AA7B8', ring: '#E2E8F0', icon: '#FFFFFF' },
    diamond: { outer: '#0E73A8', inner: '#168FC8', ring: '#BAE6FD', icon: '#FFFFFF' },
  }[tier];

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 ${dim} ${
        locked ? 'opacity-55 grayscale-[35%]' : ''
      }`}
      aria-label={`${tier} seviye rozeti`}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm">
        <defs>
          <linearGradient id={`grad-${tier}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.inner} />
            <stop offset="100%" stopColor={palette.outer} />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill={palette.ring} />
        <circle cx="32" cy="32" r="24" fill={`url(#grad-${tier})`} />
        <circle cx="32" cy="32" r="20" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        {tier === 'diamond' ? (
          <path
            d="M32 20L42 29L32 45L22 29L32 20Z"
            fill={palette.icon}
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M32 19L35.6 26.8L44 27.9L37.8 33.8L39.4 42.2L32 38.1L24.6 42.2L26.2 33.8L20 27.9L28.4 26.8L32 19Z"
            fill={palette.icon}
          />
        )}
      </svg>
    </div>
  );
};

export const DynamicIcon: React.FC<{
  name: string;
  className?: string;
  strokeWidth?: number;
}> = ({ name, className = 'w-5 h-5', strokeWidth = 2 }) => {
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>>;
  const IconComp = icons[name] || LucideIcons.Sparkles;
  return <IconComp className={className} strokeWidth={strokeWidth} />;
};
