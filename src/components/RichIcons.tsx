import React from 'react';

/**
 * Glossy 3D-style SVG icons closely matching the uploaded Garanti BBVA Yolculuğum mockups.
 */

export const GoldStarCoin: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 64 64" className={`${className} drop-shadow-xs shrink-0`} aria-hidden="true">
    <defs>
      <radialGradient id="goldCoinGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFF099" />
        <stop offset="45%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#D97706" />
      </radialGradient>
      <linearGradient id="goldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="29" fill="url(#goldRimGrad)" />
    <circle cx="32" cy="32" r="25" fill="url(#goldCoinGrad)" />
    <circle cx="32" cy="32" r="21" fill="none" stroke="#FEF3C7" strokeWidth="1.5" strokeOpacity="0.65" />
    <path
      d="M32 16.5L36.3 25.4L46 26.8L39 33.6L40.6 43.3L32 38.7L23.4 43.3L25 33.6L18 26.8L27.7 25.4L32 16.5Z"
      fill="#FFFBEB"
      stroke="#D97706"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const GoldCoinsStack: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 64 64" className={`${className} drop-shadow-xs shrink-0`} aria-hidden="true">
    <defs>
      <linearGradient id="coinSide" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="50%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id="coinTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    {/* Back tall stack */}
    <path d="M22 44V49C22 52.3 28.7 55 37 55C45.3 55 52 52.3 52 49V44H22Z" fill="url(#coinSide)" />
    <ellipse cx="37" cy="44" rx="15" ry="5.5" fill="url(#coinTop)" />
    <path d="M22 36V41C22 44.3 28.7 47 37 47C45.3 47 52 44.3 52 41V36H22Z" fill="url(#coinSide)" />
    <ellipse cx="37" cy="36" rx="15" ry="5.5" fill="url(#coinTop)" />
    <path d="M22 28V33C22 36.3 28.7 39 37 39C45.3 39 52 36.3 52 33V28H22Z" fill="url(#coinSide)" />
    <ellipse cx="37" cy="28" rx="15" ry="5.5" fill="url(#coinTop)" />
    <path d="M22 20V25C22 28.3 28.7 31 37 31C45.3 31 52 28.3 52 25V20H22Z" fill="url(#coinSide)" />
    <ellipse cx="37" cy="20" rx="15" ry="5.5" fill="url(#coinTop)" stroke="#FEF9C3" strokeWidth="1" />
    {/* Front short stack */}
    <path d="M10 47V51C10 53.8 15.8 56 23 56C30.2 56 36 53.8 36 51V47H10Z" fill="url(#coinSide)" />
    <ellipse cx="23" cy="47" rx="13" ry="4.8" fill="url(#coinTop)" />
    <path d="M10 40V44C10 46.8 15.8 49 23 49C30.2 49 36 46.8 36 44V40H10Z" fill="url(#coinSide)" />
    <ellipse cx="23" cy="40" rx="13" ry="4.8" fill="url(#coinTop)" stroke="#FEF9C3" strokeWidth="1" />
  </svg>
);

