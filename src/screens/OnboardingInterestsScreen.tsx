import React, { useState } from 'react';
import { Bell, User as UserIcon, ChevronLeft, Check, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTEREST_OPTIONS } from '../data/interests';
import type { InterestId } from '../types';
import { BrandLogo } from '../components/BrandLogo';
import { InterestIllustration } from '../components/RichIcons';
import { Layout } from '../components/Layout';

export const OnboardingInterestsScreen: React.FC = () => {
  const { state, updateInterests, navigate, goBack } = useApp();
  const [selected, setSelected] = useState<InterestId[]>(state.user.interests);

  const toggleInterest = (id: InterestId) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    updateInterests(selected.length > 0 ? selected : ['seyahat']);
    navigate('onboarding_focus');
  };

  return (
    <Layout hideChrome>
      <div className="flex-1 min-h-0 flex flex-col bg-white relative overflow-hidden">
        <div
          className="absolute top-36 -right-12 w-48 h-48 rounded-full bg-[#D9F7E5]/45 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar px-5 pt-5 pb-4 relative z-10">
          {/* Top Bar matching İlgi Alanları Seçimi-2.png */}
          <div className="flex items-center justify-between">
            <BrandLogo compact />
            <div className="flex items-center gap-1.5">
              <span className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#112342]">
                <Bell className="w-5 h-5" />
              </span>
              <span className="w-8 h-8 rounded-full bg-[#D9F4E3] text-[#008C50] flex items-center justify-center">
                <UserIcon className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Back + Progress Segments + 1/2 */}
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={goBack}
              aria-label="Geri dön"
              className="min-w-[38px] min-h-[38px] -ml-2 inline-flex items-center justify-center rounded-full hover:bg-slate-100 text-[#112342]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex-1 grid grid-cols-3 gap-2">
              <div className="h-2 rounded-full bg-[#008C50]" />
              <div className="h-2 rounded-full bg-slate-200" />
              <div className="h-2 rounded-full bg-slate-200" />
            </div>
            <span className="text-sm font-extrabold text-[#007A3D] ml-1">1/2</span>
          </div>

          <div className="mt-4">
            <h1 className="text-[28px] font-extrabold text-[#006834] leading-[1.15] tracking-tight">
              Seni Daha Yakından
              <br />
              Tanıyalım
            </h1>
            <p className="mt-2 text-sm text-[#344054] leading-snug">
              İlgi alanlarını seç, sana özel görevler ve avantajlar önerelim.
            </p>
          </div>

          {/* 2x3 Soft-Shadowed Interest Cards matching İlgi Alanları Seçimi-2.png */}
          <div className="mt-5 grid grid-cols-2 gap-3.5">
            {INTEREST_OPTIONS.map((opt) => {
              const isSelected = selected.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleInterest(opt.id)}
                  aria-pressed={isSelected}
                  className={`relative p-4 rounded-[22px] border-[1.5px] transition flex flex-col items-center justify-center text-center min-h-[112px] ${
                    isSelected
                      ? 'border-[#16A34A] bg-[#E8FBF0] shadow-[0_6px_18px_rgba(0,140,80,0.10)]'
                      : 'border-slate-100 bg-white shadow-[0_6px_18px_rgba(17,35,66,0.06)] hover:border-slate-200'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#008C50] text-white flex items-center justify-center shadow-xs">
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                  )}
                  <InterestIllustration id={opt.id} className="w-13 h-13 mb-2" />
                  <span className="text-[14.5px] font-extrabold text-[#112342]">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Info Pill */}
          <div className="mt-5 p-3.5 rounded-2xl bg-[#F3F5F8] flex items-center gap-3 text-xs text-[#344054]">
            <Info className="w-5 h-5 text-[#667085] shrink-0" />
            <span className="leading-snug">
              Seçimlerine göre görevlerin, kampanyaların ve ödüllerin sana özel olarak şekillenir.
            </span>
          </div>
        </div>

        {/* Pinned Bottom CTA */}
        <div className="shrink-0 px-5 pt-3 pb-5 bg-white/95 backdrop-blur-xs border-t border-slate-100 relative z-10 safe-bottom">
          <button
            type="button"
            onClick={handleContinue}
            disabled={selected.length === 0}
            className="w-full min-h-[54px] rounded-full bg-[#007A3D] hover:bg-[#005A38] disabled:bg-slate-300 text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
          >
            Devam Et
          </button>
        </div>
      </div>
    </Layout>
  );
};
