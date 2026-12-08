import React from 'react';
import { ArrowLeft, Sprout } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { TierId } from '../types';

/**
 * Garanti BBVA | Yolculuğum inline brand header matching the reference mockups.
 */
export const YolculugumBrandBar: React.FC<{
  variant?: 'inline' | 'pill';
}> = ({ variant = 'inline' }) => {
  if (variant === 'pill') {
    return (
      <div className="flex flex-col items-center pt-3 pb-1 select-none">
        <BrandLogo compact />
        <span className="mt-2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#E6F7EC] text-[#0D7A2E] text-xs font-extrabold tracking-tight">
          <Sprout className="w-3.5 h-3.5 stroke-[2.4]" />
          <span>Yolculuğum</span>
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2.5 pt-3 pb-1 select-none">
      <BrandLogo compact />
      <span className="h-4 w-[1.5px] bg-slate-200" aria-hidden="true" />
      <div className="relative inline-flex flex-col items-center">
        <span className="text-[17px] font-extrabold text-[#0E7A2F] tracking-tight leading-none">
          Yolculuğum
        </span>
        <svg
          viewBox="0 0 88 8"
          className="w-16 h-1.5 mt-0.5 text-[#22C55E]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 5.5C24 1.5 58 1.5 85 4.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

/**
 * Sub-header row with back arrow, centered/left title, and optional right slot.
 */
export const MockupTitleRow: React.FC<{
  title: string;
  onBack: () => void;
  align?: 'center' | 'left';
  rightSlot?: React.ReactNode;
}> = ({ title, onBack, align = 'center', rightSlot }) => (
  <div className="flex items-center justify-between pt-2 pb-1">
    <div className="flex items-center gap-2 min-w-0">
      <button
        type="button"
        onClick={onBack}
        aria-label="Geri dön"
        className="w-9 h-9 -ml-1.5 rounded-full inline-flex items-center justify-center text-[#111827] hover:bg-slate-100 transition shrink-0"
      >
        <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
      </button>
      {align === 'left' && (
        <h1 className="text-[22px] font-extrabold text-[#0B1F17] tracking-tight truncate">
          {title}
        </h1>
      )}
    </div>

    {align === 'center' && (
      <h1 className="text-[20px] font-extrabold text-[#0B1F17] tracking-tight text-center">
        {title}
      </h1>
    )}

    <div className="w-9 h-9 flex items-center justify-end shrink-0">{rightSlot}</div>
  </div>
);

/**
 * Signature soft green rolling hills + sprout leaf at bottom of screens.
 */
export const BottomGreenHills: React.FC = () => (
  <div className="-mx-4 mt-6 -mb-6 pointer-events-none select-none overflow-hidden" aria-hidden="true">
    <svg viewBox="0 0 420 76" className="w-full h-16 block" preserveAspectRatio="none">
      <defs>
        <linearGradient id="hillBack" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D8F8D8" />
          <stop offset="50%" stopColor="#E6FCE6" />
          <stop offset="100%" stopColor="#CCF3CC" />
        </linearGradient>
        <linearGradient id="hillFront" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A6E66D" />
          <stop offset="55%" stopColor="#7FD64E" />
          <stop offset="100%" stopColor="#66C73D" />
        </linearGradient>
      </defs>
      <path
        d="M0 44 C75 24, 150 54, 240 36 C320 20, 375 34, 420 26 L420 76 L0 76 Z"
        fill="url(#hillBack)"
      />
      <path
        d="M0 54 C90 36, 175 68, 280 46 C345 33, 390 42, 420 38 L420 76 L0 76 Z"
        fill="url(#hillFront)"
      />
      {/* Cute Sprout Leaves on Right */}
      <g transform="translate(332, 12)">
        <path d="M18 32 Q18 20 18 12" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path
          d="M18 24 C8 22, 2 14, 5 6 C14 7, 20 14, 18 24 Z"
          fill="#65C63D"
          stroke="#2E9D28"
          strokeWidth="0.8"
        />
        <path
          d="M18 22 C28 18, 36 8, 33 0 C24 2, 18 11, 18 22 Z"
          fill="#43B02A"
          stroke="#1E8220"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  </div>
);

/**
 * 3D-style Ribbon Medal matching Mockup 1, 3, and 6.
 */
export const RibbonMedal: React.FC<{
  tier: TierId;
  size?: 'sm' | 'md' | 'lg';
  sparkles?: boolean;
  greenRibbon?: boolean;
}> = ({ tier, size = 'md', sparkles = false, greenRibbon = false }) => {
  const dim = {
    sm: 'w-12 h-14',
    md: 'w-16 h-18',
    lg: 'w-20 h-22',
  }[size];

  const palettes: Record<
    TierId,
    { outer: string; inner: string; rim: string; ribbonA: string; ribbonB: string; star: string }
  > = {
    baslangic: {
      outer: '#0E9F4D',
      inner: '#4ADE80',
      rim: '#BBF7D0',
      ribbonA: '#0B7A3B',
      ribbonB: '#16A34A',
      star: '#FFFFFF',
    },
    altin: {
      outer: '#D4921A',
      inner: '#FCD34D',
      rim: '#FEF08A',
      ribbonA: greenRibbon ? '#0F8A38' : '#B4720D',
      ribbonB: greenRibbon ? '#22C55E' : '#D99B26',
      star: '#FFFBEB',
    },
    platinum: {
      outer: '#64748B',
      inner: '#CBD5E1',
      rim: '#F1F5F9',
      ribbonA: '#475569',
      ribbonB: '#94A3B8',
      star: '#FFFFFF',
    },
    diamond: {
      outer: '#0284C7',
      inner: '#38BDF8',
      rim: '#BAE6FD',
      ribbonA: '#0369A1',
      ribbonB: '#0EA5E9',
      star: '#FFFFFF',
    },
  };

  const p = palettes[tier];
  const uid = `rm-${tier}-${size}-${greenRibbon ? 'g' : 'd'}`;

  return (
    <svg viewBox="0 0 80 88" className={`${dim} shrink-0 drop-shadow-xs`} aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-inner`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={p.rim} />
          <stop offset="50%" stopColor={p.inner} />
          <stop offset="100%" stopColor={p.outer} />
        </radialGradient>
      </defs>

      {sparkles && (
        <g stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round">
          <line x1="12" y1="16" x2="6" y2="10" />
          <line x1="8" y1="28" x2="2" y2="27" />
          <line x1="68" y1="16" x2="74" y2="10" />
          <line x1="72" y1="28" x2="78" y2="27" />
        </g>
      )}

      {/* Left & Right Ribbons */}
      <path d="M26 52 L17 82 L29 75 L37 83 L39 56 Z" fill={p.ribbonA} />
      <path d="M54 52 L63 82 L51 75 L43 83 L41 56 Z" fill={p.ribbonB} />

      {/* Outer Scalloped Circle */}
      <circle cx="40" cy="36" r="28" fill={p.rim} stroke={p.outer} strokeWidth="1.5" strokeOpacity="0.35" />
      <circle cx="40" cy="36" r="23" fill={`url(#${uid}-inner)`} />
      <circle cx="40" cy="36" r="18.5" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeOpacity="0.65" />

      {tier === 'diamond' ? (
        <path
          d="M40 22 L51 33 L40 50 L29 33 Z"
          fill={p.star}
          stroke={p.outer}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M40 22 L44.1 30.4 L53.4 31.7 L46.7 38.2 L48.3 47.4 L40 43 L31.7 47.4 L33.3 38.2 L26.6 31.7 L35.9 30.4 Z"
          fill={p.star}
          stroke={p.outer}
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

/**
 * Green 3D Shopping Bags illustration for Mockup 1 ("Bir sonraki adımın hazır!")
 */
export const MockupShoppingBags: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 76" className={`${className} shrink-0`} aria-hidden="true">
    <defs>
      <linearGradient id="msb-dark" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#16A34A" />
        <stop offset="100%" stopColor="#0D6E2D" />
      </linearGradient>
      <linearGradient id="msb-light" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F0FDF4" />
        <stop offset="100%" stopColor="#BBF7D0" />
      </linearGradient>
    </defs>
    {/* Sparkle rays */}
    <g stroke="#0D6E2D" strokeWidth="2.4" strokeLinecap="round">
      <line x1="53" y1="13" x2="55" y2="6" />
      <line x1="60" y1="18" x2="66" y2="12" />
      <line x1="63" y1="25" x2="70" y2="23" />
    </g>
    {/* Shadow */}
    <ellipse cx="40" cy="67" rx="28" ry="5" fill="#16A34A" fillOpacity="0.14" />
    {/* Back green bag */}
    <path d="M22 28 C22 17, 29 14, 34 14 C39 14, 46 17, 46 28" fill="none" stroke="#0D6E2D" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M14 27 L52 27 L56 62 C56 64 54 66 52 66 L14 66 C12 66 10 64 10 62 Z" fill="url(#msb-dark)" />
    {/* Front light mint bag */}
    <path d="M35 42 C35 35, 40 32, 46 32 C52 32, 57 35, 57 42" fill="none" stroke="#86EFAC" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M29 41 L64 41 L67 64 C67 66 65 67 63 67 L30 67 C28 67 27 65 27 64 Z" fill="url(#msb-light)" stroke="#86EFAC" strokeWidth="1" />
  </svg>
);

/**
 * White & Green Ribbon Gift Box illustration for Mockup 1 ("Bugüne kadar kazandığın avantaj")
 */
export const MockupGiftBox: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 76" className={`${className} shrink-0`} aria-hidden="true">
    <g stroke="#0D6E2D" strokeWidth="2.3" strokeLinecap="round">
      <line x1="20" y1="16" x2="14" y2="10" />
      <line x1="15" y1="25" x2="8" y2="23" />
      <line x1="18" y1="33" x2="11" y2="35" />
    </g>
    <ellipse cx="46" cy="67" rx="22" ry="5" fill="#16A34A" fillOpacity="0.15" />
    {/* Box Body */}
    <rect x="26" y="30" width="40" height="34" rx="5" fill="#E8FAF0" stroke="#86EFAC" strokeWidth="1" />
    <rect x="42" y="30" width="8" height="34" fill="#15803D" />
    {/* Box Lid */}
    <rect x="23" y="23" width="46" height="10" rx="3.5" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1" />
    <rect x="42" y="23" width="8" height="10" fill="#16A34A" />
    {/* Bow */}
    <path d="M46 23 C36 22, 30 13, 36 10 C42 8, 46 16, 46 23 Z" fill="#22C55E" />
    <path d="M46 23 C56 22, 62 13, 56 10 C50 8, 46 16, 46 23 Z" fill="#15803D" />
    <circle cx="46" cy="22" r="3.5" fill="#0F7632" />
  </svg>
);

/**
 * Glossy Green Trophy illustration for Mockup 2 ("Görevlerim" banner)
 */
export const MockupTrophy: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 74" className={`${className} shrink-0`} aria-hidden="true">
    <defs>
      <linearGradient id="trophyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#65E03B" />
        <stop offset="55%" stopColor="#28B428" />
        <stop offset="100%" stopColor="#0E7A25" />
      </linearGradient>
    </defs>
    {/* Handles */}
    <path d="M23 18 C11 18, 11 38, 25 38" fill="none" stroke="#22A827" strokeWidth="4" strokeLinecap="round" />
    <path d="M57 18 C69 18, 69 38, 55 38" fill="none" stroke="#22A827" strokeWidth="4" strokeLinecap="round" />
    {/* Cup */}
    <path d="M22 14 H58 L54 38 C52 47, 47 51, 40 51 C33 51, 28 47, 26 38 Z" fill="url(#trophyGrad)" />
    {/* Star */}
    <path
      d="M40 22 L42.5 27.5 L48.5 28.2 L44 32.3 L45.2 38.2 L40 35.3 L34.8 38.2 L36 32.3 L31.5 28.2 L37.5 27.5 Z"
      fill="#ECFCCB"
    />
    {/* Stem & Base */}
    <rect x="36" y="50" width="8" height="10" rx="2" fill="#15803D" />
    <rect x="26" y="59" width="28" height="6" rx="3" fill="#0F6B28" />
    {/* Sparkles */}
    <g stroke="#84CC16" strokeWidth="2.4" strokeLinecap="round">
      <line x1="68" y1="22" x2="73" y2="18" />
      <line x1="70" y1="30" x2="75" y2="30" />
    </g>
  </svg>
);

/**
 * Reward Card Illustrations matching Mockup 6 ("Ödüllerim")
 */
export const RewardItemArt: React.FC<{ kind: 'coffee' | 'market' | 'shopping' | 'restaurant' }> = ({
  kind,
}) => {
  if (kind === 'coffee') {
    return (
      <svg viewBox="0 0 64 64" className="w-13 h-13 shrink-0" aria-hidden="true">
        <ellipse cx="32" cy="57" rx="16" ry="3.5" fill="#000" fillOpacity="0.08" />
        <path d="M18 18 H46 L42 55 C42 56.5 40.5 57.5 39 57.5 H25 C23.5 57.5 22 56.5 22 55 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <path d="M15 15 C15 12 17 11 20 11 H44 C47 11 49 12 49 15 V19 H15 Z" fill="#0F7A38" />
        <rect x="19" y="8" width="26" height="4" rx="2" fill="#15803D" />
        {/* Tiny clover */}
        <circle cx="30" cy="34" r="2.6" fill="#15803D" />
        <circle cx="34" cy="34" r="2.6" fill="#22C55E" />
        <circle cx="30" cy="38" r="2.6" fill="#0F7A38" />
        <circle cx="34" cy="38" r="2.6" fill="#16A34A" />
      </svg>
    );
  }
  if (kind === 'market') {
    return (
      <svg viewBox="0 0 64 64" className="w-13 h-13 shrink-0" aria-hidden="true">
        <ellipse cx="32" cy="56" rx="22" ry="4" fill="#000" fillOpacity="0.08" />
        {/* Veggies & Milk */}
        <circle cx="24" cy="24" r="9" fill="#4ADE80" />
        <circle cx="31" cy="22" r="8" fill="#22C55E" />
        <rect x="38" y="16" width="11" height="19" rx="3" fill="#F8FAFC" stroke="#CBD5E1" />
        <rect x="40" y="13" width="7" height="4" rx="1.5" fill="#38BDF8" />
        <circle cx="33" cy="30" r="6" fill="#EF4444" />
        <circle cx="21" cy="31" r="5" fill="#FACC15" />
        {/* Green Basket */}
        <path d="M10 31 H54 L49 54 C48.5 55.5 47 56 45 56 H19 C17 56 15.5 55.5 15 54 Z" fill="#16A34A" />
        <rect x="8" y="29" width="48" height="5" rx="2.5" fill="#15803D" />
        <g stroke="#DCFCE7" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7">
          <line x1="20" y1="38" x2="21" y2="50" />
          <line x1="28" y1="38" x2="28.5" y2="50" />
          <line x1="36" y1="38" x2="35.5" y2="50" />
          <line x1="44" y1="38" x2="43" y2="50" />
        </g>
      </svg>
    );
  }
  if (kind === 'shopping') {
    return (
      <svg viewBox="0 0 64 64" className="w-13 h-13 shrink-0" aria-hidden="true">
        <ellipse cx="32" cy="57" rx="22" ry="4" fill="#000" fillOpacity="0.08" />
        {/* Back beige bag */}
        <path d="M38 26 C38 20 42 18 45 18 C48 18 52 20 52 26" fill="none" stroke="#D97706" strokeWidth="2" />
        <rect x="34" y="25" width="22" height="29" rx="4" fill="#FDE68A" stroke="#F59E0B" strokeWidth="0.8" />
        {/* Front green bag */}
        <path d="M18 22 C18 14 23 11 28 11 C33 11 38 14 38 22" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="11" y="21" width="34" height="35" rx="5" fill="#16A34A" />
        <circle cx="26" cy="36" r="2.8" fill="#DCFCE7" />
        <circle cx="30" cy="36" r="2.8" fill="#BBF7D0" />
        <circle cx="26" cy="40" r="2.8" fill="#BBF7D0" />
        <circle cx="30" cy="40" r="2.8" fill="#DCFCE7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-13 h-13 shrink-0" aria-hidden="true">
      <ellipse cx="32" cy="46" rx="25" ry="11" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
      <ellipse cx="32" cy="44" rx="19" ry="7.5" fill="#FFFFFF" />
      {/* Pasta mound */}
      <path d="M16 42 C18 28, 46 28, 48 42 C44 47, 20 47, 16 42 Z" fill="#FBBF24" />
      <path d="M20 40 C24 33, 40 33, 44 40" fill="none" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M23 36 C28 31, 36 31, 41 36" fill="none" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="28" cy="35" r="2.5" fill="#EF4444" />
      <circle cx="37" cy="36" r="2.2" fill="#EF4444" />
      <path d="M32 31 C29 26, 35 23, 38 26 C37 29, 34 31, 32 31 Z" fill="#16A34A" />
    </svg>
  );
};
