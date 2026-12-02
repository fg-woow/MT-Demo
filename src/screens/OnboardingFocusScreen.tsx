import React, { useState } from 'react';
import { Bell, User as UserIcon, ArrowLeft, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOCUS_OPTIONS } from '../data/interests';
import type { FocusId } from '../types';
import { BrandLogo } from '../components/BrandLogo';
import { FocusIllustration } from '../components/RichIcons';
import { Layout } from '../components/Layout';

export const OnboardingFocusScreen: React.FC = () => {
  const { state, updateFocus, completeOnboarding, goBack } = useApp();
  const [selected, setSelected] = useState<FocusId>(state.user.focus ?? 'biriktir');

  const handleFinish = () => {
    updateFocus(selected);
    completeOnboarding();
  };

  return (
    <Layout hideChrome>
      <div className="flex-1 min-h-0 flex flex-col bg-white overflow-hidden">
        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar pb-4">
          {/* Top Bar + Sunlit Hills Banner fading smoothly into white (matches Yolculuk Odağı Seçimi-3.png) */}
          <div className="relative px-5 pt-5 pb-4 overflow-hidden">
            <img
              src="/images/hills-path-banner.jpg"
              alt=""
              aria-hidden="true"
              className="absolute top-0 right-0 w-[68%] h-full object-cover object-right opacity-95 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />

            <div className="flex items-center justify-between relative z-10">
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

            <button
              type="button"
              onClick={goBack}
              aria-label="Geri dön"
              className="mt-2 -ml-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full hover:bg-black/5 text-[#112342] relative z-10"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="mt-1 max-w-[68%] relative z-10">
              <h1 className="text-[28px] font-extrabold text-[#006834] leading-[1.12] tracking-tight">
                Yolculuğunun
                <br />
                Odağını Seç
              </h1>
              <p className="mt-2.5 text-[13px] text-[#344054] leading-snug">
                Bu dönemde önceliğin ne olsun? Sana uygun görevleri ve ödülleri buna göre önerelim.
              </p>
            </div>
          </div>

          {/* 4 Single-Select Focus Cards matching Yolculuk Odağı Seçimi-3.png */}
          <div className="px-5 mt-2 space-y-3" role="radiogroup" aria-label="Yolculuk odağı">
            {FOCUS_OPTIONS.map((opt) => {
              const isSelected = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelected(opt.id)}
                  className={`w-full p-3.5 rounded-[22px] border-[1.5px] text-left transition flex items-center gap-3.5 ${
                    isSelected
                      ? 'border-[#16A34A] bg-[#E8FBF0] shadow-[0_6px_18px_rgba(0,140,80,0.10)]'
                      : 'border-slate-100 bg-white shadow-[0_6px_18px_rgba(17,35,66,0.06)] hover:border-slate-200'
                  }`}
                >
                  <FocusIllustration id={opt.id} className="w-15 h-15" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-extrabold text-[#112342]">{opt.title}</p>
                    <p className="text-xs text-[#475467] mt-0.5 leading-snug">{opt.description}</p>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition ${
                      isSelected
                        ? 'bg-[#007A3D] text-white'
                        : 'border-2 border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pinned Bottom CTA */}
        <div className="shrink-0 px-5 pt-3 pb-5 bg-white/95 backdrop-blur-xs border-t border-slate-100 safe-bottom">
          <button
            type="button"
            onClick={handleFinish}
            className="w-full min-h-[54px] rounded-full bg-[#007A3D] hover:bg-[#005A38] text-white font-bold text-base shadow-md shadow-emerald-900/15 transition"
          >
            Devam Et
          </button>
        </div>
      </div>
    </Layout>
  );
};
