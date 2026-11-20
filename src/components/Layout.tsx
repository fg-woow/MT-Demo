import React from 'react';
import {
  Home,
  Compass,
  CheckSquare,
  Gift,
  Award,
  BarChart3,
  Settings,
  Bell,
  User as UserIcon,
  ArrowLeft,
  Info,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo, TierMedal } from './BrandLogo';
import type { ScreenName } from '../types';
import { getTierLabel } from '../data/tiers';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  hideChrome?: boolean;
  darkHeader?: boolean;
}

const DESKTOP_NAV_ITEMS: { screen: ScreenName; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { screen: 'home', label: 'Mobil Ana Sayfa', icon: Home },
  { screen: 'journey', label: 'Yolculuğum', icon: Compass },
  { screen: 'tasks', label: 'Görevlerim', icon: CheckSquare },
  { screen: 'campaigns', label: 'Kampanyalar', icon: Gift },
  { screen: 'tiers', label: 'Seviyeler', icon: Award },
  { screen: 'rewards', label: 'Ödüllerim', icon: Sparkles },
  { screen: 'progress', label: 'İlerlemem', icon: BarChart3 },
  { screen: 'preferences', label: 'Tercihlerim', icon: Settings },
];

const MOBILE_NAV_ITEMS: { screen: ScreenName; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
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
}) => {
  const { state, nav, navigate, goBack, showToast } = useApp();

  if (hideChrome) {
    return (
      <div className="min-h-screen bg-[#F4F5F9] flex flex-col">
        <div className="w-full max-w-[480px] mx-auto flex-1 flex flex-col bg-white md:my-6 md:rounded-[28px] md:shadow-xl md:border md:border-slate-200/80 overflow-hidden">
          {children}
        </div>
      </div>
    );
  }

  const isNavActive = (screen: ScreenName) => {
    if (nav.screen === screen) return true;
    if (screen === 'tasks' && nav.screen === 'task_detail') return true;
    if (screen === 'campaigns' && nav.screen === 'campaign_detail') return true;
    if (screen === 'tiers' && nav.screen === 'tier_detail') return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-[#F4F5F9] text-[#112342] flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Ana menü"
        className="hidden lg:flex lg:flex-col lg:w-68 lg:fixed lg:inset-y-0 bg-white border-r border-slate-200/80 z-30"
      >
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <button
            onClick={() => navigate('home')}
            className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C50] rounded-lg"
          >
            <BrandLogo />
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#008C50] bg-[#E6F4ED] px-2 py-0.5 rounded-full">
              Konsept Demo
            </span>
          </button>
        </div>

        {/* User mini summary */}
        <div className="px-4 py-4">
          <button
            onClick={() => navigate('journey')}
            className="w-full p-3.5 rounded-2xl bg-[#F4F5F9] hover:bg-[#E6F4ED]/60 transition flex items-center gap-3 text-left"
          >
            <TierMedal tier={state.user.currentTier} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#112342] truncate">Merhaba, {state.user.displayName}</p>
              <p className="text-xs text-[#667085] truncate">
                {getTierLabel(state.user.currentTier)} •{' '}
                <span className="font-semibold text-[#008C50]">{state.user.totalPoints} Puan</span>
              </p>
            </div>
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.screen);
            return (
              <button
                key={item.screen}
                onClick={() => navigate(item.screen)}
                className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? 'bg-[#E6F4ED] text-[#005A38] font-semibold'
                    : 'text-[#667085] hover:bg-slate-100 hover:text-[#112342]'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-[#008C50]' : 'text-[#667085]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] text-[#667085] leading-relaxed flex gap-2">
            <Info className="w-4 h-4 text-[#008C50] shrink-0 mt-0.5" />
            <span>
              Bu uygulama etkileşimli bir <strong>konsept demosu</strong>dur. Gerçek banka işlemi veya teklifi içermez.
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-68 flex flex-col min-h-screen">
        {/* Top Header */}
        <header
          className={`sticky top-0 z-20 transition-colors ${
            darkHeader
              ? 'bg-[#005A38] text-white'
              : 'bg-white/95 backdrop-blur-md border-b border-slate-200/70 text-[#112342]'
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {showBack ? (
                <button
                  onClick={goBack}
                  aria-label="Geri dön"
                  className={`min-w-[44px] min-h-[44px] -ml-2 inline-flex items-center justify-center rounded-full transition ${
                    darkHeader ? 'hover:bg-white/15 text-white' : 'hover:bg-slate-100 text-[#112342]'
                  }`}
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <div className="lg:hidden">
                  <BrandLogo light={darkHeader} compact />
                </div>
              )}
              {title && (
                <h1
                  className={`text-base sm:text-lg font-bold truncate ${
                    darkHeader ? 'text-white' : 'text-[#112342]'
                  }`}
                >
                  {title}
                </h1>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                  darkHeader
                    ? 'bg-white/15 text-white'
                    : 'bg-[#E6F4ED] text-[#005A38]'
                }`}
              >
                Konsept Demo
              </span>
              <button
                onClick={() =>
                  showToast('Demo bildirimleri güncel. Yeni görev ve kampanyaları takip edebilirsin.')
                }
                aria-label="Bildirimler"
                className={`relative min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full transition ${
                  darkHeader ? 'hover:bg-white/15 text-white' : 'hover:bg-slate-100 text-[#112342]'
                }`}
              >
                <Bell className="w-5 h-5" />
                <span className="w-2 h-2 rounded-full bg-[#00A859] absolute top-2.5 right-2.5 ring-2 ring-white" />
              </button>
              <button
                onClick={() => navigate('preferences')}
                aria-label="Tercihlerim ve Profil"
                className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full transition ${
                  darkHeader ? 'hover:bg-white/15' : 'hover:bg-slate-100'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-[#E6F4ED] text-[#008C50] flex items-center justify-center font-bold text-sm">
                  <UserIcon className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-24 lg:pb-10">
          {children}
        </main>

        {/* Mobile Fixed Bottom Navigation */}
        <nav
          aria-label="Alt navigasyon"
          className="lg:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200/90 z-30 safe-bottom"
        >
          <div className="max-w-[540px] mx-auto grid grid-cols-5 px-1 pt-1.5">
            {MOBILE_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(item.screen);
              return (
                <button
                  key={item.screen}
                  onClick={() => navigate(item.screen)}
                  className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition ${
                    active ? 'text-[#008C50]' : 'text-[#667085]'
                  }`}
                >
                  <div
                    className={`p-1 rounded-lg transition ${
                      active ? 'bg-[#E6F4ED]' : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[11px] leading-tight ${active ? 'font-bold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};
