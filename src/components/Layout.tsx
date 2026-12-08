import React, { useEffect, useRef, useState } from 'react';
import {
  Home,
  Compass,
  CheckSquare,
  Gift,
  BarChart3,
  Bell,
  User as UserIcon,
  ArrowLeft,
  Smartphone,
  Monitor,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';
import type { ScreenName } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  hideChrome?: boolean;
  darkHeader?: boolean;
  hideTopBar?: boolean;
  whiteBg?: boolean;
}

const BOTTOM_NAV_ITEMS: {
  screen: ScreenName;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { screen: 'home', label: 'Ana Sayfa', icon: Home },
  { screen: 'journey', label: 'Yolculuğum', icon: Compass },
  { screen: 'tasks', label: 'Görevlerim', icon: CheckSquare },
  { screen: 'campaigns', label: 'Kampanyalar', icon: Gift },
  { screen: 'progress', label: 'İlerlemem', icon: BarChart3 },
];

export const Layout: React.FC<LayoutProps> = ({
  children,
  title,
  showBack = false,
  hideChrome = false,
  darkHeader = false,
  hideTopBar = false,
  whiteBg = false,
}) => {
  const { nav, navigate, goBack, showToast } = useApp();
  const [wideMode, setWideMode] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [nav.screen, nav.taskId, nav.campaignId, nav.tierId]);

  const isNavActive = (screen: ScreenName) => {
    if (nav.screen === screen) return true;
    if (screen === 'tasks' && nav.screen === 'task_detail') return true;
    if (screen === 'campaigns' && nav.screen === 'campaign_detail') return true;
    if (screen === 'journey' && (nav.screen === 'tiers' || nav.screen === 'tier_detail' || nav.screen === 'rewards')) {
      return true;
    }
    return false;
  };

  if (hideChrome) {
    return (
      <div className="h-[100dvh] overflow-hidden bg-[#E9EFF4] flex flex-col items-center justify-center sm:py-4 sm:px-4">
        <div className="w-full max-w-[420px] h-full sm:max-h-[844px] flex flex-col bg-white sm:rounded-[40px] sm:shadow-[0_24px_70px_rgba(17,35,66,0.16)] sm:border-[6px] sm:border-[#1E293B] overflow-hidden relative">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="h-[100dvh] overflow-hidden bg-[#E9EFF4] flex flex-col items-center justify-center sm:py-4 sm:px-4">
      {/* Subtle Desktop Viewport Switcher (Mobile Frame vs Wide Web) */}
      <div className="hidden lg:flex shrink-0 items-center justify-between w-full max-w-[1140px] mb-3 px-1">
        <div className="flex items-center gap-2 text-xs text-[#475569]">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white text-[#005A38] font-bold shadow-2xs border border-slate-200/80">
            Garanti BBVA Yolculuğum • Konsept Demo
          </span>
        </div>
        <div className="inline-flex bg-white p-1 rounded-full shadow-2xs border border-slate-200/80">
          <button
            type="button"
            onClick={() => setWideMode(false)}
            className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition ${
              !wideMode ? 'bg-[#007A3D] text-white' : 'text-[#667085] hover:text-[#112342]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobil Görünüm</span>
          </button>
          <button
            type="button"
            onClick={() => setWideMode(true)}
            className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition ${
              wideMode ? 'bg-[#007A3D] text-white' : 'text-[#667085] hover:text-[#112342]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Geniş Web</span>
          </button>
        </div>
      </div>

      {/* Main App Shell (Fixed phone-proportioned frame on desktop, full viewport height on mobile) */}
      <div
        className={`w-full flex-1 min-h-0 flex flex-col ${
          whiteBg ? 'bg-white' : 'bg-[#F7F9FB]'
        } text-[#112342] relative overflow-hidden transition-all duration-300 ${
          wideMode
            ? 'max-w-[1140px] sm:rounded-[28px] sm:shadow-xl sm:border sm:border-slate-200/90'
            : 'max-w-[420px] sm:max-h-[844px] sm:rounded-[40px] sm:shadow-[0_24px_70px_rgba(17,35,66,0.16)] sm:border-[6px] sm:border-[#1E293B]'
        }`}
      >
        {/* Top Header */}
        {!hideTopBar && (
          <header
            className={`shrink-0 z-20 transition-colors ${
              darkHeader
                ? 'bg-[#004D2E] text-white'
                : 'bg-white/95 backdrop-blur-md text-[#112342]'
            }`}
          >
            <div className="px-4 h-14 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {showBack ? (
                  <button
                    type="button"
                    onClick={goBack}
                    aria-label="Geri dön"
                    className={`min-w-[40px] min-h-[40px] -ml-1.5 inline-flex items-center justify-center rounded-full transition ${
                      darkHeader ? 'hover:bg-white/15 text-white' : 'hover:bg-slate-100 text-[#112342]'
                    }`}
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                ) : null}
                <BrandLogo light={darkHeader} compact />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    showToast('Demo bildirimleri güncel. Yeni görev ve kampanyaları inceleyebilirsin.')
                  }
                  aria-label="Bildirimler"
                  className={`relative min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full transition ${
                    darkHeader ? 'hover:bg-white/15 text-white' : 'hover:bg-slate-100 text-[#112342]'
                  }`}
                >
                  <Bell className="w-5 h-5" />
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] absolute top-2 right-2 ring-2 ring-white" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('preferences')}
                  aria-label="Tercihlerim ve Profil"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full transition"
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      darkHeader
                        ? 'bg-white/20 text-white'
                        : 'bg-[#D9F4E3] text-[#008C50]'
                    }`}
                  >
                    <UserIcon className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>

            {title && showBack && (
              <div className="px-4 pb-2.5 flex items-center gap-2">
                <h1 className="text-lg font-extrabold tracking-tight text-[#112342]">{title}</h1>
              </div>
            )}
          </header>
        )}

        {/* Scrollable Content */}
        <main
          ref={mainRef}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar px-4 pt-2 pb-6"
        >
          {children}
        </main>

        {/* Bottom Navigation Bar (Always pinned at the bottom) */}
        <nav
          aria-label="Alt navigasyon"
          className="shrink-0 bg-white/95 backdrop-blur-md border-t border-slate-200/80 z-30 safe-bottom"
        >
          <div className="grid grid-cols-5 px-1.5 pt-1.5 pb-1">
            {BOTTOM_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(item.screen);
              return (
                <button
                  key={item.screen}
                  type="button"
                  onClick={() => navigate(item.screen)}
                  className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition relative ${
                    active ? 'text-[#008C50]' : 'text-[#64748B] hover:text-[#112342]'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
                  <span className={`text-[10.5px] leading-tight ${active ? 'font-bold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                  {active && (
                    <span className="w-7 h-[3px] rounded-full bg-[#008C50] mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};