export const InterestIllustration: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-12 h-12',
}) => {
  switch (id) {
    case 'seyahat':
      return (
        <svg viewBox="0 0 64 64" className={`${className} drop-shadow-xs shrink-0`} aria-hidden="true">
          <defs>
            <linearGradient id="planeTeal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <path
            d="M52 12C50 10 45 11 40 16L31 24L13 18L9 22L24 31L17 38L11 37L8 40L15 44L19 51L22 48L21 42L28 35L37 50L41 46L35 28L44 19C49 14 54 14 52 12Z"
            fill="url(#planeTeal)"
          />
        </svg>
      );
    case 'alisveris':
      return (
        <svg viewBox="0 0 64 64" className={`${className} drop-shadow-xs shrink-0`} aria-hidden="true">
          <defs>
            <linearGradient id="bagGreen1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#008C50" />
            </linearGradient>
            <linearGradient id="bagGreen2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
          </defs>
          <path d="M22 22C22 15 26 11 31 11C36 11 40 15 40 22" fill="none" stroke="#008C50" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="14" y="21" width="30" height="32" rx="6" fill="url(#bagGreen1)" />
          <path d="M36 29C36 24 39 21 43 21C47 21 50 24 50 29" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <rect x="30" y="28" width="22" height="25" rx="5" fill="url(#bagGreen2)" />
        </svg>
      );
    case 'birikim':
      return <GoldCoinsStack className={className} />;
    case 'dijital':
      return (
        <svg viewBox="0 0 64 64" className={`${className} drop-shadow-xs shrink-0`} aria-hidden="true">
          <defs>
            <linearGradient id="laptopGreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#008C50" />
            </linearGradient>
          </defs>
          <rect x="12" y="14" width="40" height="28" rx="4.5" fill="url(#laptopGreen)" />
          <rect x="15.5" y="17.5" width="33" height="21" rx="2" fill="#16A34A" />
          <path d="M29 22.5L39 28L29 33.5V22.5Z" fill="#FFFFFF" />
          <path d="M6 45H58C58 48.5 55 50 51 50H13C9 50 6 48.5 6 45Z" fill="#008C50" />
        </svg>
      );
    case 'egitim':
      return (
        <svg viewBox="0 0 64 64" className={`${className} drop-shadow-xs shrink-0`} aria-hidden="true">
          <defs>
            <linearGradient id="gradCap" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <path d="M32 14L58 26L32 38L6 26L32 14Z" fill="url(#gradCap)" />
          <path d="M18 33V44C18 48 24.5 51 32 51C39.5 51 46 48 46 44V33L32 39.5L18 33Z" fill="#7C3AED" />
          <path d="M52 29V42" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <circle cx="52" cy="44" r="3.5" fill="#F59E0B" />
        </svg>
      );
    case 'yasam_saglik':
      return (
        <svg viewBox="0 0 64 64" className={`${className} drop-shadow-xs shrink-0`} aria-hidden="true">
          <defs>
            <linearGradient id="heartPink" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <path
            d="M32 54C32 54 10 40.5 10 24.5C10 17 15.8 11.5 22.5 11.5C26.8 11.5 30.3 13.8 32 17C33.7 13.8 37.2 11.5 41.5 11.5C48.2 11.5 54 17 54 24.5C54 40.5 32 54 32 54Z"
            fill="url(#heartPink)"
          />
          <path
            d="M17 31H24L27.5 23L33 38L36.5 28L39.5 31H47"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return <GoldStarCoin className={className} />;
  }
};

export const FocusIllustration: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-14 h-14',
}) => {
  switch (id) {
    case 'biriktir':
      return (
        <svg viewBox="0 0 64 64" className={`${className} shrink-0`} aria-hidden="true">
          <circle cx="32" cy="34" r="24" fill="#ECFDF5" />
          <GoldCoinsStack className="w-full h-full" />
          <path d="M36 20C36 12 44 9 47 10C47 15 43 20 36 20Z" fill="#22C55E" />
          <path d="M36 20C36 14 29 12 27 14C28 18 31 20 36 20Z" fill="#16A34A" />
        </svg>
      );
    case 'seyahat_planla':
      return (
        <svg viewBox="0 0 64 64" className={`${className} shrink-0`} aria-hidden="true">
          <circle cx="32" cy="34" r="24" fill="#E0F2FE" />
          <rect x="20" y="20" width="22" height="28" rx="5" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
          <path d="M26 20V15C26 13.5 27 12.5 28.5 12.5H33.5C35 12.5 36 13.5 36 15V20" fill="none" stroke="#92400E" strokeWidth="2.5" />
          <line x1="26" y1="26" x2="26" y2="42" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="26" x2="36" y2="42" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 16L54 11L46 21L40 16Z" fill="#0284C7" />
        </svg>
      );
    case 'avantaj_kesfet':
      return (
        <svg viewBox="0 0 64 64" className={`${className} shrink-0`} aria-hidden="true">
          <circle cx="32" cy="34" r="24" fill="#FEF9C3" />
          <rect x="16" y="26" width="32" height="24" rx="4" fill="#FDE047" stroke="#EAB308" strokeWidth="1.5" />
          <rect x="14" y="21" width="36" height="8" rx="3" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.5" />
          <rect x="29" y="21" width="6" height="29" fill="#008C50" />
          <path d="M32 21C27 14 21 15 22 20C23 22 28 22 32 21Z" fill="#008C50" />
          <path d="M32 21C37 14 43 15 42 20C41 22 36 22 32 21Z" fill="#16A34A" />
        </svg>
      );
    case 'finansal_farkindalik':
      return (
        <svg viewBox="0 0 64 64" className={`${className} shrink-0`} aria-hidden="true">
          <circle cx="32" cy="34" r="24" fill="#ECFDF5" />
          <rect x="15" y="38" width="9" height="14" rx="3" fill="#4ADE80" />
          <rect x="27.5" y="30" width="9" height="22" rx="3" fill="#22C55E" />
          <rect x="40" y="22" width="9" height="30" rx="3" fill="#008C50" />
          <path d="M14 32C24 28 34 22 46 13" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <path d="M40 12H48V20" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return <GoldStarCoin className={className} />;
  }
};
