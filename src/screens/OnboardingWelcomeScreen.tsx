import React from 'react';
import { CheckSquare, Star, Gift, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import { Layout } from '../components/Layout';

export const OnboardingWelcomeScreen: React.FC = () => {
  const { navigate } = useApp();

  const highlights = [
    {
      icon: CheckSquare,
      bg: '#E6F4ED',
      color: '#008C50',
      title: 'Sana Özel Görevler',
      desc: 'İlgi alanlarına göre isteğe bağlı görevleri seç, kendi hızında ilerle.',
    },
    {
      icon: Star,
      bg: '#FEF7E6',
      color: '#D9A441',
      title: 'Puan Kazan',
      desc: 'Tamamladığın görevlerle puanlarını biriktir, sadakat seviyeni yükselt.',
    },
    {
      icon: Gift,
      bg: '#E6F4ED',
      color: '#008C50',
      title: 'Özel Avantajlara Ulaş',
      desc: 'Altın, Platinum ve Diamond rozetleriyle yeni kampanyalar keşfet.',
    },
  ];

  return (
    <Layout hideChrome>
      <div className="flex-1 flex flex-col bg-white">
        {/* Top Bar */}
        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <BrandLogo compact />
          <span className="px-2.5 py-1 rounded-full bg-[#E6F4ED] text-[#005A38] text-[11px] font-semibold">
            Yolculuğum
          </span>
        </div>

        {/* Hero with realistic lifestyle photograph */}
        <div className="relative mx-4 rounded-3xl overflow-hidden min-h-[210px] flex items-end">
          <img
            src="/images/welcome-hero.jpg"
            alt="Gülümseyen genç müşteri doğada yürüyüşte"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent" />
          <div className="relative z-10 p-5 max-w-[75%]">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#005A38] leading-tight">
              Yolculuğuna
              <br />
              Hoş Geldin!
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#112342] leading-relaxed font-medium">
              Sana özel görevlerle puan kazan, seviyeni yükselt ve ayrıcalıklardan yararlan.
            </p>
          </div>
        </div>

        {/* 3 Value Cards */}
        <div className="px-5 mt-5 space-y-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3.5"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: item.bg, color: item.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#112342]">{item.title}</h2>
                  <p className="text-xs text-[#667085] mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stepper dots + CTAs */}
        <div className="mt-auto px-5 pt-6 pb-6 space-y-2.5">
          <div className="flex justify-center gap-1.5 mb-2" aria-hidden="true">
            <span className="w-5 h-2 rounded-full bg-[#008C50]" />
            <span className="w-2 h-2 rounded-full bg-slate-200" />
            <span className="w-2 h-2 rounded-full bg-slate-200" />
          </div>
          <button
            type="button"
            onClick={() => navigate('onboarding_interests')}
            className="w-full min-h-[50px] rounded-2xl bg-[#008C50] hover:bg-[#005A38] text-white font-bold text-base inline-flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            <span>Yolculuğa Başla</span>
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full min-h-[44px] rounded-2xl text-sm font-semibold text-[#667085] hover:bg-slate-100 transition"
          >
            Daha Sonra
          </button>
        </div>
      </div>
    </Layout>
  );
};

