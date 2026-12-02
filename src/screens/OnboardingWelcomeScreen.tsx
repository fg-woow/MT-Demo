import React from 'react';
import { Bell, User as UserIcon, ListChecks, Gift, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import { GoldStarCoin } from '../components/RichIcons';
import { Layout } from '../components/Layout';

export const OnboardingWelcomeScreen: React.FC = () => {
  const { navigate, showToast } = useApp();

  return (
    <Layout hideChrome>
      <div className="flex-1 min-h-0 flex flex-col bg-white overflow-hidden">
        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar pb-4">
          {/* Top Bar matching Journey Onboarding Screen-1.png */}
          <div className="px-5 pt-5 pb-2 flex items-center justify-between relative z-20">
            <BrandLogo compact />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => showToast('Demo bildirimleri aktif.')}
                aria-label="Bildirimler"
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#112342] hover:bg-slate-100"
              >
                <Bell className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 rounded-full bg-[#D9F4E3] text-[#008C50] flex items-center justify-center">
                <UserIcon className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Full-bleed Photo Hero with Curved Mint Wave Bottom (matches mockup) */}
          <div className="relative pt-3 pb-10 px-5 overflow-hidden">
            <img
              src="/images/welcome-hero.jpg"
              alt="Gülümseyen genç müşteri doğada yürüyüşte"
              className="absolute inset-0 w-full h-full object-cover object-[75%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-transparent" />
            <div className="relative z-10 max-w-[65%] pt-1 pb-4">
              <h1 className="text-[30px] font-extrabold text-[#006834] leading-[1.12] tracking-tight">
                Yolculuğuna
                <br />
                Hoş Geldin
              </h1>
              <p className="mt-3 text-[13.5px] text-[#112342] leading-relaxed font-medium">
                Sana özel görevlerle puan kazan, seviyeni yükselt ve birbirinden özel avantajlardan
                yararlan.
              </p>
            </div>

            {/* Soft Mint Wave SVG at bottom of hero */}
            <svg
              viewBox="0 0 430 44"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 w-full h-9 pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M0,16 C120,42 290,0 430,22 L430,44 L0,44 Z"
                fill="#DDF6E7"
                fillOpacity="0.85"
              />
              <path
                d="M0,28 C140,46 280,10 430,30 L430,44 L0,44 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* 3 Elevated White Cards matching mockup */}
          <div className="px-5 mt-1 space-y-3.5">
            <div className="p-4 rounded-[22px] bg-white border border-slate-100 shadow-[0_6px_22px_rgba(17,35,66,0.06)] flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EBFBF1] text-[#008C50] flex items-center justify-center shrink-0">
                <ListChecks className="w-7 h-7 stroke-[2.2]" />
              </div>
              <div>
                <h2 className="text-[15px] font-extrabold text-[#112342]">Sana Özel Görevler</h2>
                <p className="text-xs text-[#475467] mt-0.5 leading-relaxed">
                  İlgi alanlarına göre görevleri seç, kendine uygun şekilde ilerle.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-[22px] bg-white border border-slate-100 shadow-[0_6px_22px_rgba(17,35,66,0.06)] flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF8E6] flex items-center justify-center shrink-0">
                <GoldStarCoin className="w-11 h-11" />
              </div>
              <div>
                <h2 className="text-[15px] font-extrabold text-[#112342]">Puan Kazan</h2>
                <p className="text-xs text-[#475467] mt-0.5 leading-relaxed">
                  Tamamladığın görevlerle puanlarını artır.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-[22px] bg-white border border-slate-100 shadow-[0_6px_22px_rgba(17,35,66,0.06)] flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EBFBF1] text-[#008C50] flex items-center justify-center shrink-0">
                <Gift className="w-7 h-7 stroke-[2.1]" />
              </div>
              <div>
                <h2 className="text-[15px] font-extrabold text-[#112342]">Özel Avantajlara Ulaş</h2>
                <p className="text-xs text-[#475467] mt-0.5 leading-relaxed">
                  Seviyeni yükselterek sana özel kampanyalar ve sürpriz ödüller kazan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pinned Bottom Dots + Full-Width Pill Green CTA */}
        <div className="shrink-0 px-5 pt-3 pb-4 bg-white/95 backdrop-blur-xs border-t border-slate-100 space-y-2 safe-bottom">
          <div className="flex justify-center gap-2 mb-1" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#007A3D]" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
          </div>
          <button
            type="button"
            onClick={() => navigate('onboarding_interests')}
            className="w-full min-h-[52px] rounded-full bg-[#007A3D] hover:bg-[#005A38] text-white font-bold text-base inline-flex items-center justify-center gap-1.5 shadow-md shadow-emerald-900/15 transition"
          >
            <span>Yolculuğa Başla</span>
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full min-h-[38px] rounded-full text-xs font-semibold text-[#667085] hover:bg-slate-100 transition"
          >
            Daha Sonra
          </button>
        </div>
      </div>
    </Layout>
  );
};
